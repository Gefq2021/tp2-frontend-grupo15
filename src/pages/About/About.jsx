// src/pages/About/About.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <section id="about-us" className="about-section">
      <h2>GRUPO 15</h2>
      <p>
        Nuestro grupo está comprometido con el desarrollo de proyectos web
        funcionales, pero que no pierdan la creatividad. Con este proyecto
        buscamos demostrar que podemos aplicar buenas prácticas de desarrollo y
        diseño, sin dejar de lado la estética y la interactividad, para lograr
        tanto funcionalidad como una visualización atractiva. Queremos también
        demostrar que sabemos trabajar en equipo, que cada uno aporte su
        experiencia y que nos ayudemos a ampliar nuestras capacidades y
        conocimientos.
      </p>
      <Link to="/project-log" className="btn">Ver Bitácora</Link>
    </section>
  );
};

export default About;
