import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    longDescription: {
        type: String,
        default: ''
    },
    techStack: {
        type: [String],
        required: true
    },
    imageUrl: {
        type: String,
        default: ''
    },
    liveUrl: {
        type: String,
        default: ''
    },
    githubUrl: {
        type: String,
        default: ''
    },
    category: {
        type: String,
        enum: ['frontend', 'backend', 'fullstack', 'other'],
        default: 'fullstack'
    },
    featured: {
        type: Boolean,
        default: false
    },
    order: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

export const ProjectModel = mongoose.model('Project', projectSchema);
