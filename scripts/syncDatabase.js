require('dotenv').config();
const { sequelize } = require('../models');

async function syncDatabase() {
    try {
        console.log('🔄 Syncing database...');

        // Force sync (drops existing tables) - use with caution in production
        await sequelize.sync({ force: true });

        console.log('✅ Database synced successfully!');
        console.log('📊 Tables created:');
        console.log('  - users');
        console.log('  - categories');
        console.log('  - assets');
        console.log('  - subscriptions');
        console.log('  - downloads');
        console.log('  - admin_settings');
        console.log('  - donation_requests');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error syncing database:', error);
        process.exit(1);
    }
}

syncDatabase();
