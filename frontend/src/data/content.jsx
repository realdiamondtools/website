import React from 'react';
import { FaMedal, FaShippingFast, FaTags, FaHeadset, FaHandshake, FaTools, FaAward, FaShieldAlt, FaTruck, FaChartLine, FaUsers, FaMoneyBillWave, FaGem, FaCoins, FaRocket } from 'react-icons/fa';

export const companyInfo = {
    name: "Real Diamond Tools",
    shortName: "RDT",
    logo: "/assets/realdiamondtools-logo.png",
    tagline: "Precision Tools for a Stronger Ceramic Industry",
    description: "Industrial supplier of premium ceramic diamond cutters & abrasives. Delivering excellence across Gujarat's manufacturing sector.",
    foundedYear: 2020,
    location: "Morbi, Gujarat",
    address: {
        line1: "Real Diamond Tools",
        line2: "Industrial Area, Morbi",
        line3: "Gujarat 363642, India"
    },
    contact: {
        phone: "+91 98873-87538",
        email: "realdiamondtools608@gmail.com",
        whatsapp: "+91 98873-87538"
    },
    socials: {
        whatsapp: "+91 98873-87538",
        email: "realdiamondtools608@gmail.com",
        phone: "+91 9887387538"
    },
    businessHours: {
        days: "Monday - Saturday",
        time: "9:00 AM - 6:00 PM IST"
    },
    copyright: "© 2025 Real Diamond Tools. All rights reserved. | Morbi, Gujarat, India"
};

export const navigation = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Partners', path: '/partners' },
    { name: 'Careers', path: '/careers' },
    { name: 'FAQ', path: '/faq' }
];

export const homePage = {
    hero: {
        badge: "Trusted Since 2020",
        title: "Precision Tools for a Stronger Ceramic Industry",
        subtitle: "Industrial supplier of premium ceramic diamond cutters & abrasives. Delivering excellence across Gujarat's manufacturing sector.",
        features: [
            { text: "High Durability" },
            { text: "Precision Cutting" },
            { text: "Reliable Supply" },
            { text: "Economical" }
        ]
    },
    features: [
        {
            icon: <FaMedal size={32} />,
            title: "Premium Quality",
            description: "We source only the highest grade diamond cutters and abrasives from trusted manufacturers, ensuring consistent performance and longevity."
        },
        {
            icon: <FaShippingFast size={32} />,
            title: "Fast Delivery",
            description: "Quick turnaround times and reliable supply chain management. We understand downtime costs, so we deliver on time, every time."
        },
        {
            icon: <FaTags size={32} />,
            title: "Competitive Pricing",
            description: "Best value for money without compromising on quality. Bulk ordering options and flexible payment terms available."
        },
        {
            icon: <FaHeadset size={32} />,
            title: "Expert Support",
            description: "Technical guidance and product recommendations from our experienced team. We help you choose the right tools for your specific needs."
        },
        {
            icon: <FaHandshake size={32} />,
            title: "Trusted Partnerships",
            description: "Building long-term relationships with our clients. Many customers who joined us in 2020 continue to trust us today in 2025."
        },
        {
            icon: <FaTools size={32} />,
            title: "Wide Range",
            description: "Comprehensive selection of diamond cutters and abrasives for all ceramic cutting applications. One-stop solution for all your tooling needs."
        }
    ],
    stats: [
        { number: "5+", label: "Years of Excellence" },
        { number: "200+", label: "Happy Clients" },
        { number: "50K+", label: "Tools Delivered" },
        { number: "99%", label: "Client Satisfaction" }
    ]
};

export const aboutPage = {
    hero: {
        badge: "Our Story",
        title: "About Real Diamond Tools",
        subtitle: "Building the future of ceramic manufacturing, one tool at a time."
    },
    journey: {
        title: "Our Journey",
        subtitle: "Founded in 2020 in Morbi, Gujarat, Real Diamond Tools was born from a vision to serve the thriving ceramic industry with world-class cutting solutions.",
        paragraphs: [
            "Our founder's dream was simple yet ambitious: to become the most trusted supplier of diamond cutting tools for Gujarat's booming ceramic manufacturing sector. Starting with a handful of clients and an unwavering commitment to quality, we've grown into a recognized name in the industry.",
            "What sets us apart is our relentless focus on building lasting partnerships. We don't just supply tools; we become an integral part of our clients' success stories. The fact that customers who joined us in our founding year, 2020, continue to work with us in 2025 speaks volumes about our commitment to quality and service.",
            "Today, we serve over 200 ceramic manufacturers across Gujarat, with plans to expand our reach across India. Our mission remains unchanged: to deliver premium quality tools with uncompromising reliability and exceptional customer service."
        ]
    },
    values: [
        {
            icon: <FaAward size={32} />,
            title: "Quality",
            description: "We never compromise on quality. Every tool we supply meets the highest standards of performance and durability."
        },
        {
            icon: <FaHandshake size={32} />,
            title: "Commitment",
            description: "Our word is our bond. We're committed to delivering on our promises and building long-term relationships."
        },
        {
            icon: <FaShieldAlt size={32} />,
            title: "Reliability",
            description: "Consistent supply, predictable quality, and dependable service. We're the partner you can count on."
        },
        {
            icon: <FaTruck size={32} />,
            title: "On-Time Delivery",
            description: "We understand that time is money. Our efficient logistics ensure your tools reach you exactly when you need them."
        }
    ],
    timeline: [
        {
            year: "2020",
            title: "Foundation",
            description: "Real Diamond Tools was founded in Morbi, Gujarat, with a vision to serve the ceramic industry with premium cutting tools."
        },
        {
            year: "2021",
            title: "First 50 Clients",
            description: "Achieved our first milestone of 50 satisfied clients across Morbi region, establishing our reputation for quality and reliability."
        },
        {
            year: "2022",
            title: "Gujarat Expansion",
            description: "Expanded our operations across Gujarat, serving major ceramic hubs and establishing a robust distribution network."
        },
        {
            year: "2023",
            title: "Product Line Expansion",
            description: "Introduced a wider range of specialized cutting tools and abrasives, catering to diverse customer requirements."
        },
        {
            year: "2024",
            title: "200+ Partners",
            description: "Crossed the milestone of 200 active clients, solidifying our position as a trusted partner in Gujarat's ceramic industry."
        },
        {
            year: "2025",
            title: "Pan-India Vision",
            description: "Preparing for nationwide expansion, bringing our quality and service to ceramic manufacturers across India."
        }
    ]
};

export const productsPage = {
    hero: {
        badge: "Our Products",
        title: "Premium Cutting Solutions",
        subtitle: "High-performance diamond tools engineered for excellence in ceramic manufacturing."
    },
    products: [
        {
            title: "Diamond Cutters",
            description: "Premium quality diamond cutting blades designed specifically for ceramic tile cutting operations. Our cutters deliver exceptional performance with superior cutting speed, precision, and longevity. Engineered to minimize waste and maximize productivity, these tools are the backbone of efficient ceramic manufacturing.",
            image: "/assets/diamond-cutters.png",
            features: [
                "Extended blade life reduces replacement costs",
                "High-speed cutting capabilities for increased throughput",
                "Precision edges for clean, chip-free cuts",
                "Minimal material waste during operation",
                "Consistent performance across extended use",
                "Compatible with standard cutting equipment"
            ],
            tags: ["Long Life", "High Speed", "Low Waste", "Precision", "Economical"]
        },
        {
            title: "Abrasives",
            description: "High-grade abrasive tools for polishing and finishing ceramic surfaces to perfection. Our abrasives deliver consistent results with superior surface finish quality, ensuring your products meet the highest standards. Designed for durability and cost-effectiveness, these tools are essential for achieving professional-grade finishes.",
            image: "/assets/abrasives.png",
            features: [
                "Superior surface finish quality",
                "Consistent performance throughout lifespan",
                "Cost-effective solution for high-volume operations",
                "Reduced processing time per piece",
                "Minimal dust generation during use",
                "Available in various grit sizes for different applications"
            ],
            tags: ["Smooth Finish", "Economical", "Reliable", "Durable", "Consistent"]
        }
    ],
    benefits: [
        {
            icon: <FaGem size={32} />,
            title: "Premium Materials",
            description: "Only the finest quality diamond and abrasive materials sourced from trusted manufacturers."
        },
        {
            icon: <FaChartLine size={32} />,
            title: "Enhanced Productivity",
            description: "Faster cutting speeds and longer tool life mean more output with less downtime."
        },
        {
            icon: <FaCoins size={32} />,
            title: "Cost Savings",
            description: "Lower cost per cut and reduced waste translate to significant savings over time."
        }
    ]
};



export const partnersPage = {
    hero: {
        badge: "Our Partners",
        title: "Trusted by Industry Leaders",
        subtitle: "We proudly supply to top ceramic manufacturers across Gujarat."
    },
    partnersList: [
        {
            name: 'Nexion Ceramics',
            description: 'A joint venture offering high-quality sintered stone and porcelain slabs.',
            website: '#',
            year: '2020'
        },
        {
            name: 'Ajita Ceramics',
            description: 'Premier manufacturer of digital wall tiles with innovative designs.',
            website: '#',
            year: '2021'
        },
        {
            name: 'Simpolo Ceramics',
            description: 'Leaders in technical innovation and new age tiling solutions.',
            website: '#',
            year: '2022'
        },
        {
            name: 'Varmora Granito',
            description: 'Setting global standards in ceramic and porcelain tiles.',
            website: '#',
            year: '2023'
        },
        {
            name: 'Sunheart Tiles',
            description: 'Known for their high-quality GVT and PGVT collections.',
            website: '#',
            year: '2024'
        }
    ]
};

export const careersPage = {
    hero: {
        badge: "Careers",
        title: "Join the RDT Family",
        subtitle: "Build your career with Gujarat's fastest-growing industrial tools supplier."
    },
    jobs: [
        {
            title: 'Sales Executive',
            location: 'Morbi, Gujarat',
            type: 'Full-time',
            experience: '2-4 years',
            description: 'We are looking for an experienced Sales Executive to expand our client base across Gujarat. The ideal candidate should have strong communication skills and experience in B2B sales, preferably in the industrial or manufacturing sector.'
        },
        {
            title: 'Supply Chain Manager',
            location: 'Morbi, Gujarat',
            type: 'Full-time',
            experience: '3-5 years',
            description: 'Manage end-to-end supply chain operations including inventory management, logistics coordination, and vendor relationships. Experience in manufacturing or industrial supply chain is essential.'
        },
        {
            title: 'Technical Sales Support',
            location: 'Morbi, Gujarat',
            type: 'Full-time',
            experience: '1-3 years',
            description: 'Provide technical support to our sales team and customers. Help clients select the right tools for their needs, troubleshoot issues, and deliver product training. Technical background in ceramic manufacturing preferred.'
        },
        {
            title: 'Warehouse Supervisor',
            location: 'Morbi, Gujarat',
            type: 'Full-time',
            experience: '2-4 years',
            description: 'Oversee warehouse operations including receiving, storage, and dispatch of products. Ensure inventory accuracy, maintain safety standards, and manage warehouse staff effectively.'
        }
    ],
    benefits: [
        {
            icon: <FaRocket size={32} />,
            title: "Growth Opportunities",
            description: "We're expanding rapidly. Grow your career as we grow our business."
        },
        {
            icon: <FaUsers size={32} />,
            title: "Great Culture",
            description: "Join a supportive, collaborative team that values your contributions."
        },
        {
            icon: <FaMoneyBillWave size={32} />,
            title: "Competitive Compensation",
            description: "We offer competitive salaries and benefits that reward your talent."
        }
    ]
};

export const faqPage = {
    hero: {
        badge: "FAQ",
        title: "Frequently Asked Questions",
        subtitle: "Find answers to common questions about our products and services."
    },
    faqs: [
        {
            question: 'Do you supply outside Gujarat?',
            answer: 'Currently, we primarily serve ceramic manufacturers across Gujarat. However, we are actively planning to expand our operations pan-India in 2025. If you are interested in our products from outside Gujarat, please reach out to us, and we will do our best to accommodate your requirements.'
        },
        {
            question: 'Can I request bulk pricing?',
            answer: 'Yes, absolutely! We offer competitive bulk pricing for large orders. Our team can provide customized quotes based on your specific requirements and order volumes. Please contact us with your requirements, and we will provide a detailed quotation within 24 hours.'
        },
        {
            question: 'Do you have sample blades available?',
            answer: 'Yes, we can provide sample products for evaluation. This allows you to test the quality and performance of our tools before committing to a full order. Please contact our sales team to request samples, and we will arrange delivery to your facility.'
        },
        {
            question: 'What is the typical delivery time?',
            answer: 'For standard orders within Gujarat, our typical delivery time is 2-3 business days. For bulk orders or customized requirements, delivery may take 5-7 business days. We maintain a robust inventory to ensure quick turnaround times for most orders.'
        },
        {
            question: 'What payment terms do you offer?',
            answer: 'We offer flexible payment terms based on order size and customer relationship. For new customers, we typically work with advance payment or payment on delivery. For established partners, we offer credit terms. Please discuss your specific requirements with our sales team.'
        },
        {
            question: 'Do you provide technical support?',
            answer: 'Yes, our experienced team provides comprehensive technical support to help you select the right tools for your specific applications. We can also provide guidance on optimal usage, maintenance, and troubleshooting. Technical support is available via phone, email, or on-site visits when needed.'
        },
        {
            question: 'What if I receive a defective product?',
            answer: 'Quality is our top priority, but in the rare event you receive a defective product, we have a hassle-free replacement policy. Simply contact us within 48 hours of delivery with details and photos of the defect, and we will arrange for immediate replacement at no additional cost.'
        },
        {
            question: 'Can I get a product demonstration?',
            answer: 'Yes, we offer product demonstrations at your facility. Our technical team can visit your site to demonstrate our products and show you how to achieve optimal results. Please schedule a demonstration appointment through our sales team.'
        }
    ]
};

export const contactPage = {
    hero: {
        badge: "Contact Us",
        title: "Get in Touch",
        subtitle: "Ready to experience premium quality? Let's start a conversation."
    },
    mapUrl: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3679.940562590204!2d70.85575!3d22.839805599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjLCsDUwJzIzLjMiTiA3MMKwNTEnMjAuNyJF!5e0!3m2!1sen!2sca!4v1769850186981!5m2!1sen!2sca"
};
