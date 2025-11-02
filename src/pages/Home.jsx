import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const technologies = [
    { name: 'React', icon: '⚛️' },
    { name: 'JavaScript', icon: '🟨' },
    { name: 'TypeScript', icon: '🔷' },
    { name: 'HTML5', icon: '🌐' },
    { name: 'CSS3', icon: '🎨' },
    { name: 'Node.js', icon: '📦' },
    { name: 'Python', icon: '🐍' },
    { name: 'Git', icon: '📚' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Firebase', icon: '🔥' },
    { name: 'AWS', icon: '☁️' },
    { name: 'Docker', icon: '🐳' }
  ];

  const featuredProjects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React, Node.js, and MongoDB',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      icon: '🛒'
    },
    {
      title: 'AI Chat Application',
      description: 'Real-time chat application with AI-powered responses and analytics',
      tags: ['React', 'Socket.io', 'OpenAI', 'Express'],
      icon: '🤖'
    },
    {
      title: 'Portfolio Website',
      description: 'Modern responsive portfolio with animations and dark mode',
      tags: ['React', 'Framer Motion', 'CSS3', 'Responsive'],
      icon: '💼'
    }
  ];

  const services = [
    {
      title: 'Frontend Development',
      description: 'Creating responsive and interactive user interfaces with modern frameworks',
      icon: '💻'
    },
    {
      title: 'UI/UX Design',
      description: 'Designing intuitive and beautiful user experiences that engage and convert',
      icon: '🎨'
    },
    {
      title: 'AI Integration',
      description: 'Implementing AI and machine learning features into web applications',
      icon: '🤖'
    }
  ];

  // Create particles for background
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 6,
    duration: 4 + Math.random() * 4
  }));

  // Container variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <motion.div
      className="home-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Animated Background Elements */}
      <div className="background-elements">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
        <div className="floating-shape shape-5"></div>
        <div className="floating-shape shape-6"></div>
      </div>

      {/* Floating Tech Icons */}
      <div className="tech-icons">
        <div className="tech-icon icon-1">⚛️</div>
        <div className="tech-icon icon-2">🎨</div>
        <div className="tech-icon icon-3">🚀</div>
        <div className="tech-icon icon-4">💻</div>
        <div className="tech-icon icon-5">🤖</div>
        <div className="tech-icon icon-6">🔧</div>
      </div>

      {/* Particle Effects */}
      <div className="particles-container">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: particle.left,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <motion.section 
        className="hero-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        {/* Bubbles for Hero Section */}
        <div className="bubble-container">
          <div className="bubble bubble-1"></div>
          <div className="bubble bubble-2"></div>
          <div className="bubble bubble-3"></div>
          <div className="bubble bubble-4"></div>
          <div className="bubble bubble-5"></div>
          <div className="bubble bubble-6"></div>
        </div>

        <motion.h1 
          className="hero-title gradient-text"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            type: "spring", 
            stiffness: 100, 
            damping: 10,
            delay: 0.5
          }}
        >
          Your Name
        </motion.h1>

        <motion.h2 
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          Frontend Developer & AI Enthusiast
        </motion.h2>

        <motion.p 
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          I create beautiful and functional websites while exploring the fascinating world of artificial intelligence and machine learning.
        </motion.p>

        <Link to="/projects">
          <motion.button 
            className="cta-button pulse"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            Explore My Work
          </motion.button>
        </Link>

        {/* Scroll Indicator */}
        <motion.div 
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <div className="scroll-arrow"></div>
          <div className="scroll-text">Scroll Down</div>
        </motion.div>
      </motion.section>

      {/* About Preview Section */}
      <section className="section about-preview">
        <div className="bubble-container">
          <div className="bubble bubble-1"></div>
          <div className="bubble bubble-2"></div>
          <div className="bubble bubble-3"></div>
        </div>
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            About Me
          </motion.h2>
          <div className="about-content">
            <motion.div 
              className="about-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3>Turning Ideas into Digital Reality</h3>
              <p>
                I'm a passionate frontend developer with expertise in creating modern, 
                responsive web applications. With a strong foundation in React and 
                JavaScript, I bring ideas to life through clean code and intuitive design.
              </p>
              <p>
                My journey in AI and machine learning allows me to integrate smart 
                features into web applications, creating more intelligent and 
                personalized user experiences.
              </p>
              <motion.div 
                className="about-stats"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <motion.div className="stat" variants={itemVariants}>
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Projects Completed</span>
                </motion.div>
                <motion.div className="stat" variants={itemVariants}>
                  <span className="stat-number">3+</span>
                  <span className="stat-label">Years Experience</span>
                </motion.div>
                <motion.div className="stat" variants={itemVariants}>
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Client Satisfaction</span>
                </motion.div>
              </motion.div>
            </motion.div>
            <motion.div 
              className="about-image"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div style={{ 
                width: '100%', 
                height: '400px', 
                background: 'linear-gradient(135deg, #316788, #4a7fa0)', 
                borderRadius: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.5rem',
                position: 'relative',
                overflow: 'hidden'
              }}>
                Your Photo/Illustration
                <div className="bubble-container">
                  <div className="bubble bubble-4"></div>
                  <div className="bubble bubble-5"></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="section technologies">
        <div className="bubble-container">
          <div className="bubble bubble-1"></div>
          <div className="bubble bubble-2"></div>
          <div className="bubble bubble-3"></div>
          <div className="bubble bubble-4"></div>
        </div>
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Technologies & Skills
          </motion.h2>
          <motion.div 
            className="tech-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                className="tech-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
              >
                <span className="tech-icon">{tech.icon}</span>
                <span className="tech-name">{tech.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="section featured-projects">
        <div className="bubble-container">
          <div className="bubble bubble-1"></div>
          <div className="bubble bubble-2"></div>
        </div>
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Featured Projects
          </motion.h2>
          <motion.div 
            className="projects-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                className="project-card"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                <div className="project-image">
                  {project.icon}
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map(tag => (
                      <span key={tag} className="project-tag">{tag}</span>
                    ))}
                  </div>
                  <Link to="/projects" className="project-link">
                    View Project →
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services">
        <div className="bubble-container">
          <div className="bubble bubble-1"></div>
          <div className="bubble bubble-2"></div>
          <div className="bubble bubble-3"></div>
          <div className="bubble bubble-4"></div>
        </div>
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            What I Do
          </motion.h2>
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
                className="service-card"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                <span className="service-icon">{service.icon}</span>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="bubble-container">
          <div className="bubble bubble-1"></div>
          <div className="bubble bubble-2"></div>
          <div className="bubble bubble-3"></div>
        </div>
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Start Your Project?</h2>
            <p>
              Let's work together to bring your ideas to life. I'm always excited 
              to take on new challenges and create something amazing.
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="cta-button pulse">
                Get In Touch
              </Link>
              <Link to="/projects" className="cta-button" style={{ 
                background: 'transparent', 
                color: '#316788', 
                border: '2px solid #316788' 
              }}>
                View All Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;