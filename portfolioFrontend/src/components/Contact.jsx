import { useState } from 'react';
import { sendMessage } from '../services/api';
import './Contact.css';

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [sending, setSending] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.message) {
            setStatus({ type: 'error', message: 'Please fill in all required fields.' });
            return;
        }
        setSending(true);
        try {
            await sendMessage(form);
            setStatus({ type: 'success', message: 'Message sent successfully! I\'ll get back to you soon.' });
            setForm({ name: '', email: '', subject: '', message: '' });
        } catch {
            setStatus({ type: 'error', message: 'Failed to send message. Please try again or email directly.' });
        }
        setSending(false);
        setTimeout(() => setStatus({ type: '', message: '' }), 5000);
    };

    const contactInfo = [
        { icon: 'fas fa-envelope', label: 'Email', value: 'puishchoudhary@gmail.com', href: 'mailto:puishchoudhary@gmail.com' },
        { icon: 'fas fa-map-marker-alt', label: 'Location', value: 'Hyderabad, Telangana, India', href: null },
        { icon: 'fas fa-clock', label: 'Availability', value: 'Open to Opportunities', href: null },
    ];

    return (
        <section className="contact section" id="contact">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">Get In Touch</span>
                    <h2 className="section-title">Contact <span className="highlight">Me</span></h2>
                    <p className="section-description">
                        Have a project in mind or want to collaborate? Feel free to reach out!
                    </p>
                </div>

                <div className="contact__content">
                    {/* Contact Info */}
                    <div className="contact__info">
                        <h3 className="contact__info-title">Let's talk about everything!</h3>
                        <p className="contact__info-description">
                            I'm always open to discussing new projects, creative ideas, 
                            or opportunities to be part of your vision.
                        </p>

                        <div className="contact__info-items">
                            {contactInfo.map((item, i) => (
                                <div className="contact__info-item glass-card" key={i}>
                                    <div className="contact__info-icon">
                                        <i className={item.icon}></i>
                                    </div>
                                    <div>
                                        <span className="contact__info-label">{item.label}</span>
                                        {item.href ? (
                                            <a href={item.href} className="contact__info-value">{item.value}</a>
                                        ) : (
                                            <span className="contact__info-value">{item.value}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Social Links */}
                        <div className="contact__social">
                            <span className="contact__social-label">Find me on</span>
                            <div className="contact__social-links">
                                <a href="https://github.com/puish-46" className="contact__social-link" aria-label="GitHub" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i></a>
                                <a href="https://www.linkedin.com/in/puish-choudhary-05335a399/" className="contact__social-link" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in"></i></a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form className="contact__form glass-card" onSubmit={handleSubmit} id="contact-form">
                        <div className="contact__form-row">
                            <div className="contact__form-group">
                                <label htmlFor="contact-name">Name <span className="required">*</span></label>
                                <input
                                    type="text" id="contact-name" name="name"
                                    placeholder="Your name"
                                    value={form.name} onChange={handleChange} required
                                />
                            </div>
                            <div className="contact__form-group">
                                <label htmlFor="contact-email">Email <span className="required">*</span></label>
                                <input
                                    type="email" id="contact-email" name="email"
                                    placeholder="your@email.com"
                                    value={form.email} onChange={handleChange} required
                                />
                            </div>
                        </div>
                        <div className="contact__form-group">
                            <label htmlFor="contact-subject">Subject</label>
                            <input
                                type="text" id="contact-subject" name="subject"
                                placeholder="What's this about?"
                                value={form.subject} onChange={handleChange}
                            />
                        </div>
                        <div className="contact__form-group">
                            <label htmlFor="contact-message">Message <span className="required">*</span></label>
                            <textarea
                                id="contact-message" name="message" rows="5"
                                placeholder="Tell me about your project..."
                                value={form.message} onChange={handleChange} required
                            ></textarea>
                        </div>

                        {status.message && (
                            <div className={`contact__form-status contact__form-status--${status.type}`}>
                                <i className={status.type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle'}></i>
                                {status.message}
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary contact__submit" disabled={sending} id="contact-submit">
                            {sending ? (
                                <><div className="spinner" style={{ width: 20, height: 20, margin: 0, borderWidth: 2 }}></div> Sending...</>
                            ) : (
                                <><i className="fas fa-paper-plane"></i> Send Message</>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
