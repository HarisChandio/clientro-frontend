import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import './fontawesome';  // Initialize FontAwesome icons
import Auth from './components/auth/Auth';
import Clients from './components/clients/Clients';
import { Dashboard } from './components';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/clients" element={<Clients />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
