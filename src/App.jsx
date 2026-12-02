import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Strengths from './components/Strengths';
import DSASection from './components/DSASection';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThunderSparks3D from './components/ThunderSparks3D';
import AIChatAssistant from './components/AIChatAssistant';
import ResumeModal from './components/ResumeModal';
import './App.css';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <div className="portfolio-app">
      {/* 3D Thunder Sparks Dynamic Canvas Background */}
      <ThunderSparks3D />

      {/* Navigation */}
      <Navbar onOpenResume={() => setResumeModalOpen(true)} />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenResume={() => setResumeModalOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Achievements />
        <Strengths />
        <DSASection />
        <Education />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating AI Assistant in Bottom Right */}
      <AIChatAssistant />

      {/* Resume Modal */}
      <ResumeModal 
        isOpen={resumeModalOpen} 
        onClose={() => setResumeModalOpen(false)} 
      />
    </div>
  );
}
