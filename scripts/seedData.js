require('dotenv').config();
const bcrypt = require('bcrypt');
const { User, Category, Asset, Subscription, AdminSettings } = require('../models');

async function seedData() {
    try {
        console.log('🌱 Seeding database...');

        // Create admin user
        const hashedPassword = await bcrypt.hash('admin123', 10);
        const admin = await User.create({
            username: 'admin',
            email: 'admin@assetfreak.com',
            password: hashedPassword,
            role: 'admin'
        });
        console.log('✅ Admin user created (username: admin, password: admin123)');

        // Create admin subscription
        await Subscription.create({
            userId: admin.id,
            tier: 'premium',
            startDate: new Date(),
            endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
            dailyLimit: 999
        });

        // Create test user
        const testPassword = await bcrypt.hash('test123', 10);
        const testUser = await User.create({
            username: 'testuser',
            email: 'test@example.com',
            password: testPassword,
            role: 'user'
        });
        console.log('✅ Test user created (username: testuser, password: test123)');

        // Create test user subscription (free)
        await Subscription.create({
            userId: testUser.id,
            tier: 'free',
            dailyLimit: 3
        });

        // Create categories
        const categories = [
            { name: 'Environments', slug: 'environments', description: 'Complete environment packs and landscapes' },
            { name: 'Props', slug: 'props', description: 'Individual props and objects' },
            { name: 'Characters', slug: 'characters', description: 'Character models and animations' },
            { name: 'Materials', slug: 'materials', description: 'Material libraries and shaders' },
            { name: 'Blueprints', slug: 'blueprints', description: 'Blueprint scripts and systems' },
            { name: 'VFX', slug: 'vfx', description: 'Visual effects and particles' }
        ];

        for (const cat of categories) {
            await Category.create(cat);
        }
        console.log('✅ Categories created');

        // Get category IDs
        const envCategory = await Category.findOne({ where: { slug: 'environments' } });
        const propsCategory = await Category.findOne({ where: { slug: 'props' } });
        const vfxCategory = await Category.findOne({ where: { slug: 'vfx' } });

        // Create sample assets
        await Asset.create({
            title: 'Medieval Castle Environment',
            description: 'Complete medieval castle with modular pieces, fully textured and optimized for games.',
            categoryId: envCategory.id,
            type: 'free',
            downloadLink: 'https://drive.google.com/file/d/sample-free-asset-1',
            thumbnailUrl: 'https://via.placeholder.com/400x300/1a1a1a/ffffff?text=Castle',
            technicalDetails: 'Poly Count: 150K\nTextures: 4K PBR\nFormats: FBX, OBJ',
            supportedPlatforms: JSON.stringify(['Windows', 'Mac', 'Linux'])
        });

        await Asset.create({
            title: 'Sci-Fi Props Pack',
            description: 'Collection of 50+ sci-fi props including weapons, containers, and tech devices.',
            categoryId: propsCategory.id,
            type: 'paid',
            downloadLink: 'https://drive.google.com/file/d/sample-paid-asset-1',
            thumbnailUrl: 'https://via.placeholder.com/400x300/1a1a1a/ffffff?text=Sci-Fi+Props',
            technicalDetails: 'Poly Count: 20K average\nTextures: 2K-4K PBR\nFormats: FBX',
            supportedPlatforms: JSON.stringify(['Windows', 'Mac'])
        });

        await Asset.create({
            title: 'Fantasy Forest Pack',
            description: 'Lush forest environment with trees, rocks, plants and ground textures.',
            categoryId: envCategory.id,
            type: 'paid',
            downloadLink: 'https://drive.google.com/file/d/sample-paid-asset-2',
            thumbnailUrl: 'https://via.placeholder.com/400x300/1a1a1a/ffffff?text=Forest',
            technicalDetails: 'Poly Count: 200K\nTextures: 4K\nIncludes: 80+ models',
            supportedPlatforms: JSON.stringify(['Windows', 'Mac', 'Linux'])
        });

        await Asset.create({
            title: 'Magic VFX Collection',
            description: 'Over 100 magical visual effects including spells, portals, and particles.',
            categoryId: vfxCategory.id,
            type: 'free',
            downloadLink: 'https://drive.google.com/file/d/sample-free-asset-2',
            thumbnailUrl: 'https://via.placeholder.com/400x300/1a1a1a/ffffff?text=VFX',
            technicalDetails: 'Particle Systems: 100+\nTextures: 512x512 to 2K\nFormats: Unreal, Unity',
            supportedPlatforms: JSON.stringify(['Windows'])
        });

        console.log('✅ Sample assets created');

        // Create admin settings
        const settings = [
            { settingKey: 'siteName', settingValue: 'Asset Freak' },
            { settingKey: 'donationLink', settingValue: 'https://buymeacoffee.com/assetfreak' },
            { settingKey: 'freeDailyLimit', settingValue: '3' },
            { settingKey: 'starterDailyLimit', settingValue: '5' },
            { settingKey: 'premiumDailyLimit', settingValue: '5' },
            { settingKey: 'starterPrice', settingValue: '5' },
            { settingKey: 'premiumPrice', settingValue: '10' },
            { settingKey: 'starterDuration', settingValue: '5' },
            { settingKey: 'premiumDuration', settingValue: '30' },
            { settingKey: 'enableRegistration', settingValue: 'true' },
            { settingKey: 'maintenanceMode', settingValue: 'false' }
        ];

        for (const setting of settings) {
            await AdminSettings.create(setting);
        }
        console.log('✅ Admin settings created');

        console.log('\n🎉 Database seeded successfully!');
        console.log('\n📝 Login credentials:');
        console.log('   Admin: admin / admin123');
        console.log('   Test User: testuser / test123');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

seedData();
