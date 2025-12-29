require('dotenv').config();
const { Category, Asset, sequelize } = require('../models');

async function resetCategories() {
    try {
        console.log('🗑️  Deleting all existing categories and assets...');

        // Delete all assets first
        await Asset.destroy({ where: {}, force: true });
        console.log('✅ Assets removed');

        // Delete all categories
        await Category.destroy({ where: {}, force: true });
        console.log('✅ Categories removed');

        console.log('\n📦 Creating categories in exact order...\n');

        const categories = [
            { name: '2D Assets', slug: '2d-assets', description: '2D sprites and graphics' },
            { name: '2D - Textures', slug: '2d-textures', description: '2D textures and patterns' },
            { name: 'Animations', slug: 'animations', description: 'Character and object animations' },
            { name: 'ArchViz', slug: 'archviz', description: 'Architectural visualization assets' },
            { name: 'Audio', slug: 'audio', description: 'Sound effects and music' },
            { name: 'Blueprints', slug: 'blueprints', description: 'Visual scripting blueprints' },
            { name: 'Characters', slug: 'characters', description: 'Character models and rigs' },
            { name: 'Code Plugins', slug: 'code-plugins', description: 'C++ and Blueprint plugins' },
            { name: 'Environments', slug: 'environments', description: 'Environment and landscape assets' },
            { name: 'FX', slug: 'fx', description: 'Visual effects and particles' },
            { name: 'Materials', slug: 'materials', description: 'PBR materials and shaders' },
            { name: 'Props', slug: 'props', description: 'Props and decorative objects' },
            { name: 'Weapons', slug: 'weapons', description: 'Weapons and combat assets' },
        ];

        for (let i = 0; i < categories.length; i++) {
            await Category.create(categories[i]);
            console.log(`✅ ${String(i + 1).padStart(2, ' ')}. ${categories[i].name}`);
        }

        console.log(`\n🎉 Complete! ${categories.length} categories created in exact order.`);
        console.log('\n📝 Category Order:');
        console.log('   1. 2D Assets');
        console.log('   2. 2D - Textures');
        console.log('   3. Animations');
        console.log('   4. ArchViz');
        console.log('   5. Audio');
        console.log('   6. Blueprints');
        console.log('   7. Characters');
        console.log('   8. Code Plugins');
        console.log('   9. Environments');
        console.log('   10. FX');
        console.log('   11. Materials');
        console.log('   12. Props');
        console.log('   13. Weapons (LAST)');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

resetCategories();
