const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const { User, Asset, Category, Subscription, Download, DonationRequest, AdminSettings } = require('../models');
const { isAuthenticated } = require('../middleware/auth');
const { isAdmin } = require('../middleware/admin');

// Download asset
router.post('/download/:assetId', isAuthenticated, async (req, res) => {
    try {
        const { assetId } = req.params;
        const userId = req.user.id;

        // Get asset
        const asset = await Asset.findByPk(assetId);
        if (!asset) {
            return res.status(404).json({ success: false, message: 'Asset not found' });
        }

        // Get subscription
        const subscription = await Subscription.findOne({ where: { userId } });
        if (!subscription) {
            return res.status(403).json({ success: false, message: 'No subscription found' });
        }

        // Check if free user trying to download paid asset
        if (asset.type === 'paid' && subscription.tier === 'free') {
            return res.status(403).json({
                success: false,
                message: 'Please upgrade your subscription to download paid assets',
                redirect: '/pricing'
            });
        }

        // Check if subscription expired
        if (subscription.tier !== 'free' && subscription.endDate) {
            if (new Date(subscription.endDate) < new Date()) {
                return res.status(403).json({
                    success: false,
                    message: 'Your subscription has expired',
                    redirect: '/pricing'
                });
            }
        }

        // Check daily limit
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const downloadCount = await Download.count({
            where: {
                userId,
                downloadDate: { [Op.gte]: today }
            }
        });

        if (downloadCount >= subscription.dailyLimit) {
            return res.status(403).json({
                success: false,
                message: `Daily download limit reached (${subscription.dailyLimit} downloads per day)`
            });
        }

        // Record download
        await Download.create({
            userId,
            assetId,
            downloadDate: new Date()
        });

        // Return download link
        res.json({
            success: true,
            message: 'Download started',
            downloadLink: asset.downloadLink
        });

    } catch (error) {
        console.error('Download error:', error);
        res.status(500).json({ success: false, message: 'Error processing download' });
    }
});

// Submit donation request
router.post('/donation-request', isAuthenticated, async (req, res) => {
    try {
        const { tier, transactionProof } = req.body;

        if (!tier || (tier !== 'starter' && tier !== 'premium')) {
            return res.status(400).json({ success: false, message: 'Invalid subscription tier' });
        }

        // Check if user already has a pending request
        const existingRequest = await DonationRequest.findOne({
            where: {
                userId: req.user.id,
                status: 'pending'
            }
        });

        if (existingRequest) {
            return res.status(400).json({
                success: false,
                message: 'You already have a pending donation request'
            });
        }

        // Create donation request
        await DonationRequest.create({
            userId: req.user.id,
            requestedTier: tier,
            transactionProof: transactionProof || '',
            status: 'pending'
        });

        res.json({
            success: true,
            message: 'Donation request submitted successfully. An admin will review it soon.'
        });

    } catch (error) {
        console.error('Donation request error:', error);
        res.status(500).json({ success: false, message: 'Error submitting request' });
    }
});

// Admin: Create asset
router.post('/admin/assets', isAuthenticated, isAdmin, async (req, res) => {
    try {
        const { title, description, categoryId, type, downloadLink, thumbnailUrl, technicalDetails, supportedPlatforms } = req.body;

        if (!title || !categoryId || !downloadLink) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }

        await Asset.create({
            title,
            description: description || '',
            categoryId,
            type: type || 'free',
            downloadLink,
            thumbnailUrl: thumbnailUrl || '',
            technicalDetails: technicalDetails || '',
            supportedPlatforms: JSON.stringify(supportedPlatforms || [])
        });

        res.json({ success: true, message: 'Asset created successfully' });

    } catch (error) {
        console.error('Create asset error:', error);
        res.status(500).json({ success: false, message: 'Error creating asset' });
    }
});

// Admin: Update asset
router.put('/admin/assets/:id', isAuthenticated, isAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, categoryId, type, downloadLink, thumbnailUrl, technicalDetails, supportedPlatforms } = req.body;

        const asset = await Asset.findByPk(id);
        if (!asset) {
            return res.status(404).json({ success: false, message: 'Asset not found' });
        }

        await asset.update({
            title: title || asset.title,
            description: description !== undefined ? description : asset.description,
            categoryId: categoryId || asset.categoryId,
            type: type || asset.type,
            downloadLink: downloadLink || asset.downloadLink,
            thumbnailUrl: thumbnailUrl !== undefined ? thumbnailUrl : asset.thumbnailUrl,
            technicalDetails: technicalDetails !== undefined ? technicalDetails : asset.technicalDetails,
            supportedPlatforms: supportedPlatforms ? JSON.stringify(supportedPlatforms) : asset.supportedPlatforms
        });

        res.json({ success: true, message: 'Asset updated successfully' });

    } catch (error) {
        console.error('Update asset error:', error);
        res.status(500).json({ success: false, message: 'Error updating asset' });
    }
});

// Admin: Delete asset
router.delete('/admin/assets/:id', isAuthenticated, isAdmin, async (req, res) => {
    try {
        const { id } = req.params;

        const asset = await Asset.findByPk(id);
        if (!asset) {
            return res.status(404).json({ success: false, message: 'Asset not found' });
        }

        await asset.destroy();
        res.json({ success: true, message: 'Asset deleted successfully' });

    } catch (error) {
        console.error('Delete asset error:', error);
        res.status(500).json({ success: false, message: 'Error deleting asset' });
    }
});

// Admin: Update user subscription
router.put('/admin/users/:id/subscription', isAuthenticated, isAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const { tier, duration } = req.body;

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        const subscription = await Subscription.findOne({ where: { userId: id } });
        if (!subscription) {
            return res.status(404).json({ success: false, message: 'Subscription not found' });
        }

        // Calculate dates and limits based on tier
        let startDate = new Date();
        let endDate = null;
        let dailyLimit = 3;

        if (tier === 'starter') {
            dailyLimit = 5;
            endDate = new Date(startDate.getTime() + (duration || 5) * 24 * 60 * 60 * 1000);
        } else if (tier === 'premium') {
            dailyLimit = 5;
            endDate = new Date(startDate.getTime() + (duration || 30) * 24 * 60 * 60 * 1000);
        } else {
            // Free tier
            startDate = null;
            endDate = null;
            dailyLimit = 3;
        }

        await subscription.update({
            tier,
            startDate,
            endDate,
            dailyLimit
        });

        res.json({ success: true, message: 'Subscription updated successfully' });

    } catch (error) {
        console.error('Update subscription error:', error);
        res.status(500).json({ success: false, message: 'Error updating subscription' });
    }
});

// Admin: Delete user
router.delete('/admin/users/:id', isAuthenticated, isAdmin, async (req, res) => {
    try {
        const { id } = req.params;

        // Prevent deleting yourself
        if (parseInt(id) === req.user.id) {
            return res.status(400).json({ success: false, message: 'Cannot delete your own account' });
        }

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        await user.destroy();
        res.json({ success: true, message: 'User deleted successfully' });

    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({ success: false, message: 'Error deleting user' });
    }
});

// Admin: Approve/Deny donation request
router.put('/admin/donations/:id', isAuthenticated, isAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const { status, adminNotes, duration } = req.body;

        if (!status || (status !== 'approved' && status !== 'denied')) {
            return res.status(400).json({ success: false, message: 'Invalid status' });
        }

        const donation = await DonationRequest.findByPk(id);
        if (!donation) {
            return res.status(404).json({ success: false, message: 'Donation request not found' });
        }

        // Update donation request
        await donation.update({
            status,
            adminNotes: adminNotes || ''
        });

        // If approved, grant subscription
        if (status === 'approved') {
            const subscription = await Subscription.findOne({
                where: { userId: donation.userId }
            });

            if (subscription) {
                const startDate = new Date();
                let durationDays = duration || (donation.requestedTier === 'starter' ? 5 : 30);
                const endDate = new Date(startDate.getTime() + durationDays * 24 * 60 * 60 * 1000);

                await subscription.update({
                    tier: donation.requestedTier,
                    startDate,
                    endDate,
                    dailyLimit: 5
                });
            }
        }

        res.json({ success: true, message: `Donation request ${status}` });

    } catch (error) {
        console.error('Update donation error:', error);
        res.status(500).json({ success: false, message: 'Error updating donation request' });
    }
});

// Admin: Update settings
router.put('/admin/settings', isAuthenticated, isAdmin, async (req, res) => {
    try {
        const settings = req.body;

        for (const [key, value] of Object.entries(settings)) {
            await AdminSettings.upsert({
                settingKey: key,
                settingValue: String(value)
            });
        }

        res.json({ success: true, message: 'Settings updated successfully' });

    } catch (error) {
        console.error('Update settings error:', error);
        res.status(500).json({ success: false, message: 'Error updating settings' });
    }
});

module.exports = router;
