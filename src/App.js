// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import ProjectLog from './pages/ProjectLog/ProjectLog';
import Team from './pages/Team/Team';
import MemberDetail from './pages/MemberDetail/MemberDetail';
import JsonData from './pages/JsonData/JsonData';
import ApiData from './pages/ApiData/ApiData';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/project-log" element={<ProjectLog />} />
            <Route path="/team" element={<Team />} />
            <Route path="/member/:id" element={<MemberDetail />} />
            <Route path="/json-data" element={<JsonData />} />
            <Route path="/api-data" element={<ApiData />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
