import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        enum: ['language', 'framework', 'tool', 'database'],
        required: true
    },
    proficiency: {
        type: Number,
        min: 0,
        max: 100,
        default: 50
    },
    iconClass: {
        type: String,
        default: ''
    },
    order: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

export const SkillModel = mongoose.model('Skill', skillSchema);
