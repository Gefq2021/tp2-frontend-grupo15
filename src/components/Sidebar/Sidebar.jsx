// src/components/Sidebar/Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <h2>🐉 Grupo 15</h2>
        <p>Game of Thrones</p>
      </div>
      <nav className="sidebar-nav">
        <Link 
          to="/" 
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          🏠 Inicio
        </Link>
        <Link 
          to="/about" 
          className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
        >
          👥 Sobre Nosotros
        </Link>
        <Link 
          to="/project-log" 
          className={`nav-link ${location.pathname === '/project-log' ? 'active' : ''}`}
        >
          📖 Bitácora
        </Link>
        <Link 
          to="/team" 
          className={`nav-link ${location.pathname === '/team' ? 'active' : ''}`}
        >
          🛡️ Equipo
        </Link>
        <Link 
          to="/json-data" 
          className={`nav-link ${location.pathname === '/json-data' ? 'active' : ''}`}
        >
          📊 Datos JSON
        </Link>
        <Link 
          to="/api-data" 
          className={`nav-link ${location.pathname === '/api-data' ? 'active' : ''}`}
        >
          🌐 API Externa
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;
