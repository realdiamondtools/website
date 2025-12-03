import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryPage } from '../data/content';

const Gallery = () => {
    const [lightboxImage, setLightboxImage] = useState(null);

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
                        {galleryPage.hero.badge}
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        {galleryPage.hero.title}
                    </motion.h1>
                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        {galleryPage.hero.subtitle}
                    </motion.p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="gallery-grid">
                        {galleryPage.images.map((image, index) => (
                            <motion.div
                                key={index}
                                className="gallery-item"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.03 }}
                                onClick={() => setLightboxImage(image)}
                            >
                                <div
                                    className="gallery-image"
                                    style={{ backgroundImage: `url(${image})` }}
                                ></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <AnimatePresence>
                {lightboxImage && (
                    <motion.div
                        className="lightbox"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightboxImage(null)}
                    >
                        <motion.img
                            src={lightboxImage}
                            alt="Gallery Preview"
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            onClick={(e) => e.stopPropagation()}
                        />
                        <button className="lightbox-close" onClick={() => setLightboxImage(null)}>
                            ×
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Gallery;
