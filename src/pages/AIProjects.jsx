
import React from 'react';
import ProjectCard from '../components/ProjectCard';
// import placeholderImage from '../assets/images/placeholder.png';

const aiProjects = [
  {
    title: 'AI Project One',
    description: 'A brief description of the AI project.',
    // image: placeholderImage,
    link: '#',
  },
  // Add more projects
];

const AIProjects = () => {
  return (
    <>
      {aiProjects.map((project, index) => (
        <ProjectCard key={index} {...project} />
      ))}
    </>
  );
};

export default AIProjects;