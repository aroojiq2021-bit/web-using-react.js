import React from 'react';

function InfoCard({ icon, title, details }) {
  return (
    <div className="info-card">
      <div className="info-icon">{icon}</div>
      <div>
        <h4>{title}</h4>
        <p>{details}</p>
      </div>
    </div>
  );
}

export default InfoCard;