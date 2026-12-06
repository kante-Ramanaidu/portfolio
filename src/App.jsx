import React from 'react';
import './index.css';
import CyberCursor from './CyberCursor';
import MatrixRain from './MatrixRain';
import Navbar from './Navbar';
import Hero from './Hero';
import Skills from './Skills';
import Projects from './Projects';
import { Experience, Education, Achievements } from './Sections';
import ActivityTicker from './ActivityTicker';
import { Contact, Footer } from './ContactFooter';

export default function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Global effects */}
      <CyberCursor />
      <MatrixRain />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <ActivityTicker />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
