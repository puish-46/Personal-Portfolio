import './About.css';

const About = () => {
    const stats = [
        { number: '6+', label: 'Projects Completed', icon: 'fas fa-code' },
        { number: '10+', label: 'Technologies', icon: 'fas fa-layer-group' },
        { number: '1+', label: 'Years Experience', icon: 'fas fa-calendar-alt' },
        { number: '100%', label: 'Dedication', icon: 'fas fa-heart' },
    ];

    return (
        <section className="about section" id="about">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">Get To Know Me</span>
                    <h2 className="section-title">About <span className="highlight">Me</span></h2>
                </div>

                <div className="about__content">
                    <div className="about__image-wrapper">
                        <div className="about__image-container">
                            <div className="about__image-placeholder">
                                <i className="fas fa-user-astronaut"></i>
                            </div>
                            <div className="about__image-border"></div>
                        </div>
                        <div className="about__experience-badge">
                            <span className="about__experience-number">1+</span>
                            <span className="about__experience-text">Years of<br/>Experience</span>
                        </div>
                    </div>

                    <div className="about__info">
                        <h3 className="about__heading">
                            A driven <span className="gradient-text">Full-Stack Developer</span> based in Hyderabad, India
                        </h3>
                        <p className="about__description">
                            I am a driven and hands-on tech enthusiast who believes in learning by building, 
                            solving, and continuously improving. With a practical mindset and strong ambition, 
                            I focus on developing real-world skills through projects and consistent growth.
                        </p>
                        <p className="about__description">
                            I am deeply career-oriented, always working toward new opportunities while 
                            strengthening my technical expertise and professional presence. Currently pursuing 
                            B.Tech in AI & ML at Anurag University, Hyderabad.
                        </p>

                        <div className="about__details">
                            <div className="about__detail-item">
                                <i className="fas fa-envelope"></i>
                                <span>puishchoudhary@gmail.com</span>
                            </div>
                            <div className="about__detail-item">
                                <i className="fas fa-map-marker-alt"></i>
                                <span>Hyderabad, Telangana, India</span>
                            </div>
                            <div className="about__detail-item">
                                <i className="fas fa-graduation-cap"></i>
                                <span>B.Tech in AI & ML, Anurag University</span>
                            </div>
                            <div className="about__detail-item">
                                <i className="fas fa-circle-check"></i>
                                <span>Open to Opportunities</span>
                            </div>
                        </div>

                        <a href="#contact" className="btn btn-primary" onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}>
                            <i className="fas fa-paper-plane"></i> Let's Talk
                        </a>
                    </div>
                </div>

                <div className="about__stats">
                    {stats.map((stat, index) => (
                        <div className="about__stat-card glass-card" key={index}>
                            <i className={stat.icon}></i>
                            <h4 className="about__stat-number gradient-text">{stat.number}</h4>
                            <p className="about__stat-label">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
