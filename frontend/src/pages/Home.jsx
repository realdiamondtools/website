import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { homePage, productsPage } from '../data/content';

const Home = () => {
    const navigate = useNavigate();

    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-bg"></div>
                <div className="hero-overlay"></div>
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        className="hero-badge"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        {homePage.hero.badge}
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        {homePage.hero.title}
                    </motion.h1>
                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        {homePage.hero.subtitle}
                    </motion.p>
                    <motion.div
                        className="hero-buttons"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <button className="btn-primary" onClick={() => navigate('/products')}>
                            View Products
                        </button>
                        <button className="btn-secondary" onClick={() => navigate('/contact')}>
                            Contact Us
                        </button>
                    </motion.div>
                    <motion.div
                        className="hero-features"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        {homePage.hero.features.map((feature, index) => (
                            <div className="hero-feature" key={index}>
                                <div className="hero-feature-icon"></div>
                                <span className="hero-feature-text">{feature.text}</span>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>
            </section>

            {/* Why RDT Section */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <div className="section-badge">Why Choose Us</div>
                        <h2 className="section-title">Why Real Diamond Tools?</h2>
                        <p className="section-subtitle">
                            We provide premium quality cutting tools with unmatched reliability
                            and customer service across Gujarat's ceramic industry.
                        </p>
                    </div>
                    <div className="features-grid">
                        {homePage.features.map((feature, index) => (
                            <motion.div
                                className="feature-card"
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                key={index}
                            >
                                <div className="feature-icon">{feature.icon}</div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="section section-alt">
                <div className="container">
                    <div className="stats-grid">
                        {homePage.stats.map((stat, index) => (
                            <motion.div
                                className="stat-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 * (index + 1) }}
                                key={index}
                            >
                                <div className="stat-number">{stat.number}</div>
                                <div className="stat-label">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Products Preview */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <div className="section-badge">Our Products</div>
                        <h2 className="section-title">Premium Cutting Solutions</h2>
                        <p className="section-subtitle">
                            Discover our range of high-performance diamond tools designed for
                            the ceramic manufacturing industry.
                        </p>
                    </div>
                    <div className="products-grid">
                        {productsPage.products.map((product, index) => (
                            <motion.div
                                className="product-card"
                                whileHover={{ scale: 1.02 }}
                                key={index}
                            >
                                <div
                                    className="product-image"
                                    style={{ backgroundImage: `url(${product.image})` }}
                                ></div>
                                <div className="product-content">
                                    <h3 className="product-title">{product.title}</h3>
                                    <p className="product-description">
                                        {product.description}
                                    </p>
                                    <div className="product-features">
                                        {product.tags.slice(0, 4).map((tag, i) => (
                                            <span className="product-feature-tag" key={i}>{tag}</span>
                                        ))}
                                    </div>
                                    <button className="product-btn" onClick={() => navigate('/products')}>
                                        View Details
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
