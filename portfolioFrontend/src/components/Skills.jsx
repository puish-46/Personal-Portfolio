import { useState, useEffect } from 'react';
import { getSkills } from '../services/api';
import './Skills.css';

const categoryLabels = {
    language: { label: 'Languages', icon: 'fas fa-code' },
    framework: { label: 'Frameworks', icon: 'fas fa-cubes' },
    database: { label: 'Databases', icon: 'fas fa-database' },
    tool: { label: 'Tools', icon: 'fas fa-wrench' },
};

const Skills = () => {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('all');

    useEffect(() => {
        fetchSkills();
    }, []);

    const fetchSkills = async () => {
        try {
            const res = await getSkills();
            setSkills(res.data.payload);
        } catch (err) {
            console.error('Failed to fetch skills:', err);
            // Fallback data if backend is not running
            setSkills([
                { _id: '1', name: 'JavaScript', category: 'language', iconClass: 'fab fa-js-square' },
                { _id: '2', name: 'Python', category: 'language', iconClass: 'fab fa-python' },
                { _id: '3', name: 'HTML5', category: 'language', iconClass: 'fab fa-html5' },
                { _id: '4', name: 'CSS3', category: 'language', iconClass: 'fab fa-css3-alt' },
                { _id: '5', name: 'Java', category: 'language', iconClass: 'fab fa-java' },
                { _id: '6', name: 'React.js', category: 'framework', iconClass: 'fab fa-react' },
                { _id: '7', name: 'Node.js', category: 'framework', iconClass: 'fab fa-node-js' },
                { _id: '8', name: 'Express.js', category: 'framework', iconClass: 'fas fa-server' },
                { _id: '9', name: 'Bootstrap', category: 'framework', iconClass: 'fab fa-bootstrap' },
                { _id: '15', name: 'Tailwind CSS', category: 'framework', iconClass: 'fas fa-wind' },
                { _id: '10', name: 'MongoDB', category: 'database', iconClass: 'fas fa-database' },
                { _id: '11', name: 'MySQL', category: 'database', iconClass: 'fas fa-database' },
                { _id: '12', name: 'Git & GitHub', category: 'tool', iconClass: 'fab fa-git-alt' },
                { _id: '13', name: 'VS Code', category: 'tool', iconClass: 'fas fa-code' },
                { _id: '14', name: 'REST Client', category: 'tool', iconClass: 'fas fa-plug' },
            ]);
        }
        setLoading(false);
    };

    const filteredSkills = activeCategory === 'all'
        ? skills
        : skills.filter(s => s.category === activeCategory);

    const categories = ['all', ...Object.keys(categoryLabels)];

    return (
        <section className="skills section" id="skills">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">What I Know</span>
                    <h2 className="section-title">My <span className="highlight">Skills</span></h2>
                    <p className="section-description">
                        Technologies and tools I work with to bring ideas to life
                    </p>
                </div>

                {/* Category Filter */}
                <div className="skills__filters">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`skills__filter-btn ${activeCategory === cat ? 'skills__filter-btn--active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat === 'all' ? (
                                <><i className="fas fa-th-large"></i> All</>
                            ) : (
                                <><i className={categoryLabels[cat].icon}></i> {categoryLabels[cat].label}</>
                            )}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="spinner"></div>
                ) : (
                    <div className="skills__grid">
                        {filteredSkills.map((skill, index) => (
                            <div
                                className="skills__card glass-card"
                                key={skill._id}
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                <div className="skills__card-icon">
                                    <i className={skill.iconClass || 'fas fa-code'}></i>
                                </div>
                                <h4 className="skills__card-name">{skill.name}</h4>
                                <span className="badge">{categoryLabels[skill.category]?.label || skill.category}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Skills;
