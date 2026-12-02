import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  FileText, 
  Send, 
  Mail, 
  MapPin,
  Code2,
  Rocket,
  Zap,
  GraduationCap
} from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { personalInfo } from '../data/portfolioData';
import './Hero.css';

const roles = [
  "Computer Science Student",
  "Java Developer",
  "Full Stack Developer",
  "Problem Solver (Daily LeetCode)"
];

export default function Hero({ onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedContact, setCopiedContact] = useState(null);

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 1800; // Pause at full word
      const timer = setTimeout(() => setIsDeleting(true), typingSpeed);
      return () => clearTimeout(timer);
    } else if (isDeleting && charIndex === 0) {
      const timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 400);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedContact(type);
    setTimeout(() => setCopiedContact(null), 2000);
  };

  return (
    <section id="home" className="hero-section hero-centered">
      <div className="container hero-center-container">
        
        {/* Top Centered Avatar with Glowing Ambient Halo */}
        <div className="hero-avatar-center-wrapper">
          <div className="hero-avatar-glow" />
          <img 
            src={personalInfo.avatar} 
            alt={personalInfo.name} 
            className="hero-avatar-center-img"
          />
          <div className="hero-avatar-status-pill" title="Available for Roles">
            <span className="pulsing-green-dot" />
            <span>Open to Opportunities</span>
          </div>
        </div>

        {/* Status Badge */}
        <div className="hero-badge-pill">
          <span className="pulsing-green-dot" />
          <span className="badge-text">Available for Internships &amp; Software Roles</span>
        </div>

        {/* Heading */}
        <h1 className="hero-title">
          Hi, I'm <span className="gradient-text hero-name">{personalInfo.name}</span>
        </h1>

        {/* Dynamic Subtitle */}
        <div className="hero-subtitle-wrapper">
          <span className="hero-role-prefix">&gt; </span>
          <span className="hero-role-typed">
            {roles[roleIndex].substring(0, charIndex)}
          </span>
          <span className="typing-cursor">|</span>
        </div>

        {/* Career Objective Summary */}
        <p className="hero-description">
          Third-year Computer Science student at <strong>V.S.B. Engineering College, Karur</strong> with strong proficiency in 
          <strong> Java</strong>, hands-on full-stack development experience from an internship, and a live 
          <strong> AI-powered railway complaint system (RailCare)</strong> deployed from concept to public release. 
          Maintains daily coding consistency by solving problems on LeetCode.
        </p>

        {/* Action Buttons */}
        <div className="hero-cta-group">
          <a href="#projects" className="btn btn-primary hero-btn">
            <span>View My Projects</span>
            <ArrowRight size={17} />
          </a>

          <button 
            type="button" 
            className="btn btn-secondary hero-btn"
            onClick={onOpenResume}
          >
            <FileText size={17} />
            <span>Download Resume</span>
          </button>

          <a href="#contact" className="btn btn-outline-purple hero-btn">
            <Send size={16} />
            <span>Contact Me</span>
          </a>
        </div>

        {/* Social Links & Location Quick Bar */}
        <div className="hero-social-bar">
          <a 
            href={personalInfo.github} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-pill"
            title="GitHub Profile"
          >
            <Github size={18} />
            <span>GitHub</span>
          </a>

          <a 
            href={personalInfo.linkedin} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-pill"
            title="LinkedIn Profile"
          >
            <Linkedin size={18} />
            <span>LinkedIn</span>
          </a>

          <button 
            type="button" 
            className="social-pill copyable-pill"
            onClick={() => copyToClipboard(personalInfo.email, 'email')}
            title="Copy Email"
          >
            <Mail size={18} />
            <span>{copiedContact === 'email' ? 'Copied!' : personalInfo.email}</span>
          </button>

          <div className="hero-location-pill">
            <MapPin size={16} className="pin-icon" />
            <span>{personalInfo.location}</span>
          </div>
        </div>

        {/* Key Highlight Metric Cards */}
        <div className="hero-highlights-grid">
          <div className="hero-highlight-card glass-card">
            <div className="highlight-icon-box cyan-box">
              <Code2 size={22} />
            </div>
            <div className="highlight-card-text">
              <h4 className="highlight-card-title">Java &amp; OOP Core</h4>
              <p className="highlight-card-desc">Robust Backend &amp; Collections</p>
            </div>
          </div>

          <div className="hero-highlight-card glass-card">
            <div className="highlight-icon-box purple-box">
              <Rocket size={22} />
            </div>
            <div className="highlight-card-text">
              <h4 className="highlight-card-title">RailCare AI Shipped</h4>
              <p className="highlight-card-desc">Live Deployed Grievance Platform</p>
            </div>
          </div>

          <div className="hero-highlight-card glass-card">
            <div className="highlight-icon-box amber-box">
              <Zap size={22} />
            </div>
            <div className="highlight-card-text">
              <h4 className="highlight-card-title">Daily LeetCode Habit</h4>
              <p className="highlight-card-desc">Consistent Problem Solving</p>
            </div>
          </div>

          <div className="hero-highlight-card glass-card">
            <div className="highlight-icon-box emerald-box">
              <GraduationCap size={22} />
            </div>
            <div className="highlight-card-text">
              <h4 className="highlight-card-title">B.E. CSE '28</h4>
              <p className="highlight-card-desc">V.S.B. Engg • NPTEL Java 75%</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
