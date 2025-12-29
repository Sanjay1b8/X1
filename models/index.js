const sequelize = require('../config/database');
const User = require('./User');
const Category = require('./Category');
const Asset = require('./Asset');
const Subscription = require('./Subscription');
const Download = require('./Download');
const AdminSettings = require('./AdminSettings');
const DonationRequest = require('./DonationRequest');

// Define associations
User.hasOne(Subscription, { foreignKey: 'userId', onDelete: 'CASCADE' });
Subscription.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Download, { foreignKey: 'userId', onDelete: 'CASCADE' });
Download.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(DonationRequest, { foreignKey: 'userId', onDelete: 'CASCADE' });
DonationRequest.belongsTo(User, { foreignKey: 'userId' });

Asset.belongsTo(Category, { foreignKey: 'categoryId' });
Category.hasMany(Asset, { foreignKey: 'categoryId', onDelete: 'CASCADE' });

Asset.hasMany(Download, { foreignKey: 'assetId', onDelete: 'CASCADE' });
Download.belongsTo(Asset, { foreignKey: 'assetId' });

module.exports = {
    sequelize,
    User,
    Category,
    Asset,
    Subscription,
    Download,
    AdminSettings,
    DonationRequest
};
