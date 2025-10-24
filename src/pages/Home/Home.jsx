// src/pages/Home/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <div className="overlay"></div>
      <div className="main-text">
        <h1>Winter is coming...</h1>
        <p>Presentación del grupo 15 de Desarrollo Front End - 2A</p>
        <Link to="/about" className="btn">Conocenos</Link>
      </div>
    </div>
  );
};

export default Home;
