const { Store, Rating, User } = require('../models');

exports.getOwnerDashboard = async (req, res) => {
    try {
        const ownerId = req.user.id;
        const store = await Store.findOne({
            where: { ownerId },
            include: [
                {
                    model: Rating,
                    include: [{ model: User, attributes: ['name', 'email'] }]
                }
            ]
        });

        if (!store) return res.status(404).json({ error: 'Store not found for this owner' });

        res.json(store);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
