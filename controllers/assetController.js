const { Op } = require('sequelize');
const { Asset, Category, Download } = require('../models');

// Home page - asset listing
exports.home = async (req, res) => {
    try {
        const { category, type } = req.query;

        const whereClause = {};

        if (type && (type === 'free' || type === 'paid')) {
            whereClause.type = type;
        }

        if (category && category !== 'all') {
            const cat = await Category.findOne({ where: { slug: category } });
            if (cat) {
                whereClause.categoryId = cat.id;
            }
        }

        const assets = await Asset.findAll({
            where: whereClause,
            include: [{ model: Category }],
            order: [['createdAt', 'DESC']]
        });

        const categories = await Category.findAll({
            order: [['name', 'ASC']]
        });

        res.render('home', {
            title: 'Home',
            assets,
            categories,
            selectedCategory: category || 'all',
            selectedType: type || 'all'
        });

    } catch (error) {
        console.error('Home page error:', error);
        res.status(500).send('Error loading assets');
    }
};

// Asset detail page
exports.assetDetail = async (req, res) => {
    try {
        const { id } = req.params;

        const asset = await Asset.findByPk(id, {
            include: [{ model: Category }]
        });

        if (!asset) {
            return res.status(404).render('errors/404', {
                title: 'Asset Not Found'
            });
        }

        // Parse supported platforms
        let platforms = [];
        try {
            platforms = JSON.parse(asset.supportedPlatforms || '[]');
        } catch (e) {
            platforms = [];
        }

        // Check if user can download
        let canDownload = false;
        let downloadMessage = '';

        if (req.user) {
            const subscription = req.user.Subscription;

            // Check if free user trying to download paid asset
            if (asset.type === 'paid' && subscription.tier === 'free') {
                downloadMessage = 'Buy Subscription';
            } else {
                // Check if subscription expired
                if (subscription.tier !== 'free' && subscription.endDate) {
                    const expired = new Date(subscription.endDate) < new Date();
                    if (expired) {
                        downloadMessage = 'Subscription Expired';
                    } else {
                        // Check daily limit
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);

                        const downloadCount = await Download.count({
                            where: {
                                userId: req.user.id,
                                downloadDate: {
                                    [Op.gte]: today
                                }
                            }
                        });

                        if (downloadCount >= subscription.dailyLimit) {
                            downloadMessage = 'Limit Reached';
                        } else {
                            canDownload = true;
                            downloadMessage = 'Download';
                        }
                    }
                } else if (subscription.tier === 'free') {
                    // Free tier downloading free asset
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);

                    const downloadCount = await Download.count({
                        where: {
                            userId: req.user.id,
                            downloadDate: {
                                [Op.gte]: today
                            }
                        }
                    });

                    if (downloadCount >= subscription.dailyLimit) {
                        downloadMessage = 'Limit Reached';
                    } else {
                        canDownload = true;
                        downloadMessage = 'Download';
                    }
                }
            }
        } else {
            downloadMessage = 'Login to Download';
        }

        res.render('asset-detail', {
            title: asset.title,
            asset,
            platforms,
            canDownload,
            downloadMessage
        });

    } catch (error) {
        console.error('Asset detail error:', error);
        res.status(500).send('Error loading asset');
    }
};

// Pricing page
exports.pricing = async (req, res) => {
    try {
        res.render('pricing', {
            title: 'Pricing'
        });
    } catch (error) {
        console.error('Pricing page error:', error);
        res.status(500).send('Error loading pricing page');
    }
};
