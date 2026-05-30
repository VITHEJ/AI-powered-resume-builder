// Authentication middleware - checks if user is logged in
const isAuthenticated = (req, res, next) => {
    if (req.isAuthenticated()) {
        return next();
    }
    // Redirect to login if not authenticated
    res.redirect('/login');
};

// Optional: Authorization middleware for specific roles (if needed in future)
const isAuthorized = (allowedRoles) => {
    return (req, res, next) => {
        if (req.isAuthenticated() && allowedRoles.includes(req.user.role)) {
            return next();
        }
        res.status(403).render('error', { message: 'Access Denied' });
    };
};

// Middleware to pass user to views
const setUserInLocals = (req, res, next) => {
    if (req.isAuthenticated()) {
        res.locals.user = req.user;
    } else {
        res.locals.user = null;
    }
    next();
};

module.exports = {
    isAuthenticated,
    isAuthorized,
    setUserInLocals
};
