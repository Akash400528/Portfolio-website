import React from 'react';
import { 
  Briefcase, 
  Calendar, 
  CheckCircle2
} from 'lucide-react';
import { internshipExperience } from '../data/portfolioData';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Briefcase size={14} />
            <span>Professional Journey</span>
          </div>
          <h2 className="section-title">
            Internship <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            Hands-on software engineering immersion translating algorithmic problem solving into production-ready web applications.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="experience-timeline">
          {internshipExperience.map((exp, index) => (
            <div key={index} className="experience-card glass-card">
              <div className="experience-card-glow" />

              <div className="experience-top-bar">
                <div className="experience-role-header">
                  <div className="exp-icon-box">
                    <Briefcase size={22} className="exp-icon" />
                  </div>
                  <div>
                    <h3 className="exp-position">{exp.position}</h3>
                    <div className="exp-meta-row">
                      <span className="exp-badge">{exp.badge}</span>
                      <span className="exp-dot">•</span>
                      <span className="exp-duration">
                        <Calendar size={13} />
                        {exp.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="experience-status-badge">
                  <span className="status-ping" />
                  <span>Verified Experience</span>
                </div>
              </div>

              <p className="exp-summary-text">{exp.summary}</p>

              {/* Responsibilities list */}
              <div className="exp-responsibilities-block">
                <h4 className="block-title">Key Responsibilities &amp; Impact:</h4>
                <div className="responsibilities-list">
                  {exp.responsibilities.map((resp, rIdx) => (
                    <div key={rIdx} className="responsibility-item">
                      <CheckCircle2 size={18} className="resp-check-icon" />
                      <p className="resp-text">{resp}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Applied */}
              <div className="exp-tech-strip">
                <span className="tech-strip-label">Applied Technologies &amp; Practices:</span>
                <div className="tech-tags-group">
                  {exp.techStack.map((tech, tIdx) => (
                    <span key={tIdx} className="tech-tag-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Learning Outcomes Bar */}
              <div className="exp-takeaway-grid">
                <div className="takeaway-box">
                  <div className="takeaway-num">01</div>
                  <div className="takeaway-text">
                    <strong>Full-Cycle Engineering:</strong> Exposure across frontend rendering, Java business logic, and deployment workflows.
                  </div>
                </div>
                <div className="takeaway-box">
                  <div className="takeaway-num">02</div>
                  <div className="takeaway-text">
                    <strong>Algorithmic Efficiency:</strong> Practical application of time-space complexity optimization to real code paths.
                  </div>
                </div>
                <div className="takeaway-box">
                  <div className="takeaway-num">03</div>
                  <div className="takeaway-text">
                    <strong>Industry Rigor:</strong> Hands-on testing, systemic debugging, and clean maintainable code principles.
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
