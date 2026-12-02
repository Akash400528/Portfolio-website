import React, { useState } from 'react';
import { 
  Award, 
  FileCode, 
  Cloud, 
  ShieldCheck, 
  CheckCircle, 
  Eye, 
  X,
  FileCheck2
} from 'lucide-react';
import { certificationsData } from '../data/portfolioData';
import './Certifications.css';

const certIconMap = {
  award: <Award size={26} />,
  "file-code": <FileCode size={26} />,
  cloud: <Cloud size={26} />,
  "shield-check": <ShieldCheck size={26} />
};

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="section cert-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Award size={14} />
            <span>Credentials &amp; Standards</span>
          </div>
          <h2 className="section-title">
            Certifications &amp; <span className="gradient-text">Programs</span>
          </h2>
          <p className="section-subtitle">
            Formal technical certifications validating Java proficiency, Python programming, cloud concepts, and enterprise workflows.
          </p>
        </div>

        {/* Certifications Cards Grid */}
        <div className="cert-grid">
          {certificationsData.map((cert) => (
            <div key={cert.id} className="cert-card glass-card">
              <div className="cert-top">
                <div className="cert-icon-wrapper">
                  {certIconMap[cert.icon] || <Award size={26} />}
                </div>
                <div className="cert-badge-group">
                  {cert.score && (
                    <span className="cert-score-pill">
                      Score: {cert.score}
                    </span>
                  )}
                  <span className="cert-status-pill">{cert.badge}</span>
                </div>
              </div>

              <h3 className="cert-name">{cert.name}</h3>
              <p className="cert-org">{cert.organization}</p>

              <p className="cert-desc">{cert.description}</p>

              <div className="cert-card-bottom">
                <button
                  type="button"
                  className="btn btn-sm btn-secondary w-full cert-view-btn"
                  onClick={() => setSelectedCert(cert)}
                >
                  <Eye size={15} />
                  <span>View Certificate Details</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Details Modal */}
        {selectedCert && (
          <div className="modal-overlay" onClick={() => setSelectedCert(null)}>
            <div className="modal-content cert-modal-box" onClick={(e) => e.stopPropagation()}>
              <div className="cert-modal-header">
                <div className="cert-modal-top">
                  <div className="cert-modal-icon">
                    <FileCheck2 size={24} className="text-cyan" />
                  </div>
                  <div>
                    <span className="cert-modal-badge">{selectedCert.badge}</span>
                    <h3 className="cert-modal-title">{selectedCert.name}</h3>
                    <p className="cert-modal-org">{selectedCert.organization}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setSelectedCert(null)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="cert-modal-body">
                {selectedCert.score && (
                  <div className="cert-modal-score-banner">
                    <div className="score-label">Official Assessment Result</div>
                    <div className="score-val">{selectedCert.score}</div>
                    <div className="score-type">{selectedCert.scoreType}</div>
                  </div>
                )}

                <div className="cert-modal-section">
                  <h4 className="cert-sec-title">Credential Details</h4>
                  <p className="cert-sec-text">{selectedCert.description}</p>
                </div>

                <div className="cert-verification-notice">
                  <CheckCircle size={16} className="text-emerald" />
                  <span>
                    Verified completion from accredited organization ({selectedCert.organization}). Available for recruiter review during interview verification.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
