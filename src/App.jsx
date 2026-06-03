import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutLiuHe from './components/AboutLiuHe';
import ExcavationProcess from './components/ExcavationProcess';
import Artifacts from './components/Artifacts';
import Significance from './components/Significance';
import VisitorInfo from './components/VisitorInfo';
import Footer from './components/Footer';
import ArtifactDetail from './pages/ArtifactDetail';

function Home() {
  return (
    <>
      <Hero />
      <AboutLiuHe />
      <ExcavationProcess />
      <Artifacts />
      <Significance />
      <VisitorInfo />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-museum-paper font-sans">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/artifact/:id" element={<ArtifactDetail />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
