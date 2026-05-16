import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="footer" id="footer">
            <div className="footer__top-border"></div>
            <div className="container footer__content">
                <div className="footer__brand">
                    <div className="footer__logo">
                        <span className="footer__logo-icon">⟨/⟩</span>
                        <span className="footer__logo-text">Puish</span>
                    </div>
                    <p className="footer__tagline">
                        Building beautiful web experiences, one line of code at a time.
                    </p>
                </div>

                <div className="footer__links-group">
                    <h4 className="footer__links-title">Quick Links</h4>
                    <ul className="footer__links">
                        <li><a href="#hero" onClick={(e) => { e.preventDefault(); document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }); }}>Home</a></li>
                        <li><a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}>About</a></li>
                        <li><a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>Projects</a></li>
                        <li><a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>Contact</a></li>
                    </ul>
                </div>

                <div className="footer__links-group">
                    <h4 className="footer__links-title">Social</h4>
                    <ul className="footer__links">
                        <li><a href="https://github.com/puish-46" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i> GitHub</a></li>
                        <li><a href="https://www.linkedin.com/in/puish-choudhary-05335a399/" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in"></i> LinkedIn</a></li>
                    </ul>
                </div>
            </div>

            <div className="container footer__bottom">
                <p className="footer__copyright">
                    © {currentYear} Puish Choudhary. Built with <span className="footer__heart">❤</span> using React & Node.js
                </p>
                <button className="footer__back-to-top" onClick={scrollToTop} aria-label="Back to top" id="back-to-top">
                    <i className="fas fa-arrow-up"></i>
                </button>
            </div>
        </footer>
    );
};

export default Footer;
