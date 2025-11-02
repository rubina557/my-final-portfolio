import React, { useState, useEffect } from "react";
import "./About.css";

// Import your profile picture
import profilePic from "../assets/images/my-pic.jpg";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSkillCategory, setActiveSkillCategory] = useState("frontend");

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const skillCategories = {
    frontend: {
      title: "Frontend Development",
      icon: "💻",
      skills: [
        { name: "React", level: 90, icon: "⚛️", color: "#61DAFB" },
        { name: "JavaScript", level: 85, icon: "🟨", color: "#F7DF1E" },
        { name: "HTML5", level: 95, icon: "🌐", color: "#E34F26" },
        { name: "CSS3", level: 88, icon: "🎨", color: "#1572B6" },
        { name: "TypeScript", level: 75, icon: "🔷", color: "#3178C6" },
      ],
    },
    backend: {
      title: "Backend & Database",
      icon: "🔧",
      skills: [
        { name: "Node.js", level: 80, icon: "🟢", color: "#339933" },
        { name: "Python", level: 85, icon: "🐍", color: "#3776AB" },
        { name: "MongoDB", level: 75, icon: "🍃", color: "#47A248" },
        { name: "MySQL", level: 70, icon: "🐬", color: "#4479A1" },
      ],
    },
    tools: {
      title: "Tools & Technologies",
      icon: "🛠️",
      skills: [
        { name: "Git", level: 88, icon: "📚", color: "#F05032" },
        { name: "Docker", level: 65, icon: "🐳", color: "#2496ED" },
        { name: "VS Code", level: 92, icon: "📝", color: "#007ACC" },
      ],
    },
    ai: {
      title: "AI & Data Science",
      icon: "🧠",
      skills: [
        { name: "Python", level: 85, icon: "🐍", color: "#3776AB" },
        { name: "TensorFlow", level: 70, icon: "📊", color: "#FF6F00" },
        { name: "Pandas", level: 80, icon: "🐼", color: "#150458" },
        { name: "NumPy", level: 75, icon: "🔢", color: "#4DABCF" },
        { name: "Scikit-learn", level: 72, icon: "🤖", color: "#F7931E" },
        { name: "Jupyter", level: 85, icon: "📓", color: "#F37626" },
      ],
    },
  };

  const education = [
    {
      degree: "Bachelor in Computer Science",
      institution: "Government College University Hyderabad",
      year: "2023-2027",
      description:
        "Pursuing a degree in Computer Science with a focus on website development, AI and data science.",
    },
    {
      degree: "Google AI Essentials",
      institution: "Google",
      year: "2025",
      description:
        "Mastered the fundamentals of AI and machine learning concepts",
    },
  ];

  // const stats = [
  //   { number: '50+', label: 'Projects Completed', icon: '🚀' },
  //   { number: '3+', label: 'Years Experience', icon: '💼' },
  //   { number: '100%', label: 'Client Satisfaction', icon: '⭐' },
  //   { number: '24/7', label: 'Learning Mode', icon: '🎯' }
  // ];

  return (
    <div className={`about-page ${isVisible ? "visible" : ""}`}>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-bubbles">
          <div className="about-bubble about-bubble-1"></div>
          <div className="about-bubble about-bubble-2"></div>
          <div className="about-bubble about-bubble-3"></div>
          <div className="about-bubble about-bubble-4"></div>
        </div>

        <div className="about-hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              About <span className="highlight">Me</span>
            </h1>
            <p className="hero-subtitle">
              Creating Intelligent Web Solutions with a Touch of Innovation
            </p>

            <div className="hero-ornament"></div>
          </div>

          <div className="hero-image-container">
            <div className="image-frame">
              <img
                src={profilePic}
                alt="Profile"
                className="hero-profile-image"
                onError={(e) => {
                  e.target.src = "/assets/images/my-pic.jpg";
                }}
              />
              <div className="image-glow-effect"></div>
              <div className="floating-elements">
                <div className="floating-element element-1">🚀</div>
                <div className="floating-element element-2">💻</div>
                <div className="floating-element element-3">🎨</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}

      {/* About Content Section */}
      <section className="about-content">
        <div className="container">
          <div className="about-grid">
            {/* Main About Text */}
            <div className="about-text-section">
              <div className="section-header">
                <h2>My Journey</h2>
                <div className="accent-line"></div>
              </div>

              <div className="about-text">
                <p>
                  Hi there! I'm <strong>Rubina Nazeer</strong>, a passionate web
                  developer, data science explorer, and AI enthusiast. With over
                  3 years of continuous learning and growth, I love turning
                  ideas into intelligent, visually captivating digital
                  experiences that merge creativity, code, and innovation.
                </p>

                <p>
                  When I'm not coding, you’ll find me diving into new AI tools,
                  exploring data-driven insights, or discovering the latest
                  trends in web development and machine learning.
                </p>
              </div>

              {/* Education Section */}
              <div className="education-section">
                <h3>Education & Certifications</h3>
                <div className="education-timeline">
                  {education.map((edu, index) => (
                    <div key={index} className="education-item">
                      <div className="edu-icon">🎓</div>
                      <div className="edu-content">
                        <h4>{edu.degree}</h4>
                        <p className="edu-institution">{edu.institution}</p>
                        <span className="edu-year">{edu.year}</span>
                        <p className="edu-description">{edu.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Skills Section */}
            <div className="skills-section">
              <div className="section-header">
                <h2>Skills & Technologies</h2>
                <div className="accent-line"></div>
              </div>

              {/* Skill Categories Navigation */}
              <div className="skill-categories">
                {Object.entries(skillCategories).map(([key, category]) => (
                  <button
                    key={key}
                    className={`skill-category-btn ${
                      activeSkillCategory === key ? "active" : ""
                    }`}
                    onClick={() => setActiveSkillCategory(key)}
                  >
                    <span className="category-icon">{category.icon}</span>
                    {category.title}
                  </button>
                ))}
              </div>

              {/* Skills Grid */}
              <div className="skills-grid">
                {skillCategories[activeSkillCategory].skills.map(
                  (skill, index) => (
                    <div
                      key={skill.name}
                      className="skill-card"
                      style={{
                        animationDelay: `${index * 0.1}s`,
                        "--skill-color": skill.color,
                      }}
                    >
                      <div className="skill-header">
                        <div
                          className="skill-icon"
                          style={{ backgroundColor: skill.color }}
                        >
                          {skill.icon}
                        </div>
                        <div className="skill-info">
                          <h4>{skill.name}</h4>
                          <span className="skill-percentage">
                            {skill.level}%
                          </span>
                        </div>
                      </div>
                      <div className="skill-progress">
                        <div
                          className="skill-progress-bar"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Let’s Turn Your Ideas into Reality</h2>
            <p>
              From concept to code, I’m here to craft something unique,
              impactful, and built to inspire. Let’s make it happen!
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="btn btn-primary">
                Get In Touch
              </a>
              <a href="/projects" className="btn btn-secondary">
                View My Work
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
