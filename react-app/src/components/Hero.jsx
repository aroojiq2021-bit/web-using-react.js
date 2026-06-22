import React from 'react';
import { useNavigate } from 'react-router-dom';

function Hero({ title, subtitle, showBtn }) {
  const navigate = useNavigate();

  return (
    <header className="hero-section">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {showBtn && (
        <button className="cta-btn" onClick={() => navigate('/courses')}>
          Explore Courses
        </button>
      )}
    </header>
  );
}

export default Hero;