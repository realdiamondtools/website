import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { companyInfo } from '../data/content';

const Footer = () => {
    const navigate = useNavigate();

    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-about">
                    <div className="logo" style={{ marginBottom: '1rem' }}>
                        <img
                            src={companyInfo.logo}
                            alt={companyInfo.name}
                            style={{ height: '40px', width: 'auto', objectFit: 'contain' }}
                        />
                        <span>{companyInfo.name}</span>
                    </div>
                    <p>
                        {companyInfo.description}
                    </p>
                </div>
                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul className="footer-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/products">Products</Link></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Company</h4>
                    <ul className="footer-links">
                        <li><Link to="/partners">Partners</Link></li>
                        <li><Link to="/careers">Careers</Link></li>
                        <li><Link to="/faq">FAQ</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Connect</h4>
                    <ul className="footer-links">
                        <li><a href={companyInfo.socials.whatsapp}>WhatsApp</a></li>
                        <li><a href={`mailto:${companyInfo.contact.email}`}>Email</a></li>
                        <li><a href={`tel:${companyInfo.contact.phone}`}>Phone</a></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>{companyInfo.copyright}</p>
            </div>
        </footer>
    );
};

export default Footer;
