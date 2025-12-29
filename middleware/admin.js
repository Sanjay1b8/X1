// Middleware to check if user is admin
function isAdmin(req, res, next) {
    if (req.session && req.session.userId && req.user && req.user.role === 'admin') {
        return next();
    }
    res.status(403).render('errors/403', {
        title: 'Access Denied',
        message: 'You do not have permission to access this page.'
    });
}

module.exports = { isAdmin };
