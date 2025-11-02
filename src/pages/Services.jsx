import React from 'react';
import { motion } from 'framer-motion';
import './Services.css';

const servicesData = [
  {
    icon: '💻',
    title: 'Frontend Development',
    description: 'Building responsive, high-performance, and visually stunning web applications using modern technologies like React.',
  },
  {
    icon: '🤖',
    title: 'AI Model Integration',
    description: 'Integrating powerful machine learning models into web applications to provide intelligent features and automation.',
  },
  {
    icon: '📊',
    title: 'Data Visualization',
    description: 'Transforming complex datasets into insightful and interactive visualizations to help drive business decisions.',
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    description: 'Designing intuitive and user-centric interfaces that offer a seamless and enjoyable user experience.',
  },
];

const Services = () => {
  return (
    <motion.div
      className="services-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="services-header">
        <h1 className="gradient-text">What I Offer</h1>
        <p>I provide a range of services to bring your digital projects to life.</p>
      </div>
      <div className="services-grid">
        {servicesData.map((service, index) => (
          <motion.div
            key={index}
            className="service-card"
            whileHover={{ y: -10, boxShadow: '0 15px 30px rgba(0,0,0,0.1)' }}
          >
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Services;