import React from 'react';

function CourseCard({ title, category, level, duration, rating, price }) {
  return (
    <div className="course-card">
      <div className="course-badge-row">
        <span className="category-badge">{category}</span>
        <span className="level-badge">{level}</span>
      </div>
      <h3>{title}</h3>
      <p className="duration">⏳ {duration}</p>
      <div className="rating-row">⭐ {rating}</div>
      <div className="price-row">
        <span className="price-tag">Rs. {price}</span>
        <button className="enroll-btn">View Details</button>
      </div>
    </div>
  );
}

export default CourseCard;