import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './assets/components/Navbar';
import Footer from './assets/components/Footer';
import Home from './assets/pages/Home'
import SmartWaste from './assets/pages/SmartWaste';
import About from './assets/pages/About';
import Contact from './assets/pages/Contact';
import Project from './assets/pages/Project';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-dark-950">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/smart-waste" element={<SmartWaste/>} />
             <Route path="/about" element={<About/>} />
            <Route path="/contact" element={<Contact/>} />
            <Route path ="/projects" element={<Project/>} />
          </Routes>
        </AnimatePresence>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
