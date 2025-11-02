import React, { useState, useRef, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";
import profilePic from "../assets/images/profile.jpg";

// We define our links as an array to make mapping easier
const navLinks = [
  { path: "/", icon: "home", label: "Home" },
  { path: "/about", icon: "about", label: "About" },
  { path: "/services", icon: "services", label: "Services" },
  { path: "/projects", icon: "projects", label: "Projects" },
  { path: "/contact", icon: "contact", label: "Contact" },
];

const icons = {
  home: (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
  ),
  about: (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  ),
services: (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
    <polyline points="2 17 12 22 22 17"></polyline>
    <polyline points="2 12 12 17 22 12"></polyline>
  </svg>
),
  projects: (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="7" height="7"></rect>
      <rect x="14" y="3" width="7" height="7"></rect>
      <rect x="14" y="14" width="7" height="7"></rect>
      <rect x="3" y="14" width="7" height="7"></rect>
    </svg>
  ),
  contact: (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
      <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
  ),
};

// Social media icons
const socialIcons = {
  linkedin: (
    <svg
      className="social-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect x="2" y="9" width="4" height="12"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  ),
  github: (
    <svg
      className="social-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
  ),
  facebook: (
    <svg
      className="social-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
  ),
};

const Navbar = () => {
  const navRef = useRef(null);
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Scroll handler to hide/show navbar
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past 100px - hide navbar
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up - show navbar
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    // Throttle the scroll event for better performance
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", throttledScroll);
    };
  }, [lastScrollY]);

  // This effect runs when the page loads or the route changes
  useEffect(() => {
    const activeLink = navRef.current?.querySelector("a.active");
    if (activeLink) {
      // Find the position of the active link and tell the CSS where to put the "dip"
      const left = activeLink.offsetLeft;
      const width = activeLink.offsetWidth;
      navRef.current.style.setProperty(
        "--active-link-left",
        `${left + width / 2}px`
      );
    }
  }, [location]); // Re-run whenever the location (URL) changes

  return (
    <nav
      className={`navbar ${isVisible ? "navbar--visible" : "navbar--hidden"}`}
    >
      {/* Profile Section */}
      <div className="navbar-profile">
        <img src={profilePic} alt="Profile" className="profile-pic" />
        <span className="profile-name">Rubina Nazeer</span>
      </div>

      {/* Main Navigation Section */}
      <div className="navbar-main">
        <ul className="navbar-links" ref={navRef}>
          <div className="navbar-dip"></div>
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink to={link.path} end={link.path === "/"}>
                <div className="icon-container">{icons[link.icon]}</div>
                <span>{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Social Links Section */}
      <div className="navbar-social">
        <a
          href="https://www.linkedin.com/in/rubina-nazeer-36372738b"
          className="social-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          {socialIcons.linkedin}
        </a>
        <a
          href="https://github.com/rubina557"
          className="social-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          {socialIcons.github}
        </a>
        <a
          href="https://facebook.com"
          className="social-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          {socialIcons.facebook}
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
