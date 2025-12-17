import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { productsPage } from '../data/content';
import { getProducts } from '../services/api';

const Products = () => {
    const [products, setProducts] = useState(productsPage.products);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /* 
    // Temporarily disabled to use updated local content
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch products", err);
                // Fallback to static data if API fails (optional, for demo purposes)
                setProducts(productsPage.products);
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);
    */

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
                        {productsPage.hero.badge}
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        {productsPage.hero.title}
                    </motion.h1>
                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        {productsPage.hero.subtitle}
                    </motion.p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '2rem' }}>Loading products...</div>
                    ) : (
                        <div className="products-grid">
                            {products.map((product, index) => (
                                <motion.div
                                    className="product-card"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * (index + 1) }}
                                    key={product.id || index}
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
                                        <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--color-primary)', marginBottom: '1rem', marginTop: '1.5rem' }}>
                                            Key Features:
                                        </h4>
                                        <ul style={{ color: 'var(--color-text-light)', lineHeight: '1.8', marginBottom: '1.5rem', paddingLeft: '1.5rem' }}>
                                            {product.features && product.features.map((feature, i) => (
                                                <li key={i}>{feature}</li>
                                            ))}
                                        </ul>
                                        <div className="product-features">
                                            {product.tags && product.tags.map((tag, i) => (
                                                <span className="product-feature-tag" key={i}>{tag}</span>
                                            ))}
                                        </div>
                                        <button className="product-btn">Request Pricing</button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    <div className="section-header">
                        <div className="section-badge">Product Benefits</div>
                        <h2 className="section-title">Why Our Tools Stand Out</h2>
                    </div>
                    <div className="features-grid">
                        {productsPage.benefits.map((benefit, index) => (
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

export default Products;
