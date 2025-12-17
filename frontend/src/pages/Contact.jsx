import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { contactPage, companyInfo } from '../data/content';
import { submitContactForm } from '../services/api';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        try {
            await submitContactForm(formData);
            setStatus('success');
            setFormData({ name: '', email: '', phone: '', message: '' });
        } catch (error) {
            console.error("Error submitting form:", error);
            setStatus('error');
        }
    };

    return (
        <>
            <section className="hero" style={{ height: '60vh', marginTop: '80px' }}>
                <div className="hero-bg"></div>
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <motion.div
                        className="hero-badge"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        {contactPage.hero.badge}
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        {contactPage.hero.title}
                    </motion.h1>
                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        {contactPage.hero.subtitle}
                    </motion.p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="contact-grid">
                        <motion.div
                            className="contact-form"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <h3 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
                                Send Us a Message
                            </h3>
                            {status === 'success' && (
                                <div style={{ padding: '1rem', backgroundColor: '#d4edda', color: '#155724', marginBottom: '1rem', borderRadius: '0.25rem' }}>
                                    Message sent successfully! We will get back to you soon.
                                </div>
                            )}
                            {status === 'error' && (
                                <div style={{ padding: '1rem', backgroundColor: '#f8d7da', color: '#721c24', marginBottom: '1rem', borderRadius: '0.25rem' }}>
                                    Failed to send message. Please try again later.
                                </div>
                            )}
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label className="form-label">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-input"
                                        placeholder="Your name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-input"
                                        placeholder="your@email.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        className="form-input"
                                        placeholder={companyInfo.contact.phone}
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Message</label>
                                    <textarea
                                        name="message"
                                        className="form-textarea"
                                        placeholder="Tell us about your requirements..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>
                                <div className="form-buttons">
                                    <button type="submit" className="btn-submit" disabled={status === 'submitting'}>
                                        {status === 'submitting' ? 'Sending...' : 'Submit Inquiry'}
                                    </button>
                                    <button type="button" className="btn-whatsapp">
                                        <FaWhatsapp size={24} />
                                    </button>
                                </div>
                            </form>
                            <div className="map-container" style={{ marginTop: '2rem', borderRadius: '1rem', overflow: 'hidden', height: '300px' }}>
                                <iframe
                                    src={contactPage.mapUrl}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </motion.div>

                        <motion.div
                            className="contact-info"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <h3>Contact Information</h3>
                            <div className="contact-item">
                                <div className="contact-label">Phone</div>
                                <div className="contact-value">{companyInfo.contact.phone}</div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-label">Email</div>
                                <div className="contact-value">{companyInfo.contact.email}</div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-label">Address</div>
                                <div className="contact-value">
                                    {companyInfo.address.line1}<br />
                                    {companyInfo.address.line2}<br />
                                    {companyInfo.address.line3}
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-label">Business Hours</div>
                                <div className="contact-value">
                                    {companyInfo.businessHours.days}<br />
                                    {companyInfo.businessHours.time}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Contact;
