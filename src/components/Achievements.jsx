import React from 'react';
import { 
  Trophy, 
  Rocket, 
  Briefcase, 
  Code, 
  Sparkles
} from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import './Achievements.css';

const achievementIconMap = {
  rocket: <Rocket size={24} />,
  briefcase: <Briefcase size={24} />,
  code: <Code size={24} />
};

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Trophy size={14} />
            <span>Milestones &amp; Track Record</span>
          </div>
          <h2 className="section-title">
            Key <span className="gradient-text">Achievements</span>
          </h2>
          <p className="section-subtitle">
            Tangible outcomes highlighting software delivery, hands-on internship experience, and continuous problem-solving discipline.
          </p>
        </div>

        {/* Achievement Cards / Timeline */}
        <div className="achievements-timeline">
          {achievementsData.map((item, idx) => (
            <div key={idx} className="achievement-card glass-card">
              <div className="achievement-card-index code-font">
                0{idx + 1}
              </div>

              <div className="achievement-icon-wrapper">
                {achievementIconMap[item.icon] || <Trophy size={24} />}
              </div>

              <div className="achievement-content-body">
                <div className="achievement-header-meta">
                  <span className="achievement-tag-pill">{item.tag}</span>
                  <div className="achievement-verified">
                    <Sparkles size={13} className="text-cyan" />
                    <span>Key Milestone</span>
                  </div>
                </div>

                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
