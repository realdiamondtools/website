import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { faqPage } from '../data/content';

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);
    const navigate = useNavigate(); // Initialize hook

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
                        {faqPage.hero.badge}
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        {faqPage.hero.title}
                    </motion.h1>
                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        {faqPage.hero.subtitle}
                    </motion.p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="faq-container">
                        {faqPage.faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                className={`faq-item ${activeIndex === index ? 'active' : ''}`}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <div
                                    className="faq-question"
                                    onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                >
                                    {faq.question}
                                    <span className="faq-icon">▼</span>
                                </div>
                                <div className="faq-answer">
                                    <p>{faq.answer}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
                        Still Have Questions?
                    </h2>
                    <p style={{ fontSize: '1.2rem', color: 'var(--color-text-light)', maxWidth: '700px', margin: '0 auto 2rem' }}>
                        Our team is here to help. Reach out to us and we'll get back to you promptly.
                    </p>
                    <button className="btn-primary" onClick={() => navigate('/contact')}>Contact Us</button>
                </div>
            </section>
        </>
    );
};

export default FAQ;
