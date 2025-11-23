const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: false,
});

const User = require('./User')(sequelize, Sequelize.DataTypes);
const Store = require('./Store')(sequelize, Sequelize.DataTypes);
const Rating = require('./Rating')(sequelize, Sequelize.DataTypes);

// Associations
User.hasMany(Rating);
Rating.belongsTo(User);

Store.hasMany(Rating);
Rating.belongsTo(Store);

User.hasOne(Store, { foreignKey: 'ownerId' });
Store.belongsTo(User, { as: 'owner', foreignKey: 'ownerId' });

const db = {
    sequelize,
    User,
    Store,
    Rating
};

module.exports = db;
