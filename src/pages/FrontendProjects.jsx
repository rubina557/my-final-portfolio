import React from 'react';
import { motion } from 'framer-motion';

// Import your project images
import recipeFinderImg from '../assets/images/recipe-finder.png';
import delishImg from '../assets/images/delish.png';
import movieImg from '../assets/images/movie.png';
import habitflowImg from '../assets/images/habitflow.png';

const FrontendProjects = () => {
  const frontendProjects = [
    {
      title: 'Recipe Finder App',
      description: 'A modern recipe search application that helps users discover new recipes based on ingredients, dietary preferences, and cuisine types. Features include recipe saving, meal planning, and shopping list generation.',
      technologies: ['React', 'JavaScript', 'Tailwind CSS', 'API Integration', 'Context API'],
      image: recipeFinderImg,
      icon: '🍳',
      liveLink: 'https://recipe-finder-app-rust.vercel.app/',
      githubLink: 'https://github.com/rubina557/recipe-finder-app',
      status: 'Live'
    },
    {
      title: 'CineScope Movie Site',
      description: 'A comprehensive movie database and discovery platform featuring trending movies, search functionality, movie details, and user reviews. Includes responsive design and smooth animations.',
      technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Movie API', 'Responsive Design'],
      image: movieImg,
      icon: '🎬',
      liveLink: 'https://cinescope-movie-site.vercel.app/',
      githubLink: 'https://github.com/rubina557/cinescope_movie_site',
      status: 'Live'
    },
    {
      title: 'Delish Restaurant',
      description: 'A modern restaurant website with menu display, online ordering system, table reservation, and customer reviews. Features a clean, elegant design optimized for food businesses.',
      technologies: ['React', 'JavaScript', 'Tailwind CSS', 'UI/UX Design', 'Responsive'],
      image: delishImg,
      icon: '🍽️',
      liveLink: 'https://restaurant-delish.vercel.app/',
      githubLink: 'https://github.com/Owais-dev55/Restaurant-Clone',
      status: 'Live'
    },
    {
      title: 'HabitFlow Tracker',
      description: 'A habit tracking application that helps users build and maintain positive habits. Features include streak tracking, progress visualization, reminders, and achievement badges.',
      technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Local Storage', 'Progress Tracking'],
      image: habitflowImg,
      icon: '📊',
      liveLink: 'https://habitflow-henna.vercel.app/',
      githubLink: 'https://github.com/rubina557/habitflow',
      status: 'Live'
    },
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with user authentication, product catalog, shopping cart, and payment integration. Modern UI with excellent user experience.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Express'],
      icon: '🛒',
      liveLink: '#',
      githubLink: '#',
      status: 'Coming Soon'
    },
    {
      title: 'Task Management App',
      description: 'A drag and drop task management application with real-time updates and team collaboration features. Perfect for personal and team productivity.',
      technologies: ['React', 'Redux', 'Firebase', 'Material-UI'],
      icon: '✅',
      liveLink: '#',
      githubLink: '#',
      status: 'Coming Soon'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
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
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {frontendProjects.length > 0 ? (
        <div className="projects-grid">
          {frontendProjects.map((project, index) => (
            <motion.div
              key={project.title}
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -5 }}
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
                    fontSize: '3rem'
                  }}>
                    {project.icon}
                  </div>
                )}
                <div className="project-status">
                  {project.status}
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
                  {project.status === 'Coming Soon' ? (
                       <span className="project-link disabled" style={{ 
                         opacity: 0.7, 
                         cursor: 'not-allowed', 
                         background: '#e0e0e0',
                         color: '#666',
                         border: '2px solid #ccc'
                       }}>
                         Coming Soon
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
                  
                  {project.status === 'Coming Soon' ? (
                      <span className="project-link secondary disabled" style={{ 
                        opacity: 0.6, 
                        cursor: 'not-allowed', 
                        borderColor: '#ccc', 
                        color: '#888' 
                      }}>
                        GitHub
                      </span>
                  ) : (
                      <a 
                        href={project.githubLink} 
                        className="project-link secondary"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub
                      </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="projects-empty">
          <div className="projects-empty-icon">🚧</div>
          <div className="projects-empty-text">Frontend Projects Coming Soon</div>
          <div className="projects-empty-subtext">Working on some amazing projects!</div>
        </div>
      )}
    </motion.div>
  );
};

export default FrontendProjects;