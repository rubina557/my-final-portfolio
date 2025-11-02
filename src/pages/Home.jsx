import React from 'react';
import { motion } from 'framer-motion';
import './Home.css';

const Home = () => {
  return (
    <motion.div
      className="home-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="hero-section">
        <h1 className="gradient-text">Your Name</h1>
        <h2>Frontend Developer & AI Enthusiast</h2>
        <p>I create beautiful and functional websites and explore the world of AI.</p>
        <button className="button">My Work</button>
      </div>
    </motion.div>
  );
};

export default Home;