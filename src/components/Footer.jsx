import React from 'react';
import { 
  ArrowUp, 
  Code2, 
  Mail
} from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { personalInfo } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="portfolio-footer">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">
                <Code2 size={20} />
              </div>
              <span className="footer-logo-text">Akash<span className="footer-dot">.</span>V</span>
            </div>
            <p className="footer-tagline">
              Computer Science &amp; Engineering Student at V.S.B. Engineering College, Karur. Java Developer &amp; Full Stack Builder.
            </p>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#certifications">Certifications</a></li>
            </ul>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-col-title">Quick Connect</h4>
            <div className="footer-social-column">
              <a 
                href={personalInfo.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                <Github size={16} />
                <span>GitHub Profile</span>
              </a>

              <a 
                href={personalInfo.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                <Linkedin size={16} />
                <span>LinkedIn Profile</span>
              </a>

              <a 
                href={`mailto:${personalInfo.email}`} 
                className="footer-social-link"
              >
                <Mail size={16} />
                <span>{personalInfo.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Akash V. Engineered with React &amp; Plain CSS. Built for placements, internships &amp; software roles.
          </p>

          <button 
            type="button" 
            className="back-to-top-btn"
            onClick={scrollToTop}
            title="Back to top"
          >
            <span>Top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
