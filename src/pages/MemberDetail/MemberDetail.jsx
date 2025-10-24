// src/pages/MemberDetail/MemberDetail.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { members } from '../../data/members';
import './MemberDetail.css';

const MemberDetail = () => {
  const { id } = useParams();
  const member = members.find(m => m.id === parseInt(id));

  if (!member) {
    return (
      <div className="member-page">
        <div className="member-card">
          <h2>Miembro no encontrado</h2>
          <Link to="/team" className="btn">Volver al equipo</Link>
        </div>
      </div>
    );
  }

  const showQuote = () => {
    alert(`Frase de ${member.character}:\n\n"${member.quote}"`);
  };

  return (
    <div className="member-page">
      <div className="member-card">
        <div className="member-photo">
          <img src={member.image} alt={member.name} />
        </div>
        <h2>{member.character}</h2>
        <p className="member-subtitle">{member.location} - {member.age} años</p>

        <div className="member-information">
          <h3>Habilidades</h3>
          <ul>
            {member.skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>

        <div className="member-information">
          <h3>Películas favoritas</h3>
          <ul>
            {member.movies.map((movie, index) => (
              <li key={index}>{movie}</li>
            ))}
          </ul>
        </div>

        <div className="member-information">
          <h3>Música favorita</h3>
          <ul>
            {member.music.map((artist, index) => (
              <li key={index}>{artist}</li>
            ))}
          </ul>
        </div>
        
        <button onClick={showQuote} className="btn">Mi frase</button>
        <Link to="/team" className="btn">Volver al equipo</Link>
      </div>
    </div>
  );
};

export default MemberDetail;
