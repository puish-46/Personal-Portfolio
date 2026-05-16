import express from 'express';
import { ProjectModel } from '../models/projectModel.js';
import { verifyToken } from '../middlewares/verifyToken.js';

export const projectApp = express.Router();

// ===== PUBLIC ROUTES =====

// Get all projects (public)
projectApp.get('/', async (req, res) => {
    try {
        const projects = await ProjectModel.find().sort({ order: 1, createdAt: -1 });
        res.status(200).json({ message: 'All projects', payload: projects });
    } catch (err) {
        res.status(500).json({ message: 'Error fetching projects', error: err.message });
    }
});

// Get featured projects (public)
projectApp.get('/featured', async (req, res) => {
    try {
        const projects = await ProjectModel.find({ featured: true }).sort({ order: 1 });
        res.status(200).json({ message: 'Featured projects', payload: projects });
    } catch (err) {
        res.status(500).json({ message: 'Error fetching featured projects', error: err.message });
    }
});

// Get single project by ID (public)
projectApp.get('/:id', async (req, res) => {
    try {
        const project = await ProjectModel.findById(req.params.id);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        res.status(200).json({ message: 'Project found', payload: project });
    } catch (err) {
        res.status(500).json({ message: 'Error fetching project', error: err.message });
    }
});

// ===== ADMIN ROUTES =====

// Create project (admin)
projectApp.post('/', verifyToken, async (req, res) => {
    try {
        const newProject = new ProjectModel(req.body);
        await newProject.save();
        res.status(201).json({ message: 'Project created successfully', payload: newProject });
    } catch (err) {
        res.status(500).json({ message: 'Error creating project', error: err.message });
    }
});

// Update project (admin)
projectApp.put('/:id', verifyToken, async (req, res) => {
    try {
        const updatedProject = await ProjectModel.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );
        if (!updatedProject) {
            return res.status(404).json({ message: 'Project not found' });
        }
        res.status(200).json({ message: 'Project updated', payload: updatedProject });
    } catch (err) {
        res.status(500).json({ message: 'Error updating project', error: err.message });
    }
});

// Delete project (admin)
projectApp.delete('/:id', verifyToken, async (req, res) => {
    try {
        const deleted = await ProjectModel.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Project not found' });
        }
        res.status(200).json({ message: 'Project deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting project', error: err.message });
    }
});
