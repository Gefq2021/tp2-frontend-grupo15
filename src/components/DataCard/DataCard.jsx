// src/components/DataCard/DataCard.jsx
import React from 'react';
import './DataCard.css';

const DataCard = ({ data }) => {
  const getTypeColor = (type) => {
    switch (type) {
      case 'Libro': return '#4CAF50';
      case 'Videojuego': return '#2196F3';
      default: return '#9C27B0';
    }
  };

  return (
    <div className="data-card">
      <div 
        className="data-type" 
        style={{ backgroundColor: getTypeColor(data.type) }}
      >
        {data.type}
      </div>
      <h3>{data.title}</h3>
      <p className="data-author">por {data.author}</p>
      <p className="data-year">Año: {data.year}</p>
      <p className="data-description">{data.description}</p>
      <div className="data-rating">
        <span className="rating-stars">
          {'★'.repeat(Math.floor(data.rating))}
          {'☆'.repeat(5 - Math.floor(data.rating))}
        </span>
        <span className="rating-value">({data.rating})</span>
      </div>
    </div>
  );
};

export default DataCard;
