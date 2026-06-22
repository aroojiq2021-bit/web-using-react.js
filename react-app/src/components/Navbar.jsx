import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="custom-navbar">
      <div className="nav-logo">EduReact</div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/courses" className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}>
            Courses
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}>
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;