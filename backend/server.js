const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/auth', require('./routes/auth'));
app.use('/api/expenses', require('./routes/expense'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/recurring', require('./routes/recurring'));
app.use('/api/goals', require('./routes/goal'));
// Test route
app.get('/', (req, res) => {
    res.json({
        message: 'RupeeSense ML Backend is Running!'
    });
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully'))
    .catch((error) => console.log('MongoDB Error:', error.message));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});