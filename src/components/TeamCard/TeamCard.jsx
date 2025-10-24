// src/components/TeamCard/TeamCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './TeamCard.css';

const TeamCard = ({ member }) => {
  return (
    <div className="team-card">
      <img src={member.image} alt={member.name} />
      <h3>{member.character}</h3>
      <p>{member.role}</p>
      <Link to={`/member/${member.id}`} className="btn">
        Descubrir mi historia
      </Link>
    </div>
  );
};

export default TeamCard;
