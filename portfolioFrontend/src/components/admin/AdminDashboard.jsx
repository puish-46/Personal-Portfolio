import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getProjects, getSkills, getMessages, deleteProject, deleteSkill, deleteMessage } from '../../services/api';
import ProjectForm from './ProjectForm';
import SkillForm from './SkillForm';
import './Admin.css';

const AdminDashboard = () => {
    const { admin, logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('projects');
    const [projects, setProjects] = useState([]);
    const [skills, setSkills] = useState([]);
    const [messages, setMessages] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [showSkillForm, setShowSkillForm] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [projRes, skillRes, msgRes] = await Promise.all([
                getProjects(), getSkills(), getMessages()
            ]);
            setProjects(projRes.data.payload || []);
            setSkills(skillRes.data.payload || []);
            setMessages(msgRes.data.payload || []);
        } catch (err) {
            console.error('Failed to fetch data:', err);
        }
    };

    const handleDeleteProject = async (id) => {
        if (!window.confirm('Delete this project?')) return;
        try {
            await deleteProject(id);
            setProjects(projects.filter(p => p._id !== id));
        } catch (err) {
            alert('Failed to delete project');
        }
    };

    const handleDeleteSkill = async (id) => {
        if (!window.confirm('Delete this skill?')) return;
        try {
            await deleteSkill(id);
            setSkills(skills.filter(s => s._id !== id));
        } catch (err) {
            alert('Failed to delete skill');
        }
    };

    const handleDeleteMessage = async (id) => {
        if (!window.confirm('Delete this message?')) return;
        try {
            await deleteMessage(id);
            setMessages(messages.filter(m => m._id !== id));
        } catch (err) {
            alert('Failed to delete message');
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleEditProject = (project) => {
        setEditingProject(project);
        setShowForm(true);
    };

    const handleFormClose = () => {
        setShowForm(false);
        setEditingProject(null);
        fetchData();
    };

    const handleSkillFormClose = () => {
        setShowSkillForm(false);
        fetchData();
    };

    const tabs = [
        { key: 'projects', label: 'Projects', icon: 'fas fa-code', count: projects.length },
        { key: 'skills', label: 'Skills', icon: 'fas fa-wrench', count: skills.length },
        { key: 'messages', label: 'Messages', icon: 'fas fa-envelope', count: messages.length },
    ];

    return (
        <div className="admin-dashboard">
            {/* Sidebar */}
            <aside className="admin-sidebar glass-card">
                <div className="admin-sidebar__header">
                    <div className="admin-sidebar__avatar">
                        <i className="fas fa-user-shield"></i>
                    </div>
                    <h3>{admin?.username || 'Admin'}</h3>
                    <span className="badge">Administrator</span>
                </div>

                <nav className="admin-sidebar__nav">
                    {tabs.map(tab => (
                        <button
                            key={tab.key}
                            className={`admin-sidebar__nav-item ${activeTab === tab.key ? 'admin-sidebar__nav-item--active' : ''}`}
                            onClick={() => setActiveTab(tab.key)}
                        >
                            <i className={tab.icon}></i>
                            <span>{tab.label}</span>
                            <span className="admin-sidebar__count">{tab.count}</span>
                        </button>
                    ))}
                </nav>

                <div className="admin-sidebar__footer">
                    <a href="/" className="btn btn-secondary btn-sm" style={{ width: '100%', marginBottom: 8 }}>
                        <i className="fas fa-eye"></i> View Site
                    </a>
                    <button onClick={handleLogout} className="btn btn-secondary btn-sm" style={{ width: '100%', color: 'var(--accent-tertiary)', borderColor: 'rgba(255,107,157,0.3)' }}>
                        <i className="fas fa-sign-out-alt"></i> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="admin-main">
                <div className="admin-main__header">
                    <h2>{tabs.find(t => t.key === activeTab)?.label}</h2>
                    {activeTab === 'projects' && (
                        <button className="btn btn-primary btn-sm" onClick={() => { setEditingProject(null); setShowForm(true); }}>
                            <i className="fas fa-plus"></i> Add Project
                        </button>
                    )}
                    {activeTab === 'skills' && (
                        <button className="btn btn-primary btn-sm" onClick={() => setShowSkillForm(true)}>
                            <i className="fas fa-plus"></i> Add Skill
                        </button>
                    )}
                </div>

                {/* Project Form Modal */}
                {showForm && (
                    <ProjectForm project={editingProject} onClose={handleFormClose} />
                )}

                {/* Skill Form Modal */}
                {showSkillForm && (
                    <SkillForm onClose={handleSkillFormClose} />
                )}

                {/* Projects Tab */}
                {activeTab === 'projects' && (
                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Category</th>
                                    <th>Featured</th>
                                    <th>Tech Stack</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {projects.map(p => (
                                    <tr key={p._id}>
                                        <td className="admin-table__title">{p.title}</td>
                                        <td><span className="badge">{p.category}</span></td>
                                        <td>{p.featured ? <i className="fas fa-star" style={{ color: 'var(--accent-warm)' }}></i> : '—'}</td>
                                        <td className="admin-table__tech">{p.techStack?.slice(0, 3).join(', ')}{p.techStack?.length > 3 ? '...' : ''}</td>
                                        <td>
                                            <div className="admin-table__actions">
                                                <button onClick={() => handleEditProject(p)} className="admin-table__btn admin-table__btn--edit" title="Edit">
                                                    <i className="fas fa-edit"></i>
                                                </button>
                                                <button onClick={() => handleDeleteProject(p._id)} className="admin-table__btn admin-table__btn--delete" title="Delete">
                                                    <i className="fas fa-trash"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {projects.length === 0 && <p className="admin-empty">No projects yet. Add your first project!</p>}
                    </div>
                )}

                {/* Skills Tab */}
                {activeTab === 'skills' && (
                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Icon</th>
                                    <th>Name</th>
                                    <th>Category</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {skills.map(s => (
                                    <tr key={s._id}>
                                        <td><i className={s.iconClass || 'fas fa-code'} style={{ fontSize: '1.2rem', color: 'var(--accent-primary)' }}></i></td>
                                        <td className="admin-table__title">{s.name}</td>
                                        <td><span className="badge">{s.category}</span></td>
                                        <td>
                                            <button onClick={() => handleDeleteSkill(s._id)} className="admin-table__btn admin-table__btn--delete" title="Delete">
                                                <i className="fas fa-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {skills.length === 0 && <p className="admin-empty">No skills yet. Add your first skill!</p>}
                    </div>
                )}

                {/* Messages Tab */}
                {activeTab === 'messages' && (
                    <div className="admin-messages">
                        {messages.map(m => (
                            <div className="admin-message glass-card" key={m._id}>
                                <div className="admin-message__header">
                                    <div>
                                        <strong>{m.name}</strong>
                                        <span className="admin-message__email">{m.email}</span>
                                    </div>
                                    <div className="admin-message__meta">
                                        <span className="admin-message__date">{new Date(m.createdAt).toLocaleDateString()}</span>
                                        <button onClick={() => handleDeleteMessage(m._id)} className="admin-table__btn admin-table__btn--delete" title="Delete">
                                            <i className="fas fa-trash"></i>
                                        </button>
                                    </div>
                                </div>
                                {m.subject && <p className="admin-message__subject">{m.subject}</p>}
                                <p className="admin-message__body">{m.message}</p>
                            </div>
                        ))}
                        {messages.length === 0 && <p className="admin-empty">No messages yet.</p>}
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminDashboard;
