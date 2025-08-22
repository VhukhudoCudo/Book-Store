import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import booksRoute from './routes/booksRoute.js';

// Load environment variables from .env
dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Root route
app.get('/', (req, res) => {
    return res.status(200).send("Welcome to the Bookstore");
});

// Books routes
app.use('/books', booksRoute);

// Use PORT from environment, fallback to 5555
const PORT = process.env.PORT || 5555;

// Use MongoDB URI from environment variable
const mongoDBURL = process.env.MONGO_URI;

mongoose
    .connect(mongoDBURL)
    .then(() => {
        console.log('Connected to MongoDB');
        // Bind to 0.0.0.0 for Render
        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server is running on port: ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection error:', error);
    });