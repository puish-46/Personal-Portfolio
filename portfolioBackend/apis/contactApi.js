import express from 'express';
import { MessageModel } from '../models/messageModel.js';
import { verifyToken } from '../middlewares/verifyToken.js';

export const contactApp = express.Router();

// Submit contact message (public)
contactApp.post('/', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Name, email, and message are required.' });
        }

        const newMessage = new MessageModel({ name, email, subject, message });
        await newMessage.save();

        res.status(201).json({ message: 'Message sent successfully!' });
    } catch (err) {
        res.status(500).json({ message: 'Error sending message', error: err.message });
    }
});

// Get all messages (admin)
contactApp.get('/', verifyToken, async (req, res) => {
    try {
        const messages = await MessageModel.find().sort({ createdAt: -1 });
        res.status(200).json({ message: 'All messages', payload: messages });
    } catch (err) {
        res.status(500).json({ message: 'Error fetching messages', error: err.message });
    }
});

// Mark message as read (admin)
contactApp.patch('/:id', verifyToken, async (req, res) => {
    try {
        const updated = await MessageModel.findByIdAndUpdate(
            req.params.id,
            { $set: { read: true } },
            { new: true }
        );
        if (!updated) {
            return res.status(404).json({ message: 'Message not found' });
        }
        res.status(200).json({ message: 'Message marked as read', payload: updated });
    } catch (err) {
        res.status(500).json({ message: 'Error updating message', error: err.message });
    }
});

// Delete message (admin)
contactApp.delete('/:id', verifyToken, async (req, res) => {
    try {
        const deleted = await MessageModel.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Message not found' });
        }
        res.status(200).json({ message: 'Message deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting message', error: err.message });
    }
});
