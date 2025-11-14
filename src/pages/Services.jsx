import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./Services.css";

const Services = () => {
  const services = [
    {
      icon: "💻",
      title: "Frontend Development",
      description:
        "Building modern, responsive websites using cutting-edge technologies like React.js. I create fast, accessible, and SEO-friendly web applications.",
      features: [
        "Responsive Design",
        "Performance Optimization",
        "Cross-browser Compatibility",
        "Modern JavaScript (ES6+)",
        "Component-based Architecture",
      ],
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description:
        "Creating beautiful, intuitive user interfaces that provide exceptional user experiences. From wireframes to pixel-perfect designs.",
      features: [
        "User-centered Design",

        "Visual Design Systems",
        "Interaction Design",
        "Design Consistency",
        "User Testing",
      ],
    },
    {
      icon: "📱",
      title: "Responsive Web Design",
      description:
        "Crafting websites that provide optimal viewing experience across all devices - from desktop computers to mobile phones.",
      features: [
        "Mobile-first Approach",
        "Flexible Grid Systems",
        "Touch-friendly Interfaces",
        "Fast Loading Speed",
        "Cross-device Testing",
      ],
    },
    {
      icon: "⚡",
      title: "Performance Optimization",
      description:
        "Making websites lightning fast and efficient for better user experience, higher conversions, and improved SEO rankings.",
      features: [
        "Code Splitting",
        "Image Optimization",
        "Caching Strategies",
        "Bundle Optimization",
        "Core Web Vitals",
      ],
    },
    {
      icon: "🔧",
      title: "Website Maintenance",
      description:
        "Keeping your website up-to-date, secure, and running smoothly with regular maintenance and timely updates.",
      features: [
        "Content Management",
        "Bug Fixes & Support",
        "Backup Solutions",
        "Performance Monitoring",
        "Technical Support",
      ],
    },
    {
      icon: "🚀",
      title: "Modern Web Solutions",
      description:
        "Implementing the latest web technologies and best practices to create future-proof digital solutions.",
      features: [
        "Progressive Web Apps",
        "API Integration",
        "Single Page Applications",
        "Version Control (Git)",
        "Modern Build Tools",
      ],
    },
  ];

  const processSteps = [
    {
      number: "01",
      title: "Discovery & Planning",
      description:
        "By understanding your goals, target audience, and project requirements. This phase includes research, planning, and creating a detailed project roadmap.",
    },
    {
      number: "02",
      title: "Design & Prototyping",
      description:
        "I create wireframes and design mockups to visualize the final product. We iterate on the design until it perfectly matches your vision and user needs.",
    },
    {
      number: "03",
      title: "Development & Implementation",
      description:
        "Using modern technologies and best practices, I bring the designs to life with clean, efficient code and thorough testing at every stage.",
    },
    {
      number: "04",
      title: "Launch & Optimization",
      description:
        "After rigorous testing, I deploy your website and monitor its performance. I provide ongoing support and optimization to ensure long-term success.",
    },
  ];

  const stats = [
    // { number: '24/7', label: 'Support Available' },
    { number: "100%", label: "Client Satisfaction" },
    { number: "Fast", label: "Delivery Time" },
    { number: "Modern", label: "Technologies" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0, rotateX: 90 },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <motion.div
      className="services-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Animated Background */}
      <div className="services-background">
        <div className="services-code-grid"></div>
        <div className="services-floating-element services-float-1"></div>
        <div className="services-floating-element services-float-2"></div>
        <div className="services-floating-element services-float-3"></div>
        <div className="services-floating-element services-float-4"></div>
      </div>

      {/* Hero Section */}
      <section className="services-hero">
        <div className="services-hero-content">
          <motion.h1
            className="services-hero-title"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2, type: "spring" }}
          >
            Professional Web Services
          </motion.h1>
          <motion.p
            className="services-hero-subtitle"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Transforming ideas into exceptional digital experiences. I create
            modern, responsive websites that drive results and exceed
            expectations.
          </motion.p>

          <motion.div
            className="services-hero-stats"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {stats.map((stat, index) => (
              <div key={index} className="services-stat">
                <span className="services-stat-number">{stat.number}</span>
                <span className="services-stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <div className="services-container">
        <motion.h2
          className="services-section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My Services
        </motion.h2>
        <motion.p
          className="services-section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Comprehensive web development services tailored to bring your digital
          vision to life
        </motion.p>

        <motion.div
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="service-item"
              variants={itemVariants}
              whileHover={{
                y: -20,
                transition: { type: "spring", stiffness: 300 },
              }}
            >
              <div className="service-icon-wrapper">
                <div className="service-icon-bg"></div>
                <div className="service-icon">{service.icon}</div>
              </div>

              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>

              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="service-feature">
                    {feature}
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="service-cta">
                Get Started →
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Process Section */}
      <section className="services-process">
        <div className="services-container">
          <motion.h2
            className="process-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Development Process
          </motion.h2>
          <motion.p
            className="process-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            A structured approach to ensure quality and success in every project
          </motion.p>

          <motion.div
            className="process-steps"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                className="process-step"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                <div className="process-number">{step.number}</div>
                <h3 className="process-step-title">{step.title}</h3>
                <p className="process-step-description">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta">
        {/* Floating bubbles */}
        <div className="services-cta-floating">
          <div className="services-cta-bubble services-cta-bubble-1"></div>
          <div className="services-cta-bubble services-cta-bubble-2"></div>
          <div className="services-cta-bubble services-cta-bubble-3"></div>
        </div>

        <div className="services-cta-content">
          <motion.h2
            className="services-cta-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Ready to Start Your Project?
          </motion.h2>

          <motion.p
            className="services-cta-text"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Let's collaborate to create something extraordinary. Contact me
            today to discuss your project and bring your ideas to life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            <Link to="/contact" className="services-cta-button">
              Start Your Project Today 🚀
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Services;
