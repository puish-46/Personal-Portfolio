import { useState, useEffect } from 'react';
import { getProjects } from '../services/api';
import ProjectCard from './ProjectCard';
import './Projects.css';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState('all');

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await getProjects();
            setProjects(res.data.payload);
        } catch (err) {
            console.error('Failed to fetch projects:', err);
            // Fallback data
            setProjects([
                {
                    _id: '1', title: 'E-Commerce Platform',
                    description: 'A full-stack e-commerce application with user authentication, product catalog, shopping cart, and payment integration.',
                    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe API'],
                    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600',
                    liveUrl: '#', githubUrl: '#', category: 'fullstack', featured: true
                },
                {
                    _id: '2', title: 'Task Management Dashboard',
                    description: 'A Kanban-style task management app with drag-and-drop functionality and team collaboration features.',
                    techStack: ['React.js', 'Redux', 'Node.js', 'Socket.io', 'PostgreSQL'],
                    imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600',
                    liveUrl: '#', githubUrl: '#', category: 'fullstack', featured: true
                },
                {
                    _id: '3', title: 'Weather Forecast App',
                    description: 'A beautiful weather application with animated backgrounds, 7-day forecasts, and location-based weather data.',
                    techStack: ['JavaScript', 'HTML5', 'CSS3', 'OpenWeather API'],
                    imageUrl: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600',
                    liveUrl: '#', githubUrl: '#', category: 'frontend', featured: true
                },
                {
                    _id: '4', title: 'Blog Platform API',
                    description: 'A RESTful API for a blogging platform with authentication, CRUD operations, and role-based access control.',
                    techStack: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
                    imageUrl: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600',
                    liveUrl: '#', githubUrl: '#', category: 'backend', featured: false
                },
                {
                    _id: '5', title: 'Real-Time Chat App',
                    description: 'A modern chat application with private messaging, group chats, file sharing, and online status indicators.',
                    techStack: ['React.js', 'Socket.io', 'Node.js', 'MongoDB'],
                    imageUrl: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=600',
                    liveUrl: '#', githubUrl: '#', category: 'fullstack', featured: false
                },
                {
                    _id: '6', title: 'Portfolio Website',
                    description: 'This portfolio — a full-stack application with a stunning dark theme, glassmorphism effects, and admin panel.',
                    techStack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB'],
                    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600',
                    liveUrl: '#', githubUrl: '#', category: 'fullstack', featured: true
                },
            ]);
        }
        setLoading(false);
    };

    const filters = [
        { key: 'all', label: 'All Projects', icon: 'fas fa-th-large' },
        { key: 'fullstack', label: 'Full Stack', icon: 'fas fa-layer-group' },
        { key: 'frontend', label: 'Frontend', icon: 'fas fa-desktop' },
        { key: 'backend', label: 'Backend', icon: 'fas fa-server' },
    ];

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(p => p.category === activeFilter);

    return (
        <section className="projects section" id="projects">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">My Work</span>
                    <h2 className="section-title">Featured <span className="highlight">Projects</span></h2>
                    <p className="section-description">
                        A collection of projects that showcase my skills and experience
                    </p>
                </div>

                {/* Filters */}
                <div className="projects__filters">
                    {filters.map(f => (
                        <button
                            key={f.key}
                            className={`skills__filter-btn ${activeFilter === f.key ? 'skills__filter-btn--active' : ''}`}
                            onClick={() => setActiveFilter(f.key)}
                        >
                            <i className={f.icon}></i> {f.label}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="spinner"></div>
                ) : (
                    <div className="projects__grid">
                        {filteredProjects.map((project, index) => (
                            <ProjectCard key={project._id} project={project} index={index} />
                        ))}
                    </div>
                )}

                {!loading && filteredProjects.length === 0 && (
                    <p className="projects__empty">No projects found in this category.</p>
                )}
            </div>
        </section>
    );
};

export default Projects;
