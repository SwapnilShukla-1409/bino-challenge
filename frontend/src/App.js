import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Landing from './pages/Landing';
import Challenge from './pages/Challenge';
import Leaderboard from './pages/Leaderboard';
import Upload from './pages/Upload';
import Analysis from './pages/Analysis';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/challenge" element={<Challenge />} />
          <Route path="/upload/:id" element={<Upload />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
