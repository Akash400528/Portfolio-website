import React from 'react';
import { 
  Quote, 
  Code, 
  Layers, 
  Terminal, 
  Sparkles, 
  GraduationCap, 
  MapPin, 
  Briefcase, 
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { careerObjective, personalInfo } from '../data/portfolioData';
import { Github, Linkedin } from './BrandIcons';
import './About.css';

export default function About() {
  const pillarIcons = [
    <Code key="c" size={22} className="pillar-icon" />,
    <Layers key="l" size={22} className="pillar-icon" />,
    <Terminal key="t" size={22} className="pillar-icon" />,
    <Sparkles key="s" size={22} className="pillar-icon" />
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Cpu size={14} />
            <span>Profile &amp; Direction</span>
          </div>
          <h2 className="section-title">
            About <span className="gradient-text">{personalInfo.name}</span>
          </h2>
          <p className="section-subtitle">
            A goal-driven developer blending deep Java programming with full-stack execution and AI system delivery.
          </p>
        </div>

        {/* Featured Showcase Grid: Portrait Card + Career Objective */}
        <div className="about-showcase-grid">
          {/* Left: Professional Portrait Showcase Card */}
          <div className="about-portrait-card glass-card">
            <div className="portrait-image-container">
              <div className="portrait-glow-halo" />
              <img 
                src={personalInfo.avatar} 
                alt={`${personalInfo.name} Portrait`} 
                className="portrait-main-img" 
              />
              <div className="portrait-verified-tag">
                <CheckCircle2 size={14} className="text-emerald" />
                <span>Verified Candidate</span>
              </div>
            </div>

            <div className="portrait-details">
              <h3 className="portrait-name">{personalInfo.name}</h3>
              <p className="portrait-subtitle code-font">Java Developer • CSE '28</p>
              
              <div className="portrait-info-pills">
                <span className="portrait-pill">V.S.B. Engg College</span>
                <span className="portrait-pill">Karur, Tamil Nadu</span>
                <span className="portrait-pill highlight-pill">RailCare AI Creator</span>
              </div>

              <div className="portrait-social-row">
                <a 
                  href={personalInfo.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="portrait-social-btn"
                  title="GitHub Profile"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
                <a 
                  href={personalInfo.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="portrait-social-btn"
                  title="LinkedIn Profile"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Career Objective Showcase */}
          <div className="objective-showcase-card glass-card">
            <div className="objective-card-header">
              <div className="quote-badge">
                <Quote size={20} className="quote-icon" />
                <span>Career Objective</span>
              </div>
              <div className="objective-status-tag">
                Seeking Internships &amp; Entry-Level Engineering Roles
              </div>
            </div>

            <div className="objective-body">
              <blockquote className="objective-quote">
                "{careerObjective.quote}"
              </blockquote>
            </div>

            {/* Quick Profile Factoids Strip */}
            <div className="objective-factoids">
              <div className="factoid-item">
                <GraduationCap size={18} className="factoid-icon" />
                <div>
                  <span className="factoid-title">Academics</span>
                  <p className="factoid-desc">B.E. CSE, V.S.B. Engg College</p>
                </div>
              </div>

              <div className="factoid-item">
                <Briefcase size={18} className="factoid-icon" />
                <div>
                  <span className="factoid-title">Experience</span>
                  <p className="factoid-desc">Full Stack Java &amp; DSA Intern</p>
                </div>
              </div>

              <div className="factoid-item">
                <Sparkles size={18} className="factoid-icon" />
                <div>
                  <span className="factoid-title">Live Product</span>
                  <p className="factoid-desc">RailCare AI Deployed</p>
                </div>
              </div>

              <div className="factoid-item">
                <MapPin size={18} className="factoid-icon" />
                <div>
                  <span className="factoid-title">Location</span>
                  <p className="factoid-desc">{personalInfo.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars of Competence */}
        <div className="pillars-grid">
          {careerObjective.pillars.map((pillar, idx) => (
            <div key={idx} className="pillar-card glass-card">
              <div className="pillar-icon-box">
                {pillarIcons[idx]}
              </div>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.desc}</p>
              <div className="pillar-indicator">
                <CheckCircle2 size={14} className="pillar-check" />
                <span>Verified in Work</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
