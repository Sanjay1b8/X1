const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Subscription = sequelize.define('Subscription', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    tier: {
        type: DataTypes.ENUM('free', 'starter', 'premium'),
        defaultValue: 'free',
        allowNull: false
    },
    startDate: {
        type: DataTypes.DATE,
        allowNull: true
    },
    endDate: {
        type: DataTypes.DATE,
        allowNull: true,
        comment: 'NULL for free tier'
    },
    dailyLimit: {
        type: DataTypes.INTEGER,
        defaultValue: 3,
        allowNull: false,
        comment: 'Maximum downloads per day'
    }
}, {
    tableName: 'subscriptions',
    timestamps: true
});

module.exports = Subscription;
