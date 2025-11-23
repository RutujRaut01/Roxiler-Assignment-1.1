const { sequelize, User } = require('./models');
const bcrypt = require('bcrypt');

async function seed() {
    try {
        await sequelize.sync({ force: false });

        const adminEmail = 'admin@example.com';
        const existingAdmin = await User.findOne({ where: { email: adminEmail } });

        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash('Admin@123', 10);
            await User.create({
                name: 'System Admin',
                email: adminEmail,
                password: hashedPassword,
                address: 'Admin HQ',
                role: 'admin'
            });
            console.log('Admin user created: admin@example.com / Admin@123');
        } else {
            console.log('Admin user already exists');
        }
    } catch (error) {
        console.error('Seed error:', error);
    } finally {
        await sequelize.close();
    }
}

seed();
