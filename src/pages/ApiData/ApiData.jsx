// src/pages/ApiData/ApiData.jsx
import React, { useState, useEffect } from 'react';
import ApiCard from '../../components/ApiCard/ApiCard';
import './ApiData.css';

const ApiData = () => {
  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // API de Game of Thrones (personajes)
        const response = await fetch('https://thronesapi.com/api/v2/Characters');
        
        if (!response.ok) {
          throw new Error('Error al cargar los datos de la API');
        }
        
        const data = await response.json();
        setApiData(data.slice(0, 12)); // Tomar solo 12 personajes
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching API data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="api-data-page">
        <div className="loading">🔄 Cargando datos de la API...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="api-data-page">
        <div className="error">
          <h3>Error al cargar los datos</h3>
          <p>{error}</p>
          <p>Por favor, intenta nuevamente más tarde.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="api-data-page">
      <h2>Personajes de Game of Thrones desde API Externa</h2>
      <p className="api-description">
        Datos obtenidos de la API pública de Game of Thrones
      </p>
      
      <div className="api-info">
        <p>Mostrando {apiData.length} personajes</p>
      </div>

      <div className="api-cards">
        {apiData.map(character => (
          <ApiCard key={character.id} character={character} />
        ))}
      </div>
    </div>
  );
};

export default ApiData;
