import React from 'react';
import { 
  CheckCircle, 
  Clock, 
  Lightbulb, 
  Target, 
  Compass, 
  Zap,
  Sparkles
} from 'lucide-react';
import { strengthsData } from '../data/portfolioData';
import './Strengths.css';

const strengthIconMap = {
  clock: <Clock size={24} />,
  lightbulb: <Lightbulb size={24} />,
  "check-circle": <CheckCircle size={24} />,
  target: <Target size={24} />,
  compass: <Compass size={24} />
};

export default function Strengths() {
  return (
    <section id="strengths" className="section strengths-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Zap size={14} />
            <span>Core Attributes</span>
          </div>
          <h2 className="section-title">
            Key <span className="gradient-text">Strengths</span>
          </h2>
          <p className="section-subtitle">
            Distinct personal attributes and professional habits that enable rapid delivery, quality code, and continuous self-improvement.
          </p>
        </div>

        {/* Strengths Cards Grid */}
        <div className="strengths-grid">
          {strengthsData.map((str, idx) => (
            <div key={idx} className="strength-card glass-card">
              <div className="strength-icon-box">
                {strengthIconMap[str.icon] || <Sparkles size={24} />}
              </div>
              <h3 className="strength-title">{str.title}</h3>
              <p className="strength-desc">{str.description}</p>
              <div className="strength-card-bottom">
                <span className="strength-dot" />
                <span className="strength-tag">Work Ethic</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
