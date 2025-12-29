const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { isAuthenticated } = require('../middleware/auth');
const { isAdmin } = require('../middleware/admin');

// All admin routes require authentication and admin role
router.use(isAuthenticated);
router.use(isAdmin);

router.get('/', adminController.dashboard);
router.get('/dashboard', adminController.dashboard);
router.get('/users', adminController.users);
router.get('/assets', adminController.assets);
router.get('/donations', adminController.donations);
router.get('/settings', adminController.settings);

module.exports = router;
