import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AdminModel } from '../models/adminModel.js';
import { verifyToken } from '../middlewares/verifyToken.js';

export const adminApp = express.Router();

// Admin registration (first-time setup only)
adminApp.post('/register', async (req, res) => {
    try {
        // Check if an admin already exists
        const existingAdmin = await AdminModel.findOne();
        if (existingAdmin) {
            return res.status(403).json({ message: 'Admin already exists. Registration disabled.' });
        }

        const { username, password, email } = req.body;

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create admin
        const admin = new AdminModel({
            username,
            password: hashedPassword,
            email
        });
        await admin.save();

        res.status(201).json({ message: 'Admin registered successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Error registering admin', error: err.message });
    }
});

// Admin login
adminApp.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Find admin
        const admin = await AdminModel.findOne({ username });
        if (!admin) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate JWT
        const token = jwt.sign(
            { id: admin._id, username: admin.username },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(200).json({
            message: 'Login successful',
            token,
            admin: { id: admin._id, username: admin.username, email: admin.email }
        });
    } catch (err) {
        res.status(500).json({ message: 'Error logging in', error: err.message });
    }
});

// Verify token / check auth status
adminApp.get('/verify', verifyToken, (req, res) => {
    res.status(200).json({ message: 'Token valid', admin: req.admin });
});
