// src/pages/JsonData/JsonData.jsx
import React, { useState, useEffect } from 'react';
import DataCard from '../../components/DataCard/DataCard';
import customData from '../../data/customData.json';
import './JsonData.css';

const JsonData = () => {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setData(customData);
  }, []);

  const filteredData = filter === 'all' 
    ? data 
    : data.filter(item => item.type === filter);

  const types = ['all', ...new Set(data.map(item => item.type))];

  return (
    <div className="json-data-page">
      <h2>Datos desde Archivo JSON</h2>
      
      <div className="filter-controls">
        <label htmlFor="type-filter">Filtrar por tipo: </label>
        <select 
          id="type-filter"
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          className="filter-select"
        >
          {types.map(type => (
            <option key={type} value={type}>
              {type === 'all' ? 'Todos' : type}
            </option>
          ))}
        </select>
      </div>

      <div className="data-info">
        <p>Mostrando {filteredData.length} de {data.length} elementos</p>
      </div>

      <div className="data-cards">
        {filteredData.map(item => (
          <DataCard key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
};

export default JsonData;
