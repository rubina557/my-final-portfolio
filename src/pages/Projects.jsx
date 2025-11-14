import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import './Projects.css';

const Projects = () => {
  return (
    <div className="projects-container">
      {/* Animated Background */}
      <div className="projects-background">
        <div className="projects-floating-element projects-float-1"></div>
        <div className="projects-floating-element projects-float-2"></div>
        <div className="projects-floating-element projects-float-3"></div>
      </div>

      {/* Header Section */}
      <div className="projects-header">
        <h1 className="gradient-text">My Projects</h1>
        <p className="projects-subtitle">
          Explore my work in frontend development and AI/data science. 
          Each project represents a unique challenge and learning opportunity.
        </p>
      </div>

      {/* Navigation Tabs */}
      <nav className="projects-nav">
        <NavLink 
          to="frontend" 
          className={({ isActive }) => isActive ? "active" : ""}
        >
          💻 Frontend Projects
        </NavLink>
        <NavLink 
          to="ai-datascience" 
          className={({ isActive }) => isActive ? "active" : ""}
        >
          🤖 AI & Data Science
        </NavLink>
      </nav>

      {/* Projects Grid Container */}
      <div className="projects-content">
        <Outlet />
      </div>
    </div>
  );
};

export default Projects;