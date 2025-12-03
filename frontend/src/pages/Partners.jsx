import React from 'react';
import { motion } from 'framer-motion';
import { partnersPage } from '../data/content';

const Partners = () => {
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
                    <div className="partners-grid">
                        {partnersPage.partnersList.map((partner, index) => (
                            <motion.div
                                key={index}
                                className="partner-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.05 }}
                            >
                                <div className="partner-logo">{partner}</div>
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
                    <button className="btn-primary">Get in Touch</button>
                </div>
            </section>
        </>
    );
};

export default Partners;
