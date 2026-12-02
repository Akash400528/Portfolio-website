import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  User, 
  RotateCcw
} from 'lucide-react';
import './AIChatAssistant.css';

let nextMsgId = 100;
const getUniqueId = () => ++nextMsgId;
const getNowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const suggestedPrompts = [
  "What skills does Akash have?",
  "Tell me about Akash's RailCare project.",
  "What certifications has Akash completed?",
  "What internship did Akash complete?",
  "What programming languages does Akash know?",
  "How can I contact Akash?"
];

export default function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'assistant',
      text: "Hello! I'm Akash's AI Portfolio Assistant. Ask me anything about Akash's projects, Java expertise, certifications, internship experience, or contact details.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Intelligent matching engine based strictly on portfolio knowledge
  const generateAssistantResponse = (query) => {
    const q = query.toLowerCase();

    // 1. Skills & Technologies
    if (q.includes('skill') || q.includes('technology') || q.includes('stack') || q.includes('know')) {
      if (q.includes('language')) {
        return `Akash's programming languages are:
• Java (Core, OOP, Collections, Backend & Full-Stack Development)
• Python (Certified via Infosys Springboard)`;
      }
      return `Akash's technical competencies include:
• Programming: Java, Python
• Web Development: Full Stack Development with Java
• Core CS: Data Structures & Algorithms, Object-Oriented Programming (OOP)
• Problem Solving: Consistent daily practice on LeetCode, DSA practice, coding speed improvement
• Tools: Git, GitHub
• Applied Exposure: Exposure to building AI-powered applications, Experience deploying live projects.`;
    }

    // 2. RailCare & Main Project
    if (q.includes('railcare') || (q.includes('project') && !q.includes('mini'))) {
      return `About the RailCare Project:
• Title: RailCare – AI-Powered Complaint Management System for Railways
• Description: Built to streamline how railway passengers report issues and how complaints are tracked and resolved using AI automation.
• Key Achievements: Took the project from idea to deployment, designed system architecture, built complaint handling workflow, shipped a working publicly accessible version, and published full source code on GitHub.
• GitHub: https://github.com/Akash400528`;
    }

    // 3. Mini Projects
    if (q.includes('mini') || q.includes('calculator') || q.includes('guess') || q.includes('tic') || q.includes('console')) {
      return `Akash built small Java console projects to strengthen core logic, 2D arrays, control flow, and OOP fundamentals:
• Tic-Tac-Toe Game (2D array board evaluation, win condition detection & turn switching)
• Number Guessing Game (Interactive control flow & random generation)
• Calculator (Modular arithmetic evaluating operations)
• Java Console Utilities (Strengthening OOP and scanner input validation).`;
    }

    // 4. Certifications
    if (q.includes('certif') || q.includes('course') || q.includes('nptel') || q.includes('infosys') || q.includes('pega')) {
      return `Akash has completed 4 accredited certifications:
1. NPTEL Certification – Programming in Java (Proctored Score: 75%)
2. Python Certification – Infosys Springboard
3. NPTEL Certification – Cloud Computing
4. Pega National Internship Program – Pega in collaboration with SmartBridge`;
    }

    // 5. Internship Experience
    if (q.includes('intern') || q.includes('experience') || q.includes('job') || q.includes('work')) {
      return `Akash completed an internship in:
• Role: Full Stack Development (Java) & Data Structures and Algorithms – Intern
• Responsibilities:
  1. Built and maintained Java-based web applications end-to-end, from backend logic to front-end experience.
  2. Applied core DSA concepts to write efficient, well-structured code.
  3. Practiced the full development cycle: coding, testing, debugging, and deployment.`;
    }

    // 6. Contact Information
    if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach') || q.includes('hire') || q.includes('linkedin') || q.includes('github') || q.includes('location')) {
      return `You can reach Akash V directly through:
• Email: akashmohantn47@gmail.com
• Phone: +91 9361413161
• Location: Karur, Tamil Nadu
• GitHub: https://github.com/Akash400528
• LinkedIn: https://www.linkedin.com/in/akash-v-4555513a3/`;
    }

    // 7. Education & College
    if (q.includes('education') || q.includes('college') || q.includes('degree') || q.includes('study') || q.includes('university') || q.includes('vsb') || q.includes('10th') || q.includes('12th') || q.includes('percent') || q.includes('mark') || q.includes('school')) {
      return `Education details for Akash V:
• B.E. Computer Science and Engineering – V.S.B. Engineering College, Karur (2024 – 2028 | Currently 3rd Year)
• Higher Secondary (12th Standard) – Score: 85.6%
• Secondary School (10th Standard) – Score: 85%`;
    }

    // 8. LeetCode & DSA
    if (q.includes('leetcode') || q.includes('dsa') || q.includes('problem solving') || q.includes('coding habit')) {
      return `DSA Practice & LeetCode:
Akash maintains a consistent daily problem-solving habit on LeetCode to continuously sharpen DSA skills, focusing on Arrays, Strings, Linked Lists, Trees, and Object-Oriented problem solving in Java.`;
    }

    // 9. Strengths
    if (q.includes('strength') || q.includes('quality') || q.includes('trait')) {
      return `Akash's key strengths are:
1. Consistency (Daily LeetCode habit)
2. Quick learner
3. Problem-solving
4. Self-driven project execution (Took RailCare from concept to deployment)
5. Willingness to learn new technologies.`;
    }

    // 10. Achievements
    if (q.includes('achieve') || q.includes('milestone')) {
      return `Key Achievements:
1. Independently designed, built, and deployed RailCare, an AI-driven complaint management system, from concept to a live working product.
2. Completed an internship in Full Stack Development (Java) and DSA.
3. Maintains a consistent daily problem-solving habit on LeetCode.`;
    }

    // Default polite response strictly bounded by resume
    return `Akash V is a third-year Computer Science student at V.S.B. Engineering College, Karur, specializing in Java, Full Stack Development, and Data Structures & Algorithms. He built and deployed RailCare AI, completed a Java Full Stack internship, holds an NPTEL Java certification (75%), and practices LeetCode daily. 

Feel free to ask about his skills, projects, certifications, or how to contact him!`;
  };

  const handleSend = (textToSend) => {
    const query = textToSend || inputVal;
    if (!query.trim()) return;

    const userMessage = {
      id: getUniqueId(),
      sender: 'user',
      text: query,
      timestamp: getNowTime()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputVal('');
    setIsTyping(true);

    // Natural assistant delay
    setTimeout(() => {
      const replyText = generateAssistantResponse(query);
      const assistantMessage = {
        id: getUniqueId(),
        sender: 'assistant',
        text: replyText,
        timestamp: getNowTime()
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 450);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 1,
        sender: 'assistant',
        text: "Chat reset. How can I help you learn about Akash V's background or projects today?",
        timestamp: getNowTime()
      }
    ]);
  };

  return (
    <div className="ai-assistant-container">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          type="button"
          className="assistant-floating-btn"
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Assistant"
        >
          <div className="btn-icon-pulse">
            <Bot size={24} />
            <span className="assistant-dot-online" />
          </div>
          <span className="assistant-btn-label">Ask Akash's AI</span>
          <span className="assistant-badge">Live</span>
        </button>
      )}

      {/* Assistant Chat Window */}
      {isOpen && (
        <div className="assistant-window glass-card">
          {/* Header */}
          <div className="assistant-header">
            <div className="assistant-info">
              <div className="assistant-avatar">
                <Bot size={20} />
                <span className="online-indicator" />
              </div>
              <div>
                <h4 className="assistant-title">Portfolio AI Assistant</h4>
                <span className="assistant-status">Trained on Akash's Resume</span>
              </div>
            </div>

            <div className="assistant-header-actions">
              <button 
                type="button" 
                className="header-tool-btn" 
                onClick={handleResetChat} 
                title="Reset conversation"
              >
                <RotateCcw size={15} />
              </button>
              <button 
                type="button" 
                className="header-tool-btn" 
                onClick={() => setIsOpen(false)} 
                title="Close Assistant"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="assistant-messages-body">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`chat-bubble-row ${msg.sender === 'user' ? 'user-row' : 'assistant-row'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="bubble-avatar assistant-bubble-avatar">
                    <Bot size={14} />
                  </div>
                )}

                <div className={`chat-bubble ${msg.sender === 'user' ? 'user-bubble' : 'assistant-bubble'}`}>
                  <p className="bubble-text">{msg.text}</p>
                  <span className="bubble-time">{msg.timestamp}</span>
                </div>

                {msg.sender === 'user' && (
                  <div className="bubble-avatar user-bubble-avatar">
                    <User size={14} />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="chat-bubble-row assistant-row">
                <div className="bubble-avatar assistant-bubble-avatar">
                  <Bot size={14} />
                </div>
                <div className="chat-bubble assistant-bubble typing-bubble">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="assistant-prompts-bar">
            <span className="prompts-label">Suggested Inquiries:</span>
            <div className="prompts-scroll">
              {suggestedPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="prompt-chip"
                  onClick={() => handleSend(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Bar */}
          <form 
            className="assistant-input-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputVal);
            }}
          >
            <input
              type="text"
              className="assistant-input"
              placeholder="Ask about Akash's skills, projects, certifications..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
            />
            <button 
              type="submit" 
              className="assistant-send-btn"
              disabled={!inputVal.trim()}
              title="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
