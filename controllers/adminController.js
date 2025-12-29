const { Op } = require('sequelize');
const { User, Asset, Category, Subscription, Download, DonationRequest, AdminSettings } = require('../models');

// Admin dashboard
exports.dashboard = async (req, res) => {
    try {
        // Get statistics
        const totalUsers = await User.count();
        const totalAssets = await Asset.count();
        const totalDownloads = await Download.count();

        // Active subscriptions (not free)
        const activeSubscriptions = await Subscription.count({
            where: {
                tier: { [Op.ne]: 'free' },
                endDate: { [Op.gte]: new Date() }
            }
        });

        // Today's downloads
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayDownloads = await Download.count({
            where: {
                downloadDate: { [Op.gte]: today }
            }
        });

        // This month's downloads
        const firstDayOfMonth = new Date();
        firstDayOfMonth.setDate(1);
        firstDayOfMonth.setHours(0, 0, 0, 0);
        const monthDownloads = await Download.count({
            where: {
                downloadDate: { [Op.gte]: firstDayOfMonth }
            }
        });

        // Recent downloads
        const recentDownloads = await Download.findAll({
            limit: 10,
            order: [['downloadDate', 'DESC']],
            include: [
                { model: User, attributes: ['username'] },
                { model: Asset, attributes: ['title'] }
            ]
        });

        // Pending donation requests
        const pendingDonations = await DonationRequest.count({
            where: { status: 'pending' }
        });

        res.render('admin/dashboard', {
            title: 'Admin Dashboard',
            stats: {
                totalUsers,
                totalAssets,
                totalDownloads,
                activeSubscriptions,
                todayDownloads,
                monthDownloads,
                pendingDonations
            },
            recentDownloads
        });

    } catch (error) {
        console.error('Admin dashboard error:', error);
        res.status(500).send('Error loading dashboard');
    }
};

// User management
exports.users = async (req, res) => {
    try {
        const users = await User.findAll({
            include: [{ model: Subscription }],
            order: [['createdAt', 'DESC']]
        });

        res.render('admin/users', {
            title: 'User Management',
            users
        });

    } catch (error) {
        console.error('Admin users error:', error);
        res.status(500).send('Error loading users');
    }
};

// Asset management
exports.assets = async (req, res) => {
    try {
        const assets = await Asset.findAll({
            include: [{ model: Category }],
            order: [['createdAt', 'DESC']]
        });

        const categories = await Category.findAll({
            order: [['name', 'ASC']]
        });

        res.render('admin/assets', {
            title: 'Asset Management',
            assets,
            categories
        });

    } catch (error) {
        console.error('Admin assets error:', error);
        res.status(500).send('Error loading assets');
    }
};

// Donation requests
exports.donations = async (req, res) => {
    try {
        const donations = await DonationRequest.findAll({
            include: [{ model: User, attributes: ['username', 'email'] }],
            order: [['createdAt', 'DESC']]
        });

        res.render('admin/donations', {
            title: 'Donation Requests',
            donations
        });

    } catch (error) {
        console.error('Admin donations error:', error);
        res.status(500).send('Error loading donation requests');
    }
};

// Settings page
exports.settings = async (req, res) => {
    try {
        const settings = await AdminSettings.findAll();
        const settingsObj = {};
        settings.forEach(s => {
            settingsObj[s.settingKey] = s.settingValue;
        });

        res.render('admin/settings', {
            title: 'Admin Settings',
            settings: settingsObj
        });

    } catch (error) {
        console.error('Admin settings error:', error);
        res.status(500).send('Error loading settings');
    }
};
