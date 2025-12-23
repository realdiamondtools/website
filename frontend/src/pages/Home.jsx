import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import { FaGem, FaLayerGroup, FaChartLine } from 'react-icons/fa';
import { homePage } from '../data/content';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="hero-label">Diamond Cutting Expertise</div>
                        <h1>
                            Revolutionize Your <span>Tile Cutting with</span> <span>Real Diamond</span>
                        </h1>
                        <p className="hero-subtitle">
                            Real Diamond Tools is a leading B2B company that specializes in providing high-quality ceramic diamond cutters and abrasives for the tile cutting industry.
                        </p>
                        <div className="hero-buttons">
                            <button className="btn-white-pill" onClick={() => navigate('/products')}>
                                Explore Our Products
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-image-container"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        {/* Using the 3D rendered product */}
                        <img src="/assets/hero-product.png" alt="Real Diamond Tools Box" className="hero-product-img" />
                    </motion.div>
                </div>
            </section>

            {/* Icon Features Section */}
            <section className="section section-alt">
                <div className="container">
                    <div className="icon-features">
                        <FadeInWhenVisible>
                            <div className="icon-feature">
                                <div className="icon-circle">
                                    <FaGem />
                                </div>
                                <h3>Tile Cutting</h3>
                                <p>Unlock the full potential of your tile cutting operations with our advanced ceramic diamond cutters.</p>
                            </div>
                        </FadeInWhenVisible>
                        <FadeInWhenVisible delay={0.2}>
                            <div className="icon-feature">
                                <div className="icon-circle">
                                    <FaLayerGroup />
                                </div>
                                <h3>Unparalleled</h3>
                                <p>Experience the difference with our cutting-edge ceramic diamond tools designed for maximum performance.</p>
                            </div>
                        </FadeInWhenVisible>
                        <FadeInWhenVisible delay={0.4}>
                            <div className="icon-feature">
                                <div className="icon-circle">
                                    <FaChartLine />
                                </div>
                                <h3>Elevated Cutting</h3>
                                <p>Discover the transformative power of our ceramic diamond tools engineered to deliver uncompromising performance.</p>
                            </div>
                        </FadeInWhenVisible>
                    </div>
                </div>
            </section>

            {/* Split Section 1 (Unmatched Precision) */}
            <section className="section">
                <div className="container">
                    <div className="split-section">
                        <FadeInWhenVisible>
                            <div className="split-image" style={{ backgroundImage: 'url(/assets/diamond-cutters.png)' }}></div>
                        </FadeInWhenVisible>
                        <FadeInWhenVisible delay={0.2}>
                            <div className="split-content">
                                <div className="hero-label">Discover Our Capabilities</div>
                                <h2>Unmatched Precision and Reliability</h2>
                                <p>
                                    At Real Diamond Tools, we are committed to providing our clients with the best possible solutions for their tile cutting needs. Our innovative ceramic diamond cutters and abrasives are engineered to deliver unparalleled performance.
                                </p>
                                <button className="btn-white-pill" style={{ background: '#111', color: 'white', border: '1px solid #333' }} onClick={() => navigate('/about')}>
                                    Learn More
                                </button>
                            </div>
                        </FadeInWhenVisible>
                    </div>

                    {/* Split Section 2 (Elevate Your Tile Cutting) */}
                    <div className="split-section reversed">
                        <FadeInWhenVisible>
                            <div className="split-image" style={{ backgroundImage: 'url(/assets/abrasives.png)' }}></div>
                        </FadeInWhenVisible>
                        <FadeInWhenVisible delay={0.2}>
                            <div className="split-content">
                                <h2>Elevate Your Tile Cutting</h2>
                                <p>
                                    Unlock the full potential of your tile cutting business with our cutting-edge ceramic diamond tools. Designed for unparalleled precision, efficiency, and productivity in your operations.
                                </p>
                                <button className="btn-white-pill" style={{ background: 'transparent', border: '1px solid white', color: 'white' }} onClick={() => navigate('/products')}>
                                    Explore Our Solutions
                                </button>
                            </div>
                        </FadeInWhenVisible>
                    </div>
                </div>
            </section>
        </div>
    );
};

const FadeInWhenVisible = ({ children, delay = 0 }) => {
    const controls = useAnimation();
    const [ref, inView] = useInView();

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    return (
        <motion.div
            ref={ref}
            animate={controls}
            initial="hidden"
            transition={{ duration: 0.8, delay }}
            variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 30 }
            }}
        >
            {children}
        </motion.div>
    );
};

export default Home;
