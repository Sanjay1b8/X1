const express = require('express');
const router = express.Router();
const assetController = require('../controllers/assetController');

// Public routes
router.get('/', assetController.home);
router.get('/asset/:id', assetController.assetDetail);
router.get('/pricing', assetController.pricing);

// Auth pages (handled by auth routes)
router.get('/login', (req, res) => res.redirect('/auth/login'));
router.get('/register', (req, res) => res.redirect('/auth/register'));

module.exports = router;
