require('dotenv').config();
const express = require('express');
const session = require('express-session');
const SequelizeStore = require('connect-session-sequelize')(session.Store);
const path = require('path');
const { sequelize, AdminSettings } = require('./models');
const { attachUser } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3000;

// Session store
const sessionStore = new SequelizeStore({
    db: sequelize,
    tableName: 'sessions'
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production'
    }
}));

// Sync session store
sessionStore.sync();

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Attach user to all requests
app.use(attachUser);

// Make admin settings available globally
app.use(async (req, res, next) => {
    try {
        const settings = await AdminSettings.findAll();
        const settingsObj = {};
        settings.forEach(s => {
            settingsObj[s.settingKey] = s.settingValue;
        });
        res.locals.settings = settingsObj;
        res.locals.siteName = settingsObj.siteName || 'Asset Freak';
    } catch (error) {
        console.error('Error fetching settings:', error);
        res.locals.settings = {};
        res.locals.siteName = 'Asset Freak';
    }
    next();
});

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/user', require('./routes/user'));
app.use('/admin', require('./routes/admin'));
app.use('/api', require('./routes/api'));
app.use('/', require('./routes/assets'));

// 404 handler
app.use((req, res) => {
    res.status(404).render('errors/404', {
        title: 'Page Not Found'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).render('errors/500', {
        title: 'Server Error',
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});

// Start server
sequelize.authenticate()
    .then(() => {
        console.log('✅ Database connected');
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`📂 Environment: ${process.env.NODE_ENV}`);
        });
    })
    .catch(err => {
        console.error('❌ Unable to connect to database:', err);
        process.exit(1);
    });
