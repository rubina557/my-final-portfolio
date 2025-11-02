
import React from 'react';
import ProjectCard from '../components/ProjectCard';
// import placeholderImage from '../assets/images/placeholder.png'; // Add a placeholder image in this path

const frontendProjects = [
  {
    title: 'Project One',
    description: 'A brief description of the project.',
    // image: placeholderImage,
    link: '#',
  },
  // Add more projects
];

const FrontendProjects = () => {
  return (
    <>
      {frontendProjects.map((project, index) => (
        <ProjectCard key={index} {...project} />
      ))}
    </>
  );
};

export default FrontendProjects;

