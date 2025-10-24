// src/pages/ProjectLog/ProjectLog.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './ProjectLog.css';

const ProjectLog = () => {
  return (
    <section className="log-page">
      <div className="log-overlay"></div>
      <div className="log-container">
        <h1>Bitácora del proyecto</h1>
        <p className="log-intro">
          Acá registramos nuestro recorrido en el desarrollo del proyecto.
        </p>

        <article className="log-entry">
          <h2>TP1 – Planeación y primeros pasos</h2>
          <h3>Decisiones de diseño</h3>
          <p>
            Nos reunimos en equipo via Google Meet para definir la temática.
            Despues de un debate y sobre si utilizabamos algún diseño de serie o
            película, nos pusimos de acuerdo en que realizábamos una web
            inspirada en Game of Thrones. Siguiendo los requisitos, empezamos a
            buscar tipografías en Google Fonts y luego colores que vayan acorde
            al diseño y sean agradables a la vista.
          </p>

          <h3>Dificultades encontradas</h3>
          <p>
            En principio no nos encontramos con tantas, nos pusimos de acuerdo
            de manera unánime. Intercambiamos ideas sobre que podría ser lo
            mejor para el diseño y tambien pensando en como el proyecto podía
            seguir a futuro.
          </p>

          <h3>Cambios</h3>
          <p>
            En principio, como escribiamos código todos, encontramos mezclas de
            idioma especialmente en nombres de archivos y en clases o IDs. Nos
            encargamos de corregirlos y que todos sigan la misma línea, que
            dedicimos que sea en el idioma inglés. Una vez realizados esos
            cambios, revisamos que todo esté correcto y funcional para ser
            subido.
          </p>
        </article>

        <article className="log-entry">
          <h2>TP2 – Migración a React</h2>
          <h3>Nuevas decisiones técnicas</h3>
          <p>
            Para el TP2 migramos todo el proyecto a React, implementando componentes
            reutilizables y React Router para la navegación. Creamos una SPA con
            sidebar fijo y todas las secciones requeridas.
          </p>

          <h3>Desafíos técnicos</h3>
          <p>
            La migración de HTML estático a componentes React requirió repensar
            la estructura del proyecto. Implementamos estados y efectos para
            manejar datos dinámicos y APIs externas.
          </p>
        </article>

        <Link to="/" className="btn">Volver al inicio</Link>
      </div>
    </section>
  );
};

export default ProjectLog;
