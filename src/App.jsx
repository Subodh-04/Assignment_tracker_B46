// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import SmeLogin from './pages/SmeLogin';
import UserLogin from './pages/UserLogin';
import Dashboard from './pages/Dashboard';
import Main from './pages/Main';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login/sme" element={<SmeLogin />} />
        <Route path="/login/user" element={<UserLogin />} />
        <Route path="/dashboard" element={<Dashboard />} />

        
        <Route path="/main" element={<Main />} />
        {/* Redirect unknown paths */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
