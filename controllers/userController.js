const { Op } = require('sequelize');
const { Download, Asset } = require('../models');

// User dashboard
exports.dashboard = async (req, res) => {
    try {
        const subscription = req.user.Subscription;

        // Calculate days remaining
        let daysRemaining = 'N/A';
        if (subscription.tier !== 'free' && subscription.endDate) {
            const diffTime = new Date(subscription.endDate) - new Date();
            daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            if (daysRemaining < 0) daysRemaining = 0;
        }

        // Get today's download count
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const todayDownloads = await Download.count({
            where: {
                userId: req.user.id,
                downloadDate: {
                    [Op.gte]: today
                }
            }
        });

        // Total downloads
        const totalDownloads = await Download.count({
            where: { userId: req.user.id }
        });

        res.render('user/dashboard', {
            title: 'Dashboard',
            subscription,
            daysRemaining,
            todayDownloads,
            totalDownloads
        });

    } catch (error) {
        console.error('Dashboard error:', error);
        res.status(500).send('Error loading dashboard');
    }
};

// User profile
exports.profile = async (req, res) => {
    try {
        res.render('user/profile', {
            title: 'Profile',
            success: req.query.success,
            error: req.query.error
        });
    } catch (error) {
        console.error('Profile error:', error);
        res.status(500).send('Error loading profile');
    }
};

// Download history
exports.downloads = async (req, res) => {
    try {
        const downloads = await Download.findAll({
            where: { userId: req.user.id },
            include: [{ model: Asset, include: ['Category'] }],
            order: [['downloadDate', 'DESC']],
            limit: 50
        });

        res.render('user/downloads', {
            title: 'Download History',
            downloads
        });

    } catch (error) {
        console.error('Downloads error:', error);
        res.status(500).send('Error loading downloads');
    }
};
