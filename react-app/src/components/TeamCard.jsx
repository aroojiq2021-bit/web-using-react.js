import React from 'react';

function TeamCard({ name, role, img }) {
  return (
    <div className="team-card">
      <div className="avatar-placeholder">{img}</div>
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
}

export default TeamCard;