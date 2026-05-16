import { useState } from 'react';
import { createSkill, updateSkill } from '../../services/api';
import './Admin.css';

const SkillForm = ({ skill, onClose }) => {
    const isEdit = !!skill;
    const [form, setForm] = useState({
        name: skill?.name || '',
        category: skill?.category || 'language',
        proficiency: skill?.proficiency || 50,
        iconClass: skill?.iconClass || '',
        order: skill?.order || 0,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        const payload = { ...form, proficiency: Number(form.proficiency), order: Number(form.order) };
        try {
            if (isEdit) await updateSkill(skill._id, payload);
            else await createSkill(payload);
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save skill.');
        }
        setLoading(false);
    };

    const iconSuggestions = [
        { label: 'JavaScript', value: 'fab fa-js-square' },
        { label: 'Python', value: 'fab fa-python' },
        { label: 'Java', value: 'fab fa-java' },
        { label: 'HTML5', value: 'fab fa-html5' },
        { label: 'CSS3', value: 'fab fa-css3-alt' },
        { label: 'React', value: 'fab fa-react' },
        { label: 'Node.js', value: 'fab fa-node-js' },
        { label: 'Bootstrap', value: 'fab fa-bootstrap' },
        { label: 'Git', value: 'fab fa-git-alt' },
        { label: 'Docker', value: 'fab fa-docker' },
        { label: 'Database', value: 'fas fa-database' },
        { label: 'Server', value: 'fas fa-server' },
        { label: 'Code', value: 'fas fa-code' },
        { label: 'Terminal', value: 'fas fa-terminal' },
        { label: 'Cloud', value: 'fas fa-cloud' },
        { label: 'Wrench', value: 'fas fa-wrench' },
    ];

    return (
        <div className="admin-modal-overlay" onClick={onClose}>
            <div className="admin-modal glass-card" onClick={(e) => e.stopPropagation()}>
                <div className="admin-modal__header">
                    <h3>{isEdit ? 'Edit Skill' : 'Add New Skill'}</h3>
                    <button onClick={onClose} className="admin-modal__close"><i className="fas fa-times"></i></button>
                </div>
                <form onSubmit={handleSubmit} className="admin-modal__form">
                    <div className="contact__form-row">
                        <div className="contact__form-group">
                            <label>Skill Name *</label>
                            <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. TypeScript" required />
                        </div>
                        <div className="contact__form-group">
                            <label>Category *</label>
                            <select name="category" value={form.category} onChange={handleChange} className="admin-select">
                                <option value="language">Language</option>
                                <option value="framework">Framework</option>
                                <option value="database">Database</option>
                                <option value="tool">Tool</option>
                            </select>
                        </div>
                    </div>

                    <div className="contact__form-group">
                        <label>Icon Class</label>
                        <input name="iconClass" value={form.iconClass} onChange={handleChange} placeholder="e.g. fab fa-react" />
                        <div className="skill-form__icon-suggestions">
                            {iconSuggestions.map((icon) => (
                                <button
                                    type="button"
                                    key={icon.value}
                                    className={`skill-form__icon-btn ${form.iconClass === icon.value ? 'skill-form__icon-btn--active' : ''}`}
                                    onClick={() => setForm({ ...form, iconClass: icon.value })}
                                    title={icon.label}
                                >
                                    <i className={icon.value}></i>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="contact__form-row">
                        <div className="contact__form-group">
                            <label>Display Order</label>
                            <input name="order" type="number" value={form.order} onChange={handleChange} />
                        </div>
                    </div>

                    {/* Preview */}
                    <div className="skill-form__preview">
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 8, display: 'block' }}>Preview</span>
                        <div className="skills__card glass-card" style={{ maxWidth: 200, margin: '0 auto', animation: 'none', opacity: 1 }}>
                            <div className="skills__card-icon">
                                <i className={form.iconClass || 'fas fa-code'}></i>
                            </div>
                            <h4 className="skills__card-name">{form.name || 'Skill Name'}</h4>
                            <span className="badge">{form.category}</span>
                        </div>
                    </div>

                    {error && <div className="contact__form-status contact__form-status--error"><i className="fas fa-exclamation-circle"></i> {error}</div>}
                    <div className="admin-modal__actions">
                        <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : (isEdit ? 'Update' : 'Add Skill')}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SkillForm;
