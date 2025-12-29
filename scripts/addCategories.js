require('dotenv').config();
const { Category } = require('../models');

async function addCategories() {
    try {
        console.log('📦 Adding comprehensive asset categories...');

        const newCategories = [
            { name: '2D Assets', slug: '2d-assets', description: '2D sprites, textures, and UI elements' },
            { name: '3D Models', slug: '3d-models', description: 'High-quality 3D models and meshes' },
            { name: 'Animations', slug: 'animations', description: 'Character and object animations' },
            { name: 'Audio', slug: 'audio', description: 'Sound effects and audio files' },
            { name: 'Code Plugins', slug: 'code-plugins', description: 'C++ and Blueprint plugins' },
            { name: 'Complete Projects', slug: 'complete-projects', description: 'Full game projects and templates' },
            { name: 'FX', slug: 'fx', description: 'Particle effects and visual FX' },
            { name: 'Music', slug: 'music', description: 'Background music and soundtracks' },
            { name: 'Niagara VFX', slug: 'niagara-vfx', description: 'Niagara particle systems' },
            { name: 'Sound Effects', slug: 'sound-effects', description: 'SFX and sound libraries' },
            { name: 'Textures', slug: 'textures', description: 'High-resolution textures and materials' },
            { name: 'Tools', slug: 'tools', description: 'Editor tools and utilities' },
            { name: 'UI Elements', slug: 'ui-elements', description: 'User interface components' },
            { name: 'Vehicles', slug: 'vehicles', description: 'Vehicles and transportation assets' },
            { name: 'Weapons', slug: 'weapons', description: 'Weapons and combat assets' },
        ];

        let added = 0;
        let skipped = 0;

        for (const cat of newCategories) {
            const existing = await Category.findOne({ where: { slug: cat.slug } });
            if (!existing) {
                await Category.create(cat);
                console.log(`✅ Added: ${cat.name}`);
                added++;
            } else {
                console.log(`⏭️  Skipped (exists): ${cat.name}`);
                skipped++;
            }
        }

        console.log(`\n🎉 Complete!`);
        console.log(`   Added: ${added} categories`);
        console.log(`   Skipped: ${skipped} categories`);
        console.log(`\n📊 Total categories in database: ${await Category.count()}`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Error adding categories:', error);
        process.exit(1);
    }
}

addCategories();
