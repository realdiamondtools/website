import React from 'react';
import { motion } from 'framer-motion';
import { aboutPage } from '../data/content';

const About = () => {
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
                        {aboutPage.hero.badge}
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        {aboutPage.hero.title}
                    </motion.h1>
                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        {aboutPage.hero.subtitle}
                    </motion.p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">{aboutPage.journey.title}</h2>
                        <p className="section-subtitle">
                            {aboutPage.journey.subtitle}
                        </p>
                    </div>
                    <div style={{ maxWidth: '900px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--color-text-light)' }}>
                        {aboutPage.journey.paragraphs.map((paragraph, index) => (
                            <p key={index} style={{ marginBottom: index !== aboutPage.journey.paragraphs.length - 1 ? '1.5rem' : '0' }}>
                                {paragraph}
                            </p>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    <div className="section-header">
                        <div className="section-badge">Our Values</div>
                        <h2 className="section-title">What Drives Us</h2>
                    </div>
                    <div className="values-grid">
                        {aboutPage.values.map((value, index) => (
                            <motion.div
                                className="value-card"
                                whileHover={{ scale: 1.05 }}
                                key={index}
                            >
                                <div className="value-icon">{value.icon}</div>
                                <h3 className="value-title">{value.title}</h3>
                                <p className="value-description">
                                    {value.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <div className="section-badge">Timeline</div>
                        <h2 className="section-title">Our Growth Story</h2>
                    </div>
                    <div className="timeline">
                        <motion.div
                            className="timeline-line"
                            initial={{ height: 0 }}
                            whileInView={{ height: '100%' }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                        ></motion.div>
                        {aboutPage.timeline.map((item, index) => (
                            <div className="timeline-item" key={index}>
                                {index % 2 === 0 ? (
                                    <>
                                        <motion.div
                                            className="timeline-content"
                                            style={{ textAlign: 'right' }}
                                            initial={{ opacity: 0, x: -50 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, margin: "-100px" }}
                                            transition={{ duration: 0.6, delay: 0.2 }}
                                        >
                                            <div className="timeline-year">{item.year}</div>
                                            <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>
                                                {item.title}
                                            </h4>
                                            <p style={{ color: 'var(--color-text-light)' }}>
                                                {item.description}
                                            </p>
                                        </motion.div>
                                        <motion.div
                                            className="timeline-dot"
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                                        ></motion.div>
                                        <div></div>
                                    </>
                                ) : (
                                    <>
                                        <div></div>
                                        <motion.div
                                            className="timeline-dot"
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                                        ></motion.div>
                                        <motion.div
                                            className="timeline-content"
                                            initial={{ opacity: 0, x: 50 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, margin: "-100px" }}
                                            transition={{ duration: 0.6, delay: 0.2 }}
                                        >
                                            <div className="timeline-year">{item.year}</div>
                                            <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>
                                                {item.title}
                                            </h4>
                                            <p style={{ color: 'var(--color-text-light)' }}>
                                                {item.description}
                                            </p>
                                        </motion.div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
