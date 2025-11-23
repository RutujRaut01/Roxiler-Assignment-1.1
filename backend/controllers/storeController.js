const { Store, Rating, User } = require('../models');
const { Op } = require('sequelize');

exports.getAllStores = async (req, res) => {
    try {
        const { search } = req.query;
        const where = {};
        if (search) {
            where[Op.or] = [
                { name: { [Op.like]: `%${search}%` } },
                { address: { [Op.like]: `%${search}%` } }
            ];
        }

        const stores = await Store.findAll({
            where,
            include: [
                {
                    model: Rating,
                    required: false,
                    where: { UserId: req.user.id },
                    attributes: ['rating']
                }
            ]
        });

        // Format response to include user's rating easily
        const formattedStores = stores.map(store => {
            const userRating = store.Ratings.length > 0 ? store.Ratings[0].rating : null;
            return {
                ...store.toJSON(),
                userRating
            };
        });

        res.json(formattedStores);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.submitRating = async (req, res) => {
    try {
        const { storeId, rating } = req.body;
        const userId = req.user.id;

        // Check if already rated
        const existingRating = await Rating.findOne({ where: { UserId: userId, StoreId: storeId } });
        if (existingRating) {
            // Update existing
            existingRating.rating = rating;
            await existingRating.save();
        } else {
            // Create new
            await Rating.create({ UserId: userId, StoreId: storeId, rating });
        }

        // Update Store Average Rating
        const ratings = await Rating.findAll({ where: { StoreId: storeId } });
        const avgRating = ratings.reduce((acc, curr) => acc + curr.rating, 0) / ratings.length;

        await Store.update({ rating: avgRating }, { where: { id: storeId } });

        res.json({ message: 'Rating submitted successfully', avgRating });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
