import { useState } from 'react';
import { createProject, updateProject } from '../../services/api';
import './Admin.css';

const ProjectForm = ({ project, onClose }) => {
    const isEdit = !!project;
    const [form, setForm] = useState({
        title: project?.title || '', description: project?.description || '',
        longDescription: project?.longDescription || '', techStack: project?.techStack?.join(', ') || '',
        imageUrl: project?.imageUrl || '', liveUrl: project?.liveUrl || '',
        githubUrl: project?.githubUrl || '', category: project?.category || 'fullstack',
        featured: project?.featured || false, order: project?.order || 0,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); setLoading(true); setError('');
        const payload = { ...form, techStack: form.techStack.split(',').map(t => t.trim()).filter(Boolean), order: Number(form.order) };
        try {
            if (isEdit) await updateProject(project._id, payload);
            else await createProject(payload);
            onClose();
        } catch (err) { setError(err.response?.data?.message || 'Failed to save.'); }
        setLoading(false);
    };

    return (
        <div className="admin-modal-overlay" onClick={onClose}>
            <div className="admin-modal glass-card" onClick={(e) => e.stopPropagation()}>
                <div className="admin-modal__header">
                    <h3>{isEdit ? 'Edit Project' : 'Add New Project'}</h3>
                    <button onClick={onClose} className="admin-modal__close"><i className="fas fa-times"></i></button>
                </div>
                <form onSubmit={handleSubmit} className="admin-modal__form">
                    <div className="contact__form-row">
                        <div className="contact__form-group"><label>Title *</label><input name="title" value={form.title} onChange={handleChange} required /></div>
                        <div className="contact__form-group"><label>Category</label>
                            <select name="category" value={form.category} onChange={handleChange} className="admin-select">
                                <option value="fullstack">Full Stack</option><option value="frontend">Frontend</option>
                                <option value="backend">Backend</option><option value="other">Other</option>
                            </select>
                        </div>
                    </div>
                    <div className="contact__form-group"><label>Short Description *</label><textarea name="description" value={form.description} onChange={handleChange} rows="2" required /></div>
                    <div className="contact__form-group"><label>Tech Stack (comma separated)</label><input name="techStack" value={form.techStack} onChange={handleChange} placeholder="React, Node.js, MongoDB" /></div>
                    <div className="contact__form-row">
                        <div className="contact__form-group"><label>Image URL</label><input name="imageUrl" value={form.imageUrl} onChange={handleChange} /></div>
                        <div className="contact__form-group"><label>Order</label><input name="order" type="number" value={form.order} onChange={handleChange} /></div>
                    </div>
                    <div className="contact__form-row">
                        <div className="contact__form-group"><label>Live URL</label><input name="liveUrl" value={form.liveUrl} onChange={handleChange} /></div>
                        <div className="contact__form-group"><label>GitHub URL</label><input name="githubUrl" value={form.githubUrl} onChange={handleChange} /></div>
                    </div>
                    <label className="admin-checkbox"><input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} /><span className="admin-checkbox__mark"></span> Mark as Featured</label>
                    {error && <div className="contact__form-status contact__form-status--error"><i className="fas fa-exclamation-circle"></i> {error}</div>}
                    <div className="admin-modal__actions">
                        <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : (isEdit ? 'Update' : 'Create')}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProjectForm;
