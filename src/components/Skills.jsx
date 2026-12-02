import React, { useState } from 'react';
import { 
  Code, 
  Globe, 
  Cpu, 
  Zap, 
  Terminal, 
  Sparkles, 
  Layers, 
  CheckCircle,
  Search
} from 'lucide-react';
import { skillsCategories } from '../data/portfolioData';
import './Skills.css';

const categoryIconMap = {
  "Programming Languages": <Code size={20} />,
  "Web Development": <Globe size={20} />,
  "Core Computer Science": <Cpu size={20} />,
  "Problem Solving & Habits": <Zap size={20} />,
  "Tools & Platforms": <Terminal size={20} />,
  "Specialized Exposure": <Sparkles size={20} />
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", ...skillsCategories.map(c => c.category)];

  const filteredCategories = skillsCategories.map(cat => {
    const isCategoryMatched = selectedCategory === "All" || cat.category === selectedCategory;
    if (!isCategoryMatched) return null;

    const filteredSkills = cat.skills.filter(skill => {
      const q = searchQuery.toLowerCase();
      return (
        skill.name.toLowerCase().includes(q) ||
        skill.level.toLowerCase().includes(q) ||
        skill.description.toLowerCase().includes(q)
      );
    });

    if (filteredSkills.length === 0) return null;

    return {
      ...cat,
      skills: filteredSkills
    };
  }).filter(Boolean);

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Layers size={14} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-title">
            Skills &amp; <span className="gradient-text">Competencies</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive view of technologies, problem-solving habits, and engineering practices applied across projects and internships.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="skills-controls">
          <div className="category-chips">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`category-chip ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="skills-search-wrapper">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              className="skills-search-input"
              placeholder="Filter skills (e.g. Java, LeetCode, Git)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                type="button" 
                className="clear-search-btn"
                onClick={() => setSearchQuery("")}
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Skill Category Cards */}
        <div className="skills-display-grid">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((group) => (
              <div key={group.category} className="skill-category-card glass-card">
                <div className="category-card-header">
                  <div className="category-icon-box">
                    {categoryIconMap[group.category] || <Layers size={20} />}
                  </div>
                  <div>
                    <h3 className="category-title">{group.category}</h3>
                    <span className="skill-count-badge">
                      {group.skills.length} {group.skills.length === 1 ? 'skill' : 'competencies'}
                    </span>
                  </div>
                </div>

                <div className="skills-items-container">
                  {group.skills.map((skill, index) => (
                    <div key={index} className="skill-detail-item">
                      <div className="skill-item-top">
                        <div className="skill-name-group">
                          <span className="skill-bullet" />
                          <h4 className="skill-name">{skill.name}</h4>
                        </div>
                        <span className="skill-level-pill">{skill.level}</span>
                      </div>
                      <p className="skill-description">{skill.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="no-skills-found">
              <p>No skills match your filter "<strong>{searchQuery}</strong>".</p>
              <button 
                type="button" 
                className="btn btn-sm btn-secondary" 
                onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
              >
                Reset Filter
              </button>
            </div>
          )}
        </div>

        {/* Technical Philosophy Note */}
        <div className="skills-philosophy-banner glass-card">
          <div className="philosophy-icon">
            <CheckCircle size={22} className="text-emerald" />
          </div>
          <div className="philosophy-text">
            <h4 className="philosophy-heading">Practical Execution Standard</h4>
            <p className="philosophy-sub">
              Skills are measured by working software and daily engineering discipline—from designing AI-driven workflows in RailCare to consistent LeetCode problem solving and full-stack Java development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
