import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import profilePic from "../assets/images/my-pic.jpg";
import resumePDF from "../assets/Rubina-Nazeer.pdf";
import recipeFinderImage from "../assets/images/recipe-finder.png";
import movieDiscoveryImage from "../assets/images/movie.png";
import restaurantWebsiteImage from "../assets/images/delish.png";
import "./Home.css";

const Home = () => {
  const [currentRole, setCurrentRole] = useState("Web Developer");

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => {
        if (prev === "Web Developer") return "Aspiring Data Scientist";
        if (prev === "Aspiring Data Scientist")
          return "Computer Science Student";
        return "Web Developer";
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const portfolioItems = [
    {
      name: "Recipe Finder App",
      summary:
        "Discover recipes based on ingredients with modern search and filtering capabilities. Built with React and integrated with a recipe API.",
      technologies: ["React", "JavaScript", "API", "Tailwind CSS"],
      preview: recipeFinderImage,
      liveUrl: "https://recipe-finder-app-rust.vercel.app/",
      sourceUrl: "https://github.com/rubina557/recipe-finder-app",
    },
    {
      name: "Movie Discovery Platform",
      summary:
        "Browse trending movies with detailed information and search functionality. Features responsive design and real-time data.",
      technologies: ["React", "JavaScript", "Movie API", "Responsive"],
      preview: movieDiscoveryImage,
      liveUrl: "https://cinescope-movie-site.vercel.app/",
      sourceUrl: "https://github.com/rubina557/cinescope_movie_site",
    },
    {
      name: "Restaurant Website",
      summary:
        "Modern restaurant website with menu display and online reservation system. Focus on user experience and mobile optimization.",
      technologies: ["React", "JavaScript", "UI/UX", "Tailwind CSS"],
      preview: restaurantWebsiteImage,
      liveUrl: "https://restaurant-delish.vercel.app/",
      sourceUrl: "https://github.com/Owais-dev55/Restaurant-Clone",
    },
  ];

  const techStack = [
    {
      name: "HTML5",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    {
      name: "CSS3",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },
    {
      name: "JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
      name: "React",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "Node.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "Python",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      name: "MongoDB",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    },
    {
      name: "Git",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
    {
      name: "GitHub",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    },
    {
      name: "VS Code",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
    },
    {
      name: "Figma",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    },
    { name: "Tailwind CSS", icon: "https://skillicons.dev/icons?i=tailwind" },
  ];

  const containerAnimation = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1,
      },
    },
  };

  const slideInAnimation = {
    hidden: {
      x: -100,
      opacity: 0,
      rotateY: 90,
    },
    visible: {
      x: 0,
      opacity: 1,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 12,
      },
    },
  };

  return (
    <motion.div
      className="home-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Hero Background */}
      <div className="hero-background">
        <div className="hero-gradient-overlay"></div>
        <div className="hero-animated-grid"></div>
        <div className="hero-pulse-circle"></div>
      </div>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content-wrapper">
          <div className="hero-main-content">
            <div className="hero-text-content">
              {/* Animated Role Badge */}
              <motion.div
                className="hero-badge"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span>{currentRole}</span>
              </motion.div>

              <h1 className="hero-title">Rubina Nazeer</h1>

              <p className="hero-subtitle">
                I'm a passionate <span className="hero-highlight">developer</span>{" "}
                crafting intelligent, beautiful, and user-centric digital experiences. 
                With a focus on <span className="hero-highlight">clean code</span> and{" "}
                <span className="hero-highlight">intuitive design</span>, I transform complex ideas into reality.
              </p>

              {/* Three Buttons in One Line */}
              <div className="hero-actions">
                <Link to="/contact" className="hero-primary-btn">
                  Get In Touch
                  <span className="btn-arrow">→</span>
                </Link>
                <Link to="/projects" className="hero-secondary-btn">
                  View Projects
                  <span className="btn-arrow">→</span>
                </Link>
                <a
                  href={resumePDF}
                  className="hero-resume-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View My Resume
                  <span className="btn-arrow">→</span>
                </a>
              </div>
            </div>

            <div className="hero-image-container">
              <div className="hero-image-frame">
                <div className="hero-image-glow"></div>
                <img
                  src={profilePic}
                  alt="Rubina Nazeer"
                  className="hero-profile-image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technologies Section */}
      <section className="tech-showcase" id="technologies">
        <div className="showcase-container">
          <motion.div
            className="showcase-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="showcase-title">Tech Stack</h2>
            <p className="showcase-subtitle">
              Technologies I work with to bring ideas to life
            </p>
          </motion.div>

          <motion.div
            className="tech-scroll-container"
            variants={containerAnimation}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="tech-scroll-track">
              {[...techStack, ...techStack].map((tech, index) => (
                <motion.div
                  key={`${tech.name}-${index}`}
                  className="tech-scroll-item"
                  variants={slideInAnimation}
                  whileHover={{
                    scale: 1.2,
                    y: -15,
                    rotateZ: 5,
                    transition: { type: "spring", stiffness: 400 },
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  <div className="tech-scroll-icon">
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      className="tech-scroll-img"
                    />
                  </div>
                  <span className="tech-scroll-name">{tech.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Display Section */}
      <section className="portfolio-display" id="portfolio">
        <div className="display-wrapper">
          <motion.div
            className="display-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="display-heading">My Creative Work</h2>
            <p className="display-text">
              Explore some of my recent projects that demonstrate my expertise
              in web development and design
            </p>
          </motion.div>

          <motion.div
            className="portfolio-grid"
            variants={containerAnimation}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {portfolioItems.map((item, index) => (
              <motion.div
                key={item.name}
                className="portfolio-item"
                variants={slideInAnimation}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="item-visual">
                  <img
                    src={item.preview}
                    alt={item.name}
                    className="item-image"
                  />
                  <div className="item-hover">
                    <div className="item-actions">
                      <a
                        href={item.liveUrl}
                        className="action-btn primary-action"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                      </a>
                      <a
                        href={item.sourceUrl}
                        className="action-btn secondary-action"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Source Code
                      </a>
                    </div>
                  </div>
                </div>

                <div className="item-details">
                  <h3 className="item-title">{item.name}</h3>
                  <p className="item-summary">{item.summary}</p>

                  <div className="item-tech">
                    {item.technologies.map((tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="portfolio-cta"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link to="/projects" className="cta-main-btn">
              Discover More Work
              <span className="btn-arrow">→</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA Section */}

      <section className="contact-cta-section" id="contact-cta">
        <div className="cta-container">
          <motion.div
            className="cta-content-wrapper"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="cta-card"
              // whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="cta-icon-circle">
                <div className="cta-pulse-effect"></div>
                <span className="cta-icon">💬</span>
              </div>

              <h3 className="cta-title">Let's Work Together</h3>
              <p className="cta-text">
                Have a project in mind? Let's discuss how we can bring your
                ideas to life.
              </p>

              <Link to="contact" className="cta-action-btn">
                Start a Project
                <span className="cta-btn-arrow">→</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
