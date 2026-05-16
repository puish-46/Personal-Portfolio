import './ProjectCard.css';

const ProjectCard = ({ project, index }) => {
    return (
        <div
            className="project-card glass-card"
            style={{ animationDelay: `${index * 0.1}s` }}
        >
            {/* Image */}
            <div className="project-card__image-wrapper">
                <img
                    src={project.imageUrl || 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600'}
                    alt={project.title}
                    className="project-card__image"
                    loading="lazy"
                />
                <div className="project-card__image-overlay">
                    <div className="project-card__overlay-actions">
                        {project.liveUrl && project.liveUrl !== '#' && (
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-card__overlay-btn" title="Live Demo">
                                <i className="fas fa-external-link-alt"></i>
                            </a>
                        )}
                        {project.githubUrl && project.githubUrl !== '#' && (
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-card__overlay-btn" title="Source Code">
                                <i className="fab fa-github"></i>
                            </a>
                        )}
                    </div>
                </div>
                {project.featured && (
                    <span className="project-card__featured-badge">
                        <i className="fas fa-star"></i> Featured
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="project-card__content">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">{project.description}</p>

                {/* Tech Stack */}
                <div className="project-card__tags">
                    {project.techStack?.map((tech, i) => (
                        <span className="badge" key={i}>{tech}</span>
                    ))}
                </div>

                {/* Actions */}
                <div className="project-card__actions">
                    {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                            <i className="fas fa-external-link-alt"></i> Live Demo
                        </a>
                    )}
                    {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                            <i className="fab fa-github"></i> Code
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
