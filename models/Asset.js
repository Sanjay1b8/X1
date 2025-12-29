const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Asset = sequelize.define('Asset', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    categoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'categories',
            key: 'id'
        }
    },
    type: {
        type: DataTypes.ENUM('free', 'paid'),
        defaultValue: 'free',
        allowNull: false
    },
    downloadLink: {
        type: DataTypes.TEXT,
        allowNull: false,
        comment: 'Google Drive link or external download URL'
    },
    thumbnailUrl: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    technicalDetails: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    supportedPlatforms: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'JSON array of platforms'
    }
}, {
    tableName: 'assets',
    timestamps: true
});

module.exports = Asset;
