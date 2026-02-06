const path = require('path');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const axios = require('axios');
require('dotenv').config();

const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const eventRoutes = require('./routes/eventRoutes');
const otpRoutes = require('./routes/otpRoutes'); 

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/otp', otpRoutes);

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// Server-ke ping korar function
const keepAlive = (url) => {
    setInterval(async () => {
        try {
            await axios.get(url);
            console.log('Self-ping: Server is awake');
        } catch (error) {
            console.error('Ping failed:', error.message);
        }
    }, 840000); // 14 minute por por (14 * 60 * 1000 ms)
};

// Server start houar por eta call hobe
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    
    // Nicher line-ti add koro (Tomar Render URL ta dite hobe)
    keepAlive('https://your-app-name.onrender.com'); 
});