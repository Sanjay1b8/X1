// Middleware to check if user is authenticated
function isAuthenticated(req, res, next) {
    if (req.session && req.session.userId) {
        return next();
    }
    res.redirect('/login');
}

// Middleware to check if user is NOT authenticated (for login/register pages)
function isNotAuthenticated(req, res, next) {
    if (req.session && req.session.userId) {
        return res.redirect('/');
    }
    next();
}

// Middleware to attach user data to all requests
async function attachUser(req, res, next) {
    if (req.session && req.session.userId) {
        try {
            const { User, Subscription } = require('../models');
            const user = await User.findByPk(req.session.userId, {
                include: [{ model: Subscription }]
            });

            if (user) {
                req.user = user;
                res.locals.user = user;
                res.locals.isAuthenticated = true;
            } else {
                // User not found, clear session
                req.session.destroy();
            }
        } catch (error) {
            console.error('Error attaching user:', error);
        }
    } else {
        res.locals.user = null;
        res.locals.isAuthenticated = false;
    }
    next();
}

module.exports = {
    isAuthenticated,
    isNotAuthenticated,
    attachUser
};
