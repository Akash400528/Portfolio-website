import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Copy, 
  Check, 
  ExternalLink,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { personalInfo } from '../data/portfolioData';
import confetti from 'canvas-confetti';
import './Contact.css';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormSubmitted(true);
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    } catch {
      // safe fallback
    }

    // Prepare mailto link as fallback
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    // Optional timeout to open mail client
    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 1200);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Send size={14} />
            <span>Connect &amp; Collaborate</span>
          </div>
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle">
            Looking for an internship or entry-level role where I can keep learning by shipping real, working software.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left: Contact Info Cards */}
          <div className="contact-info-column">
            <div className="contact-status-card glass-card">
              <div className="contact-status-top">
                <span className="live-pulse-dot" />
                <span className="status-title">Actively Seeking Opportunities</span>
              </div>
              <p className="status-desc">
                Available for internships, developer roles, technical interviews, and collaborative engineering projects.
              </p>
            </div>

            <div className="contact-methods-list">
              {/* Email */}
              <div className="contact-card glass-card">
                <div className="contact-card-icon">
                  <Mail size={22} />
                </div>
                <div className="contact-card-content">
                  <span className="contact-card-label">Email Address</span>
                  <a href={`mailto:${personalInfo.email}`} className="contact-card-value">
                    {personalInfo.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={() => handleCopy(personalInfo.email, 'email')}
                  title="Copy email to clipboard"
                >
                  {copiedField === 'email' ? <Check size={16} className="text-emerald" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Phone */}
              <div className="contact-card glass-card">
                <div className="contact-card-icon">
                  <Phone size={22} />
                </div>
                <div className="contact-card-content">
                  <span className="contact-card-label">Direct Phone</span>
                  <a href={`tel:${personalInfo.phone}`} className="contact-card-value">
                    +91 {personalInfo.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={() => handleCopy(personalInfo.phone, 'phone')}
                  title="Copy phone to clipboard"
                >
                  {copiedField === 'phone' ? <Check size={16} className="text-emerald" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Location */}
              <div className="contact-card glass-card">
                <div className="contact-card-icon">
                  <MapPin size={22} />
                </div>
                <div className="contact-card-content">
                  <span className="contact-card-label">Location</span>
                  <span className="contact-card-value">
                    {personalInfo.location}
                  </span>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="contact-social-grid">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-btn glass-card"
                >
                  <Github size={20} />
                  <span>GitHub Profile</span>
                  <ExternalLink size={14} className="social-ext-icon" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-btn glass-card"
                >
                  <Linkedin size={20} />
                  <span>LinkedIn Profile</span>
                  <ExternalLink size={14} className="social-ext-icon" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="contact-form-column">
            <div className="contact-form-card glass-card">
              <div className="form-card-header">
                <div className="form-icon-box">
                  <MessageSquare size={20} className="text-cyan" />
                </div>
                <div>
                  <h3 className="form-heading">Send a Direct Message</h3>
                  <p className="form-subheading">I'll respond promptly to recruiter inquiries and project questions.</p>
                </div>
              </div>

              {formSubmitted ? (
                <div className="form-success-box">
                  <Sparkles size={36} className="text-cyan mb-2" />
                  <h4 className="success-title">Message Prepared!</h4>
                  <p className="success-desc">
                    Opening your default email client to send this message to <strong>{personalInfo.email}</strong>.
                  </p>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary mt-3"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="name">Your Name *</label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="form-input"
                        placeholder="Recruiter or Engineering Lead"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="email">Your Email *</label>
                      <input
                        type="email"
                        id="email"
                        required
                        className="form-input"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="subject">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      className="form-input"
                      placeholder="Internship / Role Discussion / RailCare"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      className="form-input form-textarea"
                      placeholder="Hello Akash, I reviewed your RailCare project and Java background..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary w-full send-message-btn">
                    <Send size={18} />
                    <span>Send Inquiry to Akash</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
