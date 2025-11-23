const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
console.log('Loading models...');
const { sequelize } = require('./models');
console.log('Models loaded.');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
console.log('Starting server on port', PORT);

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const storeRoutes = require('./routes/storeRoutes');
const ownerRoutes = require('./routes/ownerRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/owner', ownerRoutes);

// Test route
app.get('/', (req, res) => {
    res.send('Store Rating API is running');
});

// Sync database and start server
sequelize.sync({ force: false }).then(() => {
    console.log('Database synced');
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}).catch(err => {
    console.error('Database sync error:', err);
});
