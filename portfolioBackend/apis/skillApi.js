import express from 'express';
import { SkillModel } from '../models/skillModel.js';
import { verifyToken } from '../middlewares/verifyToken.js';

export const skillApp = express.Router();

// ===== PUBLIC ROUTES =====

// Get all skills (public)
skillApp.get('/', async (req, res) => {
    try {
        const skills = await SkillModel.find().sort({ category: 1, order: 1 });
        res.status(200).json({ message: 'All skills', payload: skills });
    } catch (err) {
        res.status(500).json({ message: 'Error fetching skills', error: err.message });
    }
});

// ===== ADMIN ROUTES =====

// Create skill (admin)
skillApp.post('/', verifyToken, async (req, res) => {
    try {
        const newSkill = new SkillModel(req.body);
        await newSkill.save();
        res.status(201).json({ message: 'Skill created', payload: newSkill });
    } catch (err) {
        res.status(500).json({ message: 'Error creating skill', error: err.message });
    }
});

// Update skill (admin)
skillApp.put('/:id', verifyToken, async (req, res) => {
    try {
        const updatedSkill = await SkillModel.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );
        if (!updatedSkill) {
            return res.status(404).json({ message: 'Skill not found' });
        }
        res.status(200).json({ message: 'Skill updated', payload: updatedSkill });
    } catch (err) {
        res.status(500).json({ message: 'Error updating skill', error: err.message });
    }
});

// Delete skill (admin)
skillApp.delete('/:id', verifyToken, async (req, res) => {
    try {
        const deleted = await SkillModel.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Skill not found' });
        }
        res.status(200).json({ message: 'Skill deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting skill', error: err.message });
    }
});
