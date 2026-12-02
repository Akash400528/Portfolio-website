import React, { useState } from 'react';
import { 
  Terminal, 
  Flame, 
  BrainCircuit, 
  CheckCircle2, 
  ArrowRight, 
  Layers
} from 'lucide-react';
import { dsaSectionData } from '../data/portfolioData';
import './DSASection.css';

const dsaTopics = [
  {
    topic: "Arrays & Strings",
    approach: "Two-pointer techniques, sliding window patterns, in-place modifications, and boundary verification in Java.",
    complexity: "O(n) Time / O(1) Space Focus"
  },
  {
    topic: "Linked Lists & Pointers",
    approach: "Pointer manipulation, cycle detection (Floyd's algorithm), reversing sub-lists, and node restructuring.",
    complexity: "Structural Mastery"
  },
  {
    topic: "Binary Trees & Hierarchies",
    approach: "Recursive & iterative tree traversals (DFS, BFS), level-order parsing, and divide-and-conquer logic.",
    complexity: "Recursive Problem Deconstruction"
  },
  {
    topic: "Searching & Sorting",
    approach: "Binary search variations, divide-and-conquer paradigms, merge mechanics, and asymptotic bounds analysis.",
    complexity: "Logarithmic Optimization"
  },
  {
    topic: "Java OOP Integration",
    approach: "Encapsulating algorithmic components into structured classes, clean method contracts, and modular interfaces.",
    complexity: "Clean Architecture"
  }
];

export default function DSASection() {
  const [selectedTopic, setSelectedTopic] = useState(0);

  return (
    <section id="dsa" className="section dsa-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Flame size={14} className="text-amber" />
            <span>Algorithmic Rigor</span>
          </div>
          <h2 className="section-title">
            LeetCode &amp; <span className="gradient-text">DSA Practice</span>
          </h2>
          <p className="section-subtitle">
            Cultivating daily discipline, systematic problem decomposition, and high-performance Java implementation.
          </p>
        </div>

        {/* Consistency Banner Card */}
        <div className="dsa-consistency-card glass-card">
          <div className="consistency-card-left">
            <div className="streak-badge-row">
              <span className="habit-indicator-dot" />
              <span className="streak-badge">Daily Engineering Discipline</span>
            </div>

            <h3 className="consistency-quote">
              "{dsaSectionData.quote}"
            </h3>

            <p className="consistency-desc">
              {dsaSectionData.philosophy}
            </p>

            <div className="consistency-tags">
              <span className="dsa-tag">Daily Consistency</span>
              <span className="dsa-tag">Java Implementations</span>
              <span className="dsa-tag">Algorithmic Fluency</span>
              <span className="dsa-tag">Speed Improvement</span>
            </div>
          </div>

          <div className="consistency-card-right">
            <div className="mindset-box">
              <div className="mindset-header">
                <BrainCircuit size={20} className="text-cyan" />
                <span className="mindset-title">Engineering Mindset</span>
              </div>
              <ul className="mindset-list">
                <li>
                  <CheckCircle2 size={16} className="text-emerald" />
                  <span>Iterative boundary-case analysis before coding.</span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="text-emerald" />
                  <span>Evaluating time and space tradeoffs systematically.</span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="text-emerald" />
                  <span>Translating abstract algorithmic logic into readable Java code.</span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="text-emerald" />
                  <span>Refining typing speed and syntax muscle memory daily.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Interactive Topic Explorer */}
        <div className="dsa-explorer-wrapper">
          <h3 className="explorer-heading">
            <Layers size={18} className="text-cyan" />
            <span>Core Problem-Solving Domains &amp; Java Patterns</span>
          </h3>

          <div className="dsa-explorer-layout">
            <div className="dsa-topic-tabs">
              {dsaTopics.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`dsa-tab-btn ${selectedTopic === idx ? 'active' : ''}`}
                  onClick={() => setSelectedTopic(idx)}
                >
                  <span className="tab-number">0{idx + 1}</span>
                  <span className="tab-name">{item.topic}</span>
                  <ArrowRight size={14} className="tab-arrow" />
                </button>
              ))}
            </div>

            <div className="dsa-topic-display glass-card">
              <div className="display-header">
                <span className="display-badge">Focus Area #{selectedTopic + 1}</span>
                <span className="display-complexity">{dsaTopics[selectedTopic].complexity}</span>
              </div>

              <h4 className="display-title">{dsaTopics[selectedTopic].topic}</h4>
              
              <div className="display-content-block">
                <span className="display-label">Implementation Strategy:</span>
                <p className="display-text">{dsaTopics[selectedTopic].approach}</p>
              </div>

              <div className="display-code-preview code-font">
                <div className="preview-top">
                  <Terminal size={13} />
                  <span>Java Approach Paradigm</span>
                </div>
                <div className="preview-body">
                  <code>
                    <span className="token-comment">// Akash V - Algorithmic Discipline</span><br />
                    <span className="token-keyword">public</span> Solution &#123;<br />
                    &nbsp;&nbsp;<span className="token-comment">// Focus on clean loops, invariants, and zero memory leaks</span><br />
                    &nbsp;&nbsp;<span className="token-keyword">public</span> void solvePattern() &#123; /* daily practice */ &#125;<br />
                    &#125;
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
