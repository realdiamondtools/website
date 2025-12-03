import React from 'react';
import { motion } from 'framer-motion';
import { careersPage } from '../data/content';

const Careers = () => {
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
                        {careersPage.hero.badge}
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        {careersPage.hero.title}
                    </motion.h1>
                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        {careersPage.hero.subtitle}
                    </motion.p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Current Openings</h2>
                        <p className="section-subtitle">
                            We're always looking for talented individuals who share our passion for excellence.
                        </p>
                    </div>
                    <div className="jobs-grid">
                        {careersPage.jobs.map((job, index) => (
                            <motion.div
                                key={index}
                                className="job-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="job-header">
                                    <div>
                                        <h3 className="job-title">{job.title}</h3>
                                        <div className="job-meta">
                                            <span className="job-meta-item">📍 {job.location}</span>
                                            <span className="job-meta-item">💼 {job.type}</span>
                                            <span className="job-meta-item">⏱️ {job.experience}</span>
                                        </div>
                                    </div>
                                    <div className="job-badge">Open</div>
                                </div>
                                <p className="job-description">{job.description}</p>
                                <button className="job-apply-btn">Apply Now</button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
                        Why Work With Us?
                    </h2>
                    <div className="features-grid" style={{ marginTop: '3rem' }}>
                        {careersPage.benefits.map((benefit, index) => (
                            <div className="feature-card" key={index}>
                                <div className="feature-icon">{benefit.icon}</div>
                                <h3 className="feature-title">{benefit.title}</h3>
                                <p className="feature-description">
                                    {benefit.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Careers;
