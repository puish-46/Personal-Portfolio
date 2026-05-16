import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const location = useLocation();

    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        setIsMobileOpen(false);
        if (!isHome) {
            window.location.href = `/#${id}`;
            return;
        }
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const navLinks = [
        { label: 'Home', id: 'hero' },
        { label: 'About', id: 'about' },
        { label: 'Skills', id: 'skills' },
        { label: 'Projects', id: 'projects' },
        { label: 'Contact', id: 'contact' },
    ];

    return (
        <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`} id="navbar">
            <div className="container navbar__inner">
                <Link to="/" className="navbar__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <span className="navbar__logo-icon">⟨/⟩</span>
                    <span className="navbar__logo-text">Puish</span>
                </Link>

                <ul className={`navbar__links ${isMobileOpen ? 'navbar__links--open' : ''}`}>
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <button
                                className="navbar__link"
                                onClick={() => scrollToSection(link.id)}
                            >
                                {link.label}
                            </button>
                        </li>
                    ))}
                    <li className="navbar__links-cta">
                        <a
                            href="#contact"
                            className="btn btn-primary btn-sm"
                            onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
                        >
                            Hire Me
                        </a>
                    </li>
                </ul>

                <button
                    className={`navbar__hamburger ${isMobileOpen ? 'navbar__hamburger--open' : ''}`}
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                    aria-label="Toggle menu"
                    id="navbar-toggle"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
