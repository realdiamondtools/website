import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { contactPage, companyInfo } from '../data/content';


const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [status, setStatus] = useState('idle');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <>
            <section className="hero-small">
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
                    <div className="contact-layout">
                        {/* Left Column: Contact Info */}
                        <motion.div
                            className="contact-info-panel"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <h2 className="panel-title">Get in Touch</h2>
                            <p className="panel-subtitle">We'd love to hear from you. Our team is always here to chat.</p>

                            <div className="contact-details">
                                <div className="contact-detail-item">
                                    <div className="contact-icon-box"><FaPhoneAlt /></div>
                                    <div>
                                        <h4>Phone</h4>
                                        <p>{companyInfo.contact.phone}</p>
                                    </div>
                                </div>
                                <div className="contact-detail-item">
                                    <div className="contact-icon-box"><FaEnvelope /></div>
                                    <div>
                                        <h4>Email</h4>
                                        <p>{companyInfo.contact.email}</p>
                                    </div>
                                </div>
                                <div className="contact-detail-item">
                                    <div className="contact-icon-box"><FaMapMarkerAlt /></div>
                                    <div>
                                        <h4>Office</h4>
                                        <p>
                                            {companyInfo.address.line1}<br />
                                            {companyInfo.address.line2}<br />
                                            {companyInfo.address.line3}
                                        </p>
                                    </div>
                                </div>
                                <div className="contact-detail-item">
                                    <div className="contact-icon-box"><FaClock /></div>
                                    <div>
                                        <h4>Hours</h4>
                                        <p>
                                            {companyInfo.businessHours.days}<br />
                                            {companyInfo.businessHours.time}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column: Visual Form */}
                        <motion.div
                            className="contact-form-panel"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <div className="form-wrapper">
                                <h3>Send a Message</h3>
                                {status === 'success' && (
                                    <div className="alert-success">
                                        Message sent! We'll be in touch soon.
                                    </div>
                                )}
                                {status === 'error' && (
                                    <div className="alert-error" style={{ color: 'red', marginBottom: '1rem' }}>
                                        Oops! There was a problem submitting your form.
                                    </div>
                                )}
                                <form
                                    action="https://formspree.io/f/xbdrqlrq"
                                    method="POST"
                                    onSubmit={async (e) => {
                                        e.preventDefault();
                                        setStatus('submitting');
                                        try {
                                            const response = await fetch("https://formspree.io/f/xbdrqlrq", {
                                                method: "POST",
                                                body: new FormData(e.target),
                                                headers: {
                                                    'Accept': 'application/json'
                                                }
                                            });
                                            if (response.ok) {
                                                setStatus('success');
                                                setFormData({ name: '', email: '', phone: '', message: '' });
                                            } else {
                                                setStatus('error');
                                            }
                                        } catch (error) {
                                            console.error("Error submitting form:", error);
                                            setStatus('error');
                                        }
                                    }}
                                >
                                    <div className="input-group">
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Your Name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="input-group">
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Email Address"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="input-group">
                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="Phone Number (Optional)"
                                            value={formData.phone}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="input-group">
                                        <textarea
                                            name="message"
                                            placeholder="How can we help you?"
                                            rows="4"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="submit-btn" disabled={status === 'submitting'}>
                                        {status === 'submitting' ? 'Sending...' : 'Send Message'}
                                    </button>
                                    <button
                                        type="button"
                                        className="whatsapp-btn"
                                        onClick={() => {
                                            const phone = companyInfo.contact.whatsapp.replace(/[^0-9]/g, '');
                                            const text = encodeURIComponent(
                                                `*New Inquiry from Website*\n\n` +
                                                `*Name:* ${formData.name || 'N/A'}\n` +
                                                `*Email:* ${formData.email || 'N/A'}\n` +
                                                `*Phone:* ${formData.phone || 'N/A'}\n\n` +
                                                `*Message:*\n${formData.message || ''}`
                                            );
                                            window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
                                        }}
                                    >
                                        <FaWhatsapp style={{ marginRight: '0.5rem' }} /> Chat on WhatsApp
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    </div>

                    {/* Full Width Map */}
                    <motion.div
                        className="map-section"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <iframe
                            src={contactPage.mapUrl}
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default Contact;
