import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CardList from './CardList';
import CardDetail from './CardDetail';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CardList />} />
        <Route path="/view/:id" element={<CardDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
