import React, { useState } from 'react';
import { 
  FolderGit2, 
  CheckCircle2, 
  Sparkles, 
  Terminal, 
  Cpu, 
  Code2, 
  Play, 
  Info,
  X
} from 'lucide-react';
import { Github } from './BrandIcons';
import { featuredProject, miniProjects } from '../data/portfolioData';
import './Projects.css';

export default function Projects() {
  const [activeMiniModal, setActiveMiniModal] = useState(null);
  const [simGameTarget, setSimGameTarget] = useState(null);
  const [simGuessInput, setSimGuessInput] = useState('');
  const [simGameMessages, setSimGameMessages] = useState([]);
  const [simCalcExpr, setSimCalcExpr] = useState('');
  const [simCalcOutput, setSimCalcOutput] = useState('');

  // Tic-Tac-Toe Game Simulator
  const [ticBoard, setTicBoard] = useState(Array(9).fill(null));
  const [ticTurn, setTicTurn] = useState('X');
  const [ticWinner, setTicWinner] = useState(null);
  const [ticWinningLine, setTicWinningLine] = useState([]);

  const checkTicWinner = (board) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line: [a, b, c] };
      }
    }
    if (board.every((cell) => cell !== null)) {
      return { winner: 'Draw', line: [] };
    }
    return null;
  };

  const handleTicSquareClick = (index) => {
    if (ticBoard[index] || ticWinner) return;

    const newBoard = [...ticBoard];
    newBoard[index] = ticTurn;
    setTicBoard(newBoard);

    const winResult = checkTicWinner(newBoard);
    if (winResult) {
      setTicWinner(winResult.winner);
      setTicWinningLine(winResult.line);
    } else {
      setTicTurn(ticTurn === 'X' ? 'O' : 'X');
    }
  };

  const resetTicGame = () => {
    setTicBoard(Array(9).fill(null));
    setTicTurn('X');
    setTicWinner(null);
    setTicWinningLine([]);
  };

  // Number Guessing Game Simulator
  const startNumberGame = () => {
    const target = Math.floor(Math.random() * 50) + 1;
    setSimGameTarget(target);
    setSimGuessInput('');
    setSimGameMessages([
      "=== Java Number Guessing Game Console ===",
      "System generated a random integer between 1 and 50.",
      "Enter your guess in the field below:"
    ]);
  };

  const handleMakeGuess = (e) => {
    e.preventDefault();
    const guess = parseInt(simGuessInput, 10);
    if (isNaN(guess)) return;

    if (!simGameTarget) {
      startNumberGame();
      return;
    }

    let feedback = "";
    if (guess === simGameTarget) {
      feedback = `✓ Correct! You guessed ${guess}! You mastered control flow!`;
    } else if (guess < simGameTarget) {
      feedback = `▲ Too Low! Try a higher number than ${guess}.`;
    } else {
      feedback = `▼ Too High! Try a lower number than ${guess}.`;
    }

    setSimGameMessages((prev) => [...prev, `> Guess: ${guess}`, feedback]);
    setSimGuessInput('');
  };

  // Calculator Simulator
  const handleCalcClick = (val) => {
    if (val === 'C') {
      setSimCalcExpr('');
      setSimCalcOutput('');
    } else if (val === '=') {
      try {
        // Safe arithmetic eval for basic math
        const sanitized = simCalcExpr.replace(/[^0-9+\-*/.]/g, '');
        // eslint-disable-next-line no-eval
        const result = Function(`'use strict'; return (${sanitized})`)();
        setSimCalcOutput(String(result));
      } catch {
        setSimCalcOutput("Error: Invalid Expression");
      }
    } else {
      setSimCalcExpr((prev) => prev + val);
    }
  };

  const openMiniModal = (proj) => {
    setActiveMiniModal(proj);
    if (proj.title === "Tic-Tac-Toe Game") {
      resetTicGame();
    } else if (proj.title === "Number Guessing Game") {
      startNumberGame();
    }
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <FolderGit2 size={14} />
            <span>Featured Software</span>
          </div>
          <h2 className="section-title">
            Featured &amp; <span className="gradient-text">Live Projects</span>
          </h2>
          <p className="section-subtitle">
            Demonstrating production delivery: from full-stack architectural design and AI system workflows to foundational algorithmic utilities.
          </p>
        </div>

        {/* ==============================================================
            FEATURED PROJECT: RailCare
           ============================================================== */}
        <div className="featured-project-container glass-card">
          <div className="featured-badge-ribbon">
            <Sparkles size={14} />
            <span>{featuredProject.badge}</span>
          </div>

          <div className="featured-grid">
            {/* Visual Area */}
            <div className="featured-image-wrapper">
              <div className="image-frame">
                <img 
                  src={featuredProject.image} 
                  alt="RailCare AI Dashboard Preview" 
                  className="featured-image"
                />
                <div className="image-overlay-glow" />
                <div className="image-meta-pill">
                  <span className="live-status-dot" />
                  <span>Publicly Accessible System</span>
                </div>
              </div>

              {/* Architecture Workflow Highlights */}
              <div className="architecture-strip">
                <div className="arch-step">
                  <span className="arch-num">1</span>
                  <span>Passenger Grievance Intake</span>
                </div>
                <div className="arch-arrow">→</div>
                <div className="arch-step">
                  <span className="arch-num">2</span>
                  <span>AI Categorization Engine</span>
                </div>
                <div className="arch-arrow">→</div>
                <div className="arch-step">
                  <span className="arch-num">3</span>
                  <span>Live Resolution Tracking</span>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="featured-details">
              <span className="featured-label">Public Sector AI Innovation</span>
              <h3 className="featured-title">{featuredProject.title}</h3>
              <p className="featured-headline">{featuredProject.headline}</p>

              <p className="featured-desc">
                {featuredProject.description}
              </p>

              {/* Key Achievements */}
              <div className="featured-achievements-block">
                <h4 className="achievements-title">Key Project Milestones:</h4>
                <ul className="achievements-list">
                  {featuredProject.achievements.map((item, idx) => (
                    <li key={idx} className="achievement-item">
                      <CheckCircle2 size={16} className="achieve-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies Used */}
              <div className="featured-tech-block">
                <span className="tech-title">Core Technology Stack:</span>
                <div className="featured-tech-tags">
                  {featuredProject.tech.map((t, idx) => (
                    <span key={idx} className="tech-badge">{t}</span>
                  ))}
                </div>
              </div>

              {/* Links and Action Buttons */}
              <div className="featured-actions">
                <a 
                  href={featuredProject.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-primary"
                >
                  <Github size={18} />
                  <span>View Source on GitHub</span>
                </a>

                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => openMiniModal({
                    title: "RailCare Architecture & Deployment Notes",
                    type: "System Overview",
                    description: featuredProject.description,
                    concepts: featuredProject.tech,
                    details: "RailCare was engineered from initial conception to public deployment. Source code is published on GitHub. The system processes railway passenger grievances, leverages automated AI classification, routes complaints to relevant divisions, and provides transparent status tracking."
                  })}
                >
                  <Info size={17} />
                  <span>Deployment Details</span>
                </button>
              </div>

              <div className="deployed-note-bar">
                <span className="note-dot" />
                <span className="note-text">{featuredProject.liveNotes}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ==============================================================
            MINI PROJECTS SECTION
           ============================================================== */}
        <div className="mini-projects-wrapper">
          <div className="mini-projects-header">
            <div>
              <h3 className="mini-section-title">
                Console &amp; <span className="gradient-text">Foundational Java Projects</span>
              </h3>
              <p className="mini-section-desc">
                Built small Java console projects, including a Number Guessing Game and a Calculator, to strengthen core logic, control flow, and OOP fundamentals.
              </p>
            </div>
          </div>

          <div className="mini-projects-grid">
            {miniProjects.map((mini, idx) => (
              <div key={idx} className="mini-project-card glass-card">
                <div className="mini-card-top">
                  <div className="mini-icon-box">
                    {idx === 0 ? <Terminal size={22} /> : idx === 1 ? <Cpu size={22} /> : <Code2 size={22} />}
                  </div>
                  <span className="mini-type-badge">{mini.type}</span>
                </div>

                <h4 className="mini-title">{mini.title}</h4>
                <p className="mini-desc">{mini.description}</p>

                <div className="mini-concepts">
                  {mini.concepts.slice(0, 3).map((concept, cIdx) => (
                    <span key={cIdx} className="concept-pill">{concept}</span>
                  ))}
                </div>

                <div className="mini-card-footer">
                  <button 
                    type="button" 
                    className="btn btn-sm btn-outline-purple w-full mini-interactive-btn"
                    onClick={() => openMiniModal(mini)}
                  >
                    <Play size={14} />
                    <span>{idx < 3 ? "Launch Interactive Preview" : "Explore Details"}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal for Mini Project Simulator / Details */}
        {activeMiniModal && (
          <div className="modal-overlay" onClick={() => setActiveMiniModal(null)}>
            <div className="modal-content mini-modal-box" onClick={(e) => e.stopPropagation()}>
              <div className="mini-modal-header">
                <div>
                  <span className="modal-category">{activeMiniModal.type}</span>
                  <h3 className="modal-title">{activeMiniModal.title}</h3>
                </div>
                <button 
                  type="button" 
                  className="modal-close-btn" 
                  onClick={() => setActiveMiniModal(null)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mini-modal-body">
                <p className="modal-desc-text">{activeMiniModal.description}</p>

                {/* Interactive Simulator: Tic-Tac-Toe Game */}
                {activeMiniModal.title === "Tic-Tac-Toe Game" && (
                  <div className="interactive-tictactoe-box">
                    <div className="tictactoe-header code-font">
                      <div className="tictactoe-status">
                        {ticWinner === 'Draw' ? (
                          <span className="status-draw">Game Over: It's a Draw!</span>
                        ) : ticWinner ? (
                          <span className="status-win">🎉 Player {ticWinner} Wins!</span>
                        ) : (
                          <span>Current Move: <strong className={ticTurn === 'X' ? 'turn-x' : 'turn-o'}>Player {ticTurn}</strong></span>
                        )}
                      </div>
                      <button type="button" className="sim-reset-btn" onClick={resetTicGame}>
                        Restart Board
                      </button>
                    </div>

                    <div className="tictactoe-board-grid">
                      {ticBoard.map((val, bIdx) => {
                        const isWinningCell = ticWinningLine.includes(bIdx);
                        return (
                          <button
                            key={bIdx}
                            type="button"
                            className={`tictactoe-cell code-font ${val ? `cell-${val.toLowerCase()}` : ''} ${isWinningCell ? 'cell-winner' : ''}`}
                            onClick={() => handleTicSquareClick(bIdx)}
                            disabled={Boolean(val) || Boolean(ticWinner)}
                            aria-label={`Square ${bIdx + 1}`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>

                    <div className="tictactoe-jvm-bar code-font">
                      <span>Java 2D Array Matrix: board[row][col] state evaluation with win check</span>
                    </div>
                  </div>
                )}

                {/* Interactive Simulator: Number Guessing Game */}
                {activeMiniModal.title === "Number Guessing Game" && (
                  <div className="interactive-simulator-box">
                    <div className="sim-terminal-bar code-font">
                      <span>Java JVM: NumberGuessingGame.java</span>
                      <button type="button" className="sim-reset-btn" onClick={startNumberGame}>Restart Game</button>
                    </div>
                    <div className="sim-terminal-screen code-font">
                      {simGameMessages.map((msg, mIdx) => (
                        <div key={mIdx} className="sim-screen-line">{msg}</div>
                      ))}
                    </div>
                    <form onSubmit={handleMakeGuess} className="sim-input-row">
                      <input 
                        type="number" 
                        min="1" 
                        max="50"
                        className="sim-input code-font" 
                        placeholder="Enter integer (1-50)..."
                        value={simGuessInput}
                        onChange={(e) => setSimGuessInput(e.target.value)}
                        autoFocus
                      />
                      <button type="submit" className="btn btn-sm btn-primary">
                        Submit Guess
                      </button>
                    </form>
                  </div>
                )}

                {/* Interactive Simulator: Calculator */}
                {activeMiniModal.title === "Calculator" && (
                  <div className="interactive-calculator-box">
                    <div className="calc-screen code-font">
                      <div className="calc-expr">{simCalcExpr || "0"}</div>
                      <div className="calc-output">{simCalcOutput ? `= ${simCalcOutput}` : ""}</div>
                    </div>
                    <div className="calc-keypad">
                      {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', 'C', '+'].map((btn) => (
                        <button 
                          key={btn} 
                          type="button" 
                          className={`calc-btn ${btn === 'C' ? 'calc-btn-clear' : ''}`}
                          onClick={() => handleCalcClick(btn)}
                        >
                          {btn}
                        </button>
                      ))}
                      <button 
                        type="button" 
                        className="calc-btn calc-btn-equals" 
                        onClick={() => handleCalcClick('=')}
                      >
                        =
                      </button>
                    </div>
                  </div>
                )}

                <div className="modal-concepts-block">
                  <h5 className="modal-block-heading">Core Engineering Principles Demonstrated:</h5>
                  <div className="modal-concepts-tags">
                    {activeMiniModal.concepts.map((c, i) => (
                      <span key={i} className="concept-pill">{c}</span>
                    ))}
                  </div>
                </div>

                <div className="modal-source-ref">
                  <Github size={16} />
                  <span>Source code &amp; repositories accessible at </span>
                  <a href="https://github.com/Akash400528" target="_blank" rel="noopener noreferrer" className="inline-link">
                    github.com/Akash400528
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
