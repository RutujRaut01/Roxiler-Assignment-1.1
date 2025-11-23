const { User, Store, Rating } = require('../models');
const bcrypt = require('bcrypt');
const { Op } = require('sequelize');

exports.getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.count();
        const totalStores = await Store.count();
        const totalRatings = await Rating.count();
        res.json({ totalUsers, totalStores, totalRatings });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.addUser = async (req, res) => {
    try {
        const { name, email, password, address, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashedPassword, address, role });
        res.status(201).json({ message: 'User created successfully', user });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.addStore = async (req, res) => {
    try {
        const { name, email, address, ownerId } = req.body; // ownerId optional if we link later
        const store = await Store.create({ name, email, address, ownerId });
        res.status(201).json({ message: 'Store created successfully', store });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const { search, role, sortBy, order } = req.query;
        const where = {};

        if (search) {
            where[Op.or] = [
                { name: { [Op.like]: `%${search}%` } },
                { email: { [Op.like]: `%${search}%` } },
                { address: { [Op.like]: `%${search}%` } }
            ];
        }
        if (role) where.role = role;

        const users = await User.findAll({
            where,
            order: [[sortBy || 'name', order || 'ASC']],
            attributes: { exclude: ['password'] },
            include: role === 'store_owner' ? [{ model: Store, attributes: ['rating'] }] : []
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getStores = async (req, res) => {
    try {
        const stores = await Store.findAll();
        res.json(stores);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
