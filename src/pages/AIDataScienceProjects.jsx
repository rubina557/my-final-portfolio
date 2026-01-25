import React from 'react';
import { motion } from 'framer-motion';

// Import project images
import studentDBImg from '../assets/images/project-home.png';


const AIDataScienceProjects = () => {
  const aiProjects = [
    {
      title: 'Student Database Management System',
      description: 'A comprehensive desktop application for managing student records, grades, and academic information with intuitive Tkinter GUI and SQLite database.',
      technologies: ['Python', 'Tkinter', 'SQLite', 'Pandas', 'Data Management'],
      image: studentDBImg,
      icon: '🎓',
      liveLink: '#',
      githubLink: 'https://github.com/rubina557/Student-Database-Management-System',
      status: 'completed'
    },
    {
      title: 'AI Chat Application',
      description: 'Intelligent chatbot using natural language processing to understand and respond to user queries with modern web interface integration.',
      technologies: ['Python', 'TensorFlow', 'NLTK', 'Flask', 'React'],
      icon: '🤖',
      liveLink: '#',
      githubLink: '#',
      status: 'planning'
    },
    {
      title: 'Image Classification System',
      description: 'Deep learning model for accurate image classification across multiple categories with web-based demo interface.',
      technologies: ['Python', 'PyTorch', 'OpenCV', 'CNN', 'FastAPI'],
      icon: '🖼️',
      liveLink: '#',
      githubLink: '#',
      status: 'planning'
    },
    {
      title: 'Sales Forecasting Dashboard',
      description: 'Time series forecasting model predicting future sales with interactive visualizations and analytics dashboard.',
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'Plotly', 'ARIMA'],
      icon: '📈',
      liveLink: '#',
      githubLink: '#',
      status: 'planning'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.95 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const getStatusClass = (status) => {
    const statusMap = {
      'completed': 'completed',
      'in-progress': 'in-progress', 
      'planning': 'planning'
    };
    return statusMap[status] || '';
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {aiProjects.length > 0 ? (
        <div className="ai-projects-grid">
          {aiProjects.map((project, index) => (
            <motion.div
              key={project.title}
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <div className="project-image">
                {project.image ? (
                  <>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      loading="lazy"
                    />
                    <div className="project-image-overlay">
                      {project.icon}
                    </div>
                  </>
                ) : (
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    height: '100%',
                    background: 'linear-gradient(135deg, #316788, #4a7fa0)',
                    color: 'white',
                    fontSize: '2.5rem',
                    borderRadius: '15px'
                  }}>
                    {project.icon}
                  </div>
                )}
                <div className={`project-status ${getStatusClass(project.status)}`}>
                  {project.status.charAt(0).toUpperCase() + project.status.slice(1).replace('-', ' ')}
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="project-technology">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.status === 'planning' || project.status === 'Coming Soon' || (project.liveLink === '#' && project.status !== 'completed') ? (
                    <span 
                      className="project-link disabled" 
                      style={{ 
                        opacity: 0.7, 
                        cursor: 'not-allowed',
                        background: '#e0e0e0',
                        color: '#666',
                        border: '2px solid #ccc'
                      }}
                    >
                      {project.status === 'planning' ? 'Planning Phase' : 'Coming Soon'}
                    </span>
                  ) : project.status === 'completed' && project.liveLink === '#' ? (
                    <span 
                      className="project-link"
                      style={{ 
                        cursor: 'default',
                        background: 'linear-gradient(135deg, #316788, #4a7fa0)',
                        color: 'white',
                        border: 'none',
                        boxShadow: '0 4px 15px rgba(49, 103, 136, 0.2)'
                      }}
                    >
                      Desktop App
                    </span>
                  ) : (
                    <a 
                      href={project.liveLink} 
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                    </a>
                  )}
                  
                  {project.status === 'planning' || project.status === 'Coming Soon' || project.githubLink === '#' ? (
                    <span 
                      className="project-link secondary disabled"
                      style={{ 
                        opacity: 0.6, 
                        cursor: 'not-allowed', 
                        borderColor: '#ccc', 
                        color: '#888' 
                      }}
                    >
                      <span>GitHub</span>
                    </span>
                  ) : (
                    <a 
                      href={project.githubLink} 
                      className="project-link secondary"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="projects-empty">
          <div className="projects-empty-icon">🔬</div>
          <div className="projects-empty-text">AI & Data Science Projects Coming Soon</div>
          <div className="projects-empty-subtext">Working on some intelligent solutions!</div>
        </div>
      )}
    </motion.div>
  );
};

export default AIDataScienceProjects;