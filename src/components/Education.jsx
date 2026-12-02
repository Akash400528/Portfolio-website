import React from 'react';
import { 
  GraduationCap, 
  Building2, 
  Calendar, 
  MapPin, 
  CheckCircle2
} from 'lucide-react';
import { educationData } from '../data/portfolioData';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <GraduationCap size={14} />
            <span>Academic Background</span>
          </div>
          <h2 className="section-title">
            Formal <span className="gradient-text">Education</span>
          </h2>
          <p className="section-subtitle">
            Undergraduate foundation in Computer Science and Engineering, emphasizing computational theory, software design, and engineering algorithms.
          </p>
        </div>

        {/* Education Card & Timeline */}
        <div className="education-timeline-container">
          {educationData.map((edu, idx) => (
            <div key={idx} className="education-card glass-card">
              <div className="education-glow-bar" />

              <div className="education-card-top">
                <div className="education-icon-box">
                  <GraduationCap size={28} className="edu-icon" />
                </div>
                <div className="education-header-meta">
                  <div className="edu-status-badge">
                    <span className="edu-status-dot" />
                    <span>Status: {edu.status}</span>
                  </div>
                  <span className="edu-duration-pill">
                    <Calendar size={13} />
                    {edu.duration}
                  </span>
                </div>
              </div>

              <div className="education-main-info">
                <h3 className="edu-degree">{edu.degree}</h3>

                <div className="edu-institution-row">
                  <div className="edu-inst-name">
                    <Building2 size={16} className="text-cyan" />
                    <span>{edu.institution}</span>
                  </div>
                  {idx === 0 && (
                    <div className="edu-location">
                      <MapPin size={15} className="text-muted" />
                      <span>Karur, Tamil Nadu</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="edu-highlights-block">
                <h4 className="edu-block-title">Key Academic Highlights:</h4>
                <ul className="edu-highlights-list">
                  {edu.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="edu-highlight-item">
                      <CheckCircle2 size={16} className="text-cyan" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="edu-badge-strip">
                <div className="edu-stat-item">
                  <span className="edu-stat-label">Academic Level</span>
                  <span className="edu-stat-val">{idx === 0 ? "Undergraduate (B.E.)" : idx === 1 ? "12th Standard (HSC)" : "10th Standard (SSLC)"}</span>
                </div>
                <div className="edu-stat-item">
                  <span className="edu-stat-label">Performance / Score</span>
                  <span className="edu-stat-val highlight-score">{edu.score}</span>
                </div>
                <div className="edu-stat-item">
                  <span className="edu-stat-label">Academic Status</span>
                  <span className="edu-stat-val">{edu.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
