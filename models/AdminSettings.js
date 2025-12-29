const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const AdminSettings = sequelize.define('AdminSettings', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    settingKey: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },
    settingValue: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'admin_settings',
    timestamps: true
});

module.exports = AdminSettings;
