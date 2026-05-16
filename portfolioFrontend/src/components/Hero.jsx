import { useEffect, useState } from 'react';
import './Hero.css';

const roles = ['Full-Stack Developer', 'MERN Stack Developer', 'Problem Solver', 'Tech Enthusiast', 'AI & ML Learner'];

const Hero = () => {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayed, setDisplayed] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = roles[roleIndex];
        let timeout;

        if (!isDeleting && displayed.length < currentRole.length) {
            timeout = setTimeout(() => {
                setDisplayed(currentRole.slice(0, displayed.length + 1));
            }, 80);
        } else if (!isDeleting && displayed.length === currentRole.length) {
            timeout = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && displayed.length > 0) {
            timeout = setTimeout(() => {
                setDisplayed(currentRole.slice(0, displayed.length - 1));
            }, 40);
        } else if (isDeleting && displayed.length === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
        }

        return () => clearTimeout(timeout);
    }, [displayed, isDeleting, roleIndex]);

    return (
        <section className="hero section" id="hero">
            {/* Animated background shapes */}
            <div className="hero__bg-shapes">
                <div className="hero__shape hero__shape--1"></div>
                <div className="hero__shape hero__shape--2"></div>
                <div className="hero__shape hero__shape--3"></div>
                <div className="hero__shape hero__shape--4"></div>
                <div className="hero__shape hero__shape--5"></div>
            </div>

            {/* Grid pattern overlay */}
            <div className="hero__grid-overlay"></div>

            <div className="container hero__content">
                <div className="hero__text">
                    <p className="hero__greeting animate-fade-in-up">
                        <span className="hero__wave">👋</span> Hello, I'm
                    </p>
                    <h1 className="hero__name animate-fade-in-up delay-1">
                     <span className="gradient-text">Puish</span>
                    </h1>
                    <div className="hero__role-wrapper animate-fade-in-up delay-2">
                        <span className="hero__role-prefix">I'm a </span>
                        <span className="hero__role">
                            {displayed}
                            <span className="hero__cursor">|</span>
                        </span>
                    </div>
                    <p className="hero__bio animate-fade-in-up delay-3">
                        A driven tech enthusiast who believes in learning by building and solving. 
                        Focused on developing real-world skills through projects and consistent growth.
                    </p>
                    <div className="hero__actions animate-fade-in-up delay-4">
                        <a href="#projects" className="btn btn-primary" onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                        }}>
                            <i className="fas fa-rocket"></i> View Projects
                        </a>
                        <a href="#contact" className="btn btn-secondary" onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}>
                            <i className="fas fa-envelope"></i> Contact Me
                        </a>
                    </div>
                    <div className="hero__social animate-fade-in-up delay-5">
                        <a href="https://github.com/puish-46" className="hero__social-link" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-github"></i>
                        </a>
                        <a href="https://www.linkedin.com/in/puish-choudhary-05335a399/" className="hero__social-link" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-linkedin-in"></i>
                        </a>
                    </div>
                </div>

                <div className="hero__visual animate-fade-in delay-2">
                    <div className="hero__code-window">
                        <div className="hero__code-header">
                            <span className="hero__code-dot hero__code-dot--red"></span>
                            <span className="hero__code-dot hero__code-dot--yellow"></span>
                            <span className="hero__code-dot hero__code-dot--green"></span>
                            <span className="hero__code-title">puish.js</span>
                        </div>
                        <pre className="hero__code-body">
<code><span className="code-keyword">const</span> <span className="code-variable">developer</span> = {'{'}{'\n'}  <span className="code-key">name</span>: <span className="code-string">"Puish Choudhary"</span>,{'\n'}  <span className="code-key">role</span>: <span className="code-string">"Full-Stack Dev"</span>,{'\n'}  <span className="code-key">skills</span>: [<span className="code-string">"React"</span>, <span className="code-string">"Node"</span>, <span className="code-string">"MongoDB"</span>],{'\n'}  <span className="code-key">passion</span>: <span className="code-string">"Building cool stuff"</span>,{'\n'}  <span className="code-key">hireable</span>: <span className="code-boolean">true</span>{'\n'}{'}'};{'\n'}{'\n'}<span className="code-keyword">export default</span> developer;</code>
                        </pre>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="hero__scroll-indicator">
                <div className="hero__scroll-mouse">
                    <div className="hero__scroll-wheel"></div>
                </div>
                <span>Scroll Down</span>
            </div>
        </section>
    );
};

export default Hero;
