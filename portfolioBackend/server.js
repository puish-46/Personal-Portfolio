import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Import route handlers
import { projectApp } from './apis/projectApi.js';
import { skillApp } from './apis/skillApi.js';
import { adminApp } from './apis/adminApi.js';
import { contactApp } from './apis/contactApi.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:3000',
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));
app.use(express.json());

// API Routes
app.use('/api/projects', projectApp);
app.use('/api/skills', skillApp);
app.use('/api/admin', adminApp);
app.use('/api/contact', contactApp);

// Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({ message: 'Portfolio API is running!', status: 'OK' });
});

// Connect to MongoDB and start server
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err.message);
    });
