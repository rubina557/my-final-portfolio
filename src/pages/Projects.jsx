import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import './Projects.css';

const Projects = () => {
  return (
    <div className="projects-container">
      <h1 className="gradient-text">My Projects</h1>
      <nav className="projects-nav">
        <NavLink to="frontend">Frontend</NavLink>
        <NavLink to="ai-datascience">AI & Data Science</NavLink>
      </nav>
      <div className="projects-grid">
        <Outlet />
      </div>
    </div>
  );
};

export default Projects;