const bcrypt = require('bcrypt');
const { User, Subscription } = require('../models');

// Show register page
exports.showRegister = (req, res) => {
    res.render('register', { title: 'Register', error: null });
};

// Handle registration
exports.register = async (req, res) => {
    try {
        const { username, email, password, confirmPassword } = req.body;

        // Validation
        if (!username || !email || !password || !confirmPassword) {
            return res.render('register', {
                title: 'Register',
                error: 'All fields are required'
            });
        }

        if (password !== confirmPassword) {
            return res.render('register', {
                title: 'Register',
                error: 'Passwords do not match'
            });
        }

        if (password.length < 6) {
            return res.render('register', {
                title: 'Register',
                error: 'Password must be at least 6 characters'
            });
        }

        // Check if user exists
        const existingUser = await User.findOne({
            where: { email }
        });

        if (existingUser) {
            return res.render('register', {
                title: 'Register',
                error: 'Email already registered'
            });
        }

        const existingUsername = await User.findOne({
            where: { username }
        });

        if (existingUsername) {
            return res.render('register', {
                title: 'Register',
                error: 'Username already taken'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({
            username,
            email,
            password: hashedPassword,
            role: 'user'
        });

        // Create free subscription
        await Subscription.create({
            userId: user.id,
            tier: 'free',
            dailyLimit: 3
        });

        // Log user in
        req.session.userId = user.id;
        req.session.save(() => {
            res.redirect('/');
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.render('register', {
            title: 'Register',
            error: 'An error occurred during registration'
        });
    }
};

// Show login page
exports.showLogin = (req, res) => {
    res.render('login', { title: 'Login', error: null });
};

// Handle login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.render('login', {
                title: 'Login',
                error: 'Email and password are required'
            });
        }

        // Find user
        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.render('login', {
                title: 'Login',
                error: 'Invalid email or password'
            });
        }

        // Check password
        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            return res.render('login', {
                title: 'Login',
                error: 'Invalid email or password'
            });
        }

        // Set session
        req.session.userId = user.id;
        req.session.save(() => {
            // Redirect admin to admin panel, others to home
            if (user.role === 'admin') {
                res.redirect('/admin');
            } else {
                res.redirect('/');
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.render('login', {
            title: 'Login',
            error: 'An error occurred during login'
        });
    }
};

// Handle logout
exports.logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Logout error:', err);
        }
        res.redirect('/');
    });
};
