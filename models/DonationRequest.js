const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DonationRequest = sequelize.define('DonationRequest', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    requestedTier: {
        type: DataTypes.ENUM('starter', 'premium'),
        allowNull: false
    },
    transactionProof: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Screenshot URL or transaction ID'
    },
    status: {
        type: DataTypes.ENUM('pending', 'approved', 'denied'),
        defaultValue: 'pending',
        allowNull: false
    },
    adminNotes: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'donation_requests',
    timestamps: true
});

module.exports = DonationRequest;
