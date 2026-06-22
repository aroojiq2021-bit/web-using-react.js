import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="custom-footer">
      <div className="footer-content">
        <div>
          <h3>EduReact</h3>
          <p>Next-generation React learning architecture patterns.</p>
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} EduReact Institute. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;