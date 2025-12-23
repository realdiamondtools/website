import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { partnersPage } from '../data/content';

const Partners = () => {
    const navigate = useNavigate();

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
                        {partnersPage.hero.badge}
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        {partnersPage.hero.title}
                    </motion.h1>
                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        {partnersPage.hero.subtitle}
                    </motion.p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Our Valued Partners</h2>
                        <p className="section-subtitle">
                            Building lasting relationships with Gujarat's premier ceramic manufacturers since 2020.
                        </p>
                    </div>
                    <div className="timeline">
                        <div className="timeline-line"></div>
                        {partnersPage.partnersList.map((partner, index) => (
                            <motion.div
                                key={index}
                                className="timeline-item"
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className={`timeline-content ${index % 2 !== 0 ? 'right' : ''}`} style={{ gridColumn: index % 2 === 0 ? '1' : '3' }}>
                                    <h3 className="timeline-year" style={{ fontSize: '1.25rem' }}>{partner.year}</h3>
                                    <h4 className="value-title">{partner.name}</h4>
                                    <p className="value-description">{partner.description}</p>
                                    <a href={partner.website} className="nav-link" style={{ marginTop: '1rem', display: 'inline-block', fontSize: '0.9rem' }}>
                                        Visit Website →
                                    </a>
                                </div>
                                <div className="timeline-dot" style={{ gridColumn: '2' }}></div>
                                <div style={{ gridColumn: index % 2 === 0 ? '3' : '1' }}></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
                        Join Our Growing Network
                    </h2>
                    <p style={{ fontSize: '1.2rem', color: 'var(--color-text-light)', maxWidth: '700px', margin: '0 auto 2rem' }}>
                        Become a partner and experience the Real Diamond Tools difference.
                        Premium quality, reliable supply, and exceptional service await.
                    </p>
                    <button className="btn-primary" onClick={() => navigate('/contact')}>Get in Touch</button>
                </div>
            </section>
        </>
    );
};

export default Partners;
