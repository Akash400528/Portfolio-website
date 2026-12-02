import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Copy, 
  Check, 
  FileText
} from 'lucide-react';
import { 
  personalInfo, 
  careerObjective, 
  educationData, 
  internshipExperience, 
  featuredProject, 
  certificationsData, 
  achievementsData
} from '../data/portfolioData';
import confetti from 'canvas-confetti';
import './ResumeModal.css';

export default function ResumeModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    try {
      confetti({ particleCount: 40, spread: 50 });
    } catch {}
    window.print();
  };

  const handleCopyText = () => {
    const plainText = `
AKASH V
Email: ${personalInfo.email} | Phone: ${personalInfo.phone} | Location: ${personalInfo.location}
GitHub: ${personalInfo.github} | LinkedIn: ${personalInfo.linkedin}

==================================================
CAREER OBJECTIVE
${careerObjective.quote}

==================================================
EDUCATION
• Bachelor of Engineering (B.E.) – Computer Science and Engineering
  V.S.B. Engineering College, Karur | 2024 – 2028 (Status: Expected, 3rd Year)
• Higher Secondary Certificate (HSC / 12th Standard) | Score: 85.6%
• Secondary School Leaving Certificate (SSLC / 10th Standard) | Score: 85%

==================================================
TECHNICAL SKILLS
• Programming: Java, Python
• Web Development: Full Stack Development with Java
• Core Concepts: Data Structures and Algorithms, Object-Oriented Programming
• Problem Solving: Consistent daily practice on LeetCode, DSA practice, Coding speed improvement
• Tools & Platforms: Git, GitHub
• Other: Exposure to building AI-powered applications, Experience deploying live projects

==================================================
INTERNSHIP EXPERIENCE
Full Stack Development (Java) & Data Structures and Algorithms – Intern
• Worked on building and maintaining Java-based web applications end-to-end, from backend logic to the front-end experience.
• Applied core Data Structures and Algorithms concepts to write efficient, well-structured code.
• Got hands-on practice with the full development cycle including coding, testing, debugging, and deployment.

==================================================
MAIN PROJECT
RailCare – AI-Powered Complaint Management System for Railways
• Built an AI-powered complaint management system to help streamline how railway passengers report issues and how complaints get tracked and resolved.
• Took project from idea to deployment; designed system architecture; built complaint-handling workflow; shipped working publicly accessible version; published source code on GitHub.

==================================================
MINI PROJECTS
• Tic-Tac-Toe Game, Number Guessing Game & Calculator (Java Console Projects): Built to strengthen core logic, 2D arrays, control flow, and OOP fundamentals.

==================================================
CERTIFICATIONS
• NPTEL Certification – Programming in Java (Score: 75%)
• Python Certification – Infosys Springboard
• NPTEL Certification – Cloud Computing
• Pega National Internship Program – Pega in collaboration with SmartBridge

==================================================
ACHIEVEMENTS
• Independently designed, built, and deployed RailCare, an AI-driven complaint management system, from concept to a live working product.
• Completed an internship in Full Stack Development (Java) and DSA.
• Maintains a consistent daily problem-solving habit on LeetCode.

==================================================
STRENGTHS
• Consistency | Quick learner | Problem-solving | Self-driven project execution | Willingness to learn new technologies
    `.trim();

    navigator.clipboard.writeText(plainText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content resume-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Top Control Bar */}
        <div className="resume-control-bar no-print">
          <div className="resume-doc-title">
            <FileText size={18} className="text-cyan" />
            <span>Akash_V_Resume.pdf</span>
          </div>

          <div className="resume-actions-group">
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={handleCopyText}
            >
              {copied ? <Check size={14} className="text-emerald" /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={handlePrint}
            >
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              title="Close modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="resume-sheet">
          {/* Header */}
          <header className="resume-sheet-header">
            <div className="resume-header-row">
              <img 
                src={personalInfo.avatar} 
                alt={personalInfo.name} 
                className="resume-headshot-photo" 
              />
              <div className="resume-header-details">
                <h1 className="resume-candidate-name">{personalInfo.name}</h1>
                <p className="resume-sub-title">Computer Science &amp; Engineering Student | Java &amp; Full Stack Developer</p>
                
                <div className="resume-contact-line">
                  <span>{personalInfo.location}</span>
                  <span>•</span>
                  <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                  <span>•</span>
                  <a href={`tel:${personalInfo.phone}`}>+91 {personalInfo.phone}</a>
                  <span>•</span>
                  <a href={personalInfo.github} target="_blank" rel="noreferrer">GitHub</a>
                  <span>•</span>
                  <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                </div>
              </div>
            </div>
          </header>

          {/* Objective */}
          <section className="resume-sec">
            <h2 className="resume-sec-head">Career Objective</h2>
            <p className="resume-sec-body">{careerObjective.quote}</p>
          </section>

          {/* Education */}
          <section className="resume-sec">
            <h2 className="resume-sec-head">Education</h2>
            {educationData.map((edu, eIdx) => (
              <div key={eIdx} className="resume-entry" style={{ marginBottom: eIdx < educationData.length - 1 ? '10px' : '0' }}>
                <div className="resume-entry-top">
                  <span className="entry-title">{edu.degree}</span>
                  <span className="entry-dates">
                    {edu.score !== "Currently Pursuing" && edu.score ? `Score: ${edu.score}` : `${edu.duration} (${edu.status})`}
                  </span>
                </div>
                <div className="entry-sub">{edu.institution}</div>
              </div>
            ))}
          </section>

          {/* Skills */}
          <section className="resume-sec">
            <h2 className="resume-sec-head">Technical Skills</h2>
            <div className="resume-skills-block">
              <p><strong>Programming:</strong> Java, Python</p>
              <p><strong>Web Development:</strong> Full Stack Development with Java</p>
              <p><strong>Core Concepts:</strong> Data Structures and Algorithms, Object-Oriented Programming (OOP)</p>
              <p><strong>Problem Solving:</strong> Consistent daily practice on LeetCode, DSA practice, Coding speed improvement</p>
              <p><strong>Tools &amp; Platforms:</strong> Git, GitHub</p>
              <p><strong>Other / Applied:</strong> Exposure to building AI-powered applications, Experience deploying live projects</p>
            </div>
          </section>

          {/* Internship Experience */}
          <section className="resume-sec">
            <h2 className="resume-sec-head">Internship Experience</h2>
            {internshipExperience.map((exp, idx) => (
              <div key={idx} className="resume-entry">
                <div className="resume-entry-top">
                  <span className="entry-title">{exp.position}</span>
                  <span className="entry-dates">{exp.duration}</span>
                </div>
                <ul className="resume-bullets">
                  {exp.responsibilities.map((r, rIdx) => (
                    <li key={rIdx}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Featured Project */}
          <section className="resume-sec">
            <h2 className="resume-sec-head">Featured Project</h2>
            <div className="resume-entry">
              <div className="resume-entry-top">
                <span className="entry-title">{featuredProject.title}</span>
                <span className="entry-dates">Live &amp; Deployed</span>
              </div>
              <p className="entry-desc">{featuredProject.description}</p>
              <ul className="resume-bullets">
                {featuredProject.achievements.map((ach, aIdx) => (
                  <li key={aIdx}>{ach}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Mini Projects */}
          <section className="resume-sec">
            <h2 className="resume-sec-head">Mini Projects</h2>
            <div className="resume-entry">
              <p className="entry-desc">
                Built small Java console projects, including a <strong>Tic-Tac-Toe Game</strong>, a <strong>Number Guessing Game</strong>, and a <strong>Calculator</strong>, to strengthen core logic, 2D arrays, control flow, and OOP fundamentals.
              </p>
            </div>
          </section>

          {/* Certifications */}
          <section className="resume-sec">
            <h2 className="resume-sec-head">Certifications</h2>
            <ul className="resume-bullets">
              {certificationsData.map((cert) => (
                <li key={cert.id}>
                  <strong>{cert.name}</strong> – {cert.organization} {cert.score ? `(Score: ${cert.score})` : ''}
                </li>
              ))}
            </ul>
          </section>

          {/* Achievements */}
          <section className="resume-sec">
            <h2 className="resume-sec-head">Achievements</h2>
            <ul className="resume-bullets">
              {achievementsData.map((ach, idx) => (
                <li key={idx}>{ach.description}</li>
              ))}
            </ul>
          </section>

          {/* Strengths */}
          <section className="resume-sec">
            <h2 className="resume-sec-head">Strengths</h2>
            <p className="entry-desc">
              Consistency | Quick learner | Problem-solving | Self-driven project execution | Willingness to learn new technologies
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
