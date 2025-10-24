// src/components/ApiCard/ApiCard.jsx
import React from 'react';
import './ApiCard.css';

const ApiCard = ({ character }) => {
  return (
    <div className="api-card">
      <div className="api-card-image">
        <img 
          src={character.imageUrl} 
          alt={character.fullName}
          onError={(e) => {
            e.target.src = '/img/got-dragon.jpg'; // Imagen de fallback
          }}
        />
      </div>
      <div className="api-card-content">
        <h3>{character.fullName}</h3>
        <p className="api-card-title">{character.title}</p>
        <p className="api-card-family">
          <strong>Familia:</strong> {character.family || 'Desconocida'}
        </p>
        <div className="api-card-meta">
          <span className="api-card-id">ID: {character.id}</span>
        </div>
      </div>
    </div>
  );
};

export default ApiCard;
