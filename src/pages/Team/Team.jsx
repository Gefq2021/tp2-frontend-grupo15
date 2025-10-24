// src/pages/Team/Team.jsx
import React from 'react';
import { members } from '../../data/members';
import TeamCard from '../../components/TeamCard/TeamCard';
import './Team.css';

const Team = () => {
  return (
    <section id="team" className="team-section">
      <h2>NOSOTROS</h2>
      <div className="team-cards">
        {members.map(member => (
          <TeamCard key={member.id} member={member} />
        ))}
      </div>
    </section>
  );
};

export default Team;
