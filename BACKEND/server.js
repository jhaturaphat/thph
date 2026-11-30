
require('dotenv').config();

const express = require('express');
const https = require('https');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();

const isProduction = process.env.MODE === 'production';

// CORS Configuration
const corsOptions = {
    origin: isProduction
        ? process.env.FRONTEND_URL
        : 'http://localhost:4401',

    methods: [
        'GET',
        'HEAD',
        'PUT',
        'PATCH',
        'POST',
        'DELETE',
        'OPTIONS'
    ],

    allowedHeaders: [
        'Content-Type',
        'Authorization',
        'X-Requested-With',
        'Accept'
    ],

    credentials: true,
    optionsSuccessStatus: 204
};

// ตรวจสอบ CORS Configuration
console.log('CORS Origin:', corsOptions.origin);

// CORS Middleware ต้องอยู่ก่อน Middleware อื่น
app.use(cors(corsOptions));

// Parse Request Body
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Custom Middleware
app.use(require('./configs/middleware'));

// API Routes
app.use('/api', require('./routes'));

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});
