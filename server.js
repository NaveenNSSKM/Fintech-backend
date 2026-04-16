require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const newsletterRoutes = require('./routes/newsletterRoutes');

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(express.json()); // Body parser
app.use(cors()); // Enable CORS
app.use(morgan('dev')); // Logging

// Routes
app.use('/api/newsletter', newsletterRoutes);

// Root route
app.get('/', (req, res) => {
    res.json({ message: 'Newsletter Signup API is running...' });
});

// Error handling for 404
app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
