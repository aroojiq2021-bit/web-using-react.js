import React from 'react';

function ValueCard({ num, title, desc }) {
  return (
    <div className="value-card">
      <div className="value-number">{num}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

export default ValueCard;