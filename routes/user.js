const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { isAuthenticated } = require('../middleware/auth');

// All user routes require authentication
router.use(isAuthenticated);

router.get('/dashboard', userController.dashboard);
router.get('/profile', userController.profile);
router.get('/downloads', userController.downloads);

module.exports = router;
