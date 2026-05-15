import { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useResume } from '../context/ResumeContext';
import {
  getInitialQuestion, getNextQuestion, getTotalQuestions, generateResume
} from '../utils/interviewEngine';
import {
  HiOutlineSparkles, HiOutlinePaperAirplane, HiOutlineDocumentText,
  HiOutlineArrowRight, HiOutlineCheckCircle, HiOutlineLightBulb,
  HiOutlineDownload, HiOutlineEye, HiOutlineRefresh
} from 'react-icons/hi';
import './InterviewPage.css';

export default function InterviewPage() {
  const { setResumeData, setSkills } = useResume();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [profileType, setProfileType] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [resumeResult, setResumeResult] = useState(null);
  const [isComplete, setIsComplete] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);
  const hasInitialized = useRef(false);

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Start the interview (guarded against StrictMode double-mount)
  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;
    const initial = getInitialQuestion();
    setCurrentQuestion(initial);
    addBotMessage(initial.text, initial.options || null);
  }, []);

  const addBotMessage = useCallback((text, options = null) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', text, options, timestamp: Date.now() }]);
      setIsTyping(false);
    }, 600 + Math.random() * 400);
  }, []);

  const addUserMessage = useCallback((text) => {
    setMessages(prev => [...prev, { role: 'user', text, timestamp: Date.now() }]);
  }, []);

  const handleOptionSelect = (option) => {
    addUserMessage(option);
    processAnswer(option);
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    addUserMessage(text);
    setInput('');
    processAnswer(text);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const processAnswer = (answer) => {
    if (!profileType) {
      // First answer: profile type selection
      setProfileType(answer);
      setAnswers(prev => ({ ...prev, profileType: answer }));

      // Send acknowledging message + first question
      const total = getTotalQuestions(answer);
      const ack = `Got it — you're ${answer === 'Student' || answer === 'Fresher / Recent Graduate' ? 'a' : 'an'} ${answer.toLowerCase()}. I'll tailor the questions for your profile.\n\nThis will take about ${total} questions. Let's begin.`;

      setIsTyping(true);
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'bot', text: ack, timestamp: Date.now() }]);
        setIsTyping(false);

        // Ask first real question
        const nextQ = getNextQuestion(answer, 0);
        if (nextQ) {
          setCurrentQuestion(nextQ);
          setQuestionIndex(0);
          setTimeout(() => addBotMessage(nextQ.text, nextQ.options || null), 800);
        }
      }, 700);
      return;
    }

    // Store answer
    const field = currentQuestion?.field;
    if (field) {
      setAnswers(prev => ({ ...prev, [field]: answer }));
    }

    // Move to next question
    const nextIdx = questionIndex + 1;
    const total = getTotalQuestions(profileType);

    if (nextIdx >= total) {
      // Interview complete — generate resume
      const finalAnswers = { ...answers, [field]: answer };
      setIsTyping(true);
      setTimeout(() => {
        const ack = "Excellent — I have everything I need. Let me build your resume now...";
        setMessages(prev => [...prev, { role: 'bot', text: ack, timestamp: Date.now() }]);
        setIsTyping(false);

        setTimeout(() => {
          const result = generateResume(finalAnswers, profileType);
          setResumeResult(result);
          setIsComplete(true);

          // Push data into ResumeContext so user can go to Preview / Builder
          pushToResumeContext(result);

          addBotMessage("✅ Your resume is ready! Scroll down to see it. You can also go to the Preview page for a formatted view or download it as PDF.");
        }, 1500);
      }, 800);
      return;
    }

    // Ask next question
    const nextQ = getNextQuestion(profileType, nextIdx);
    if (nextQ) {
      setCurrentQuestion(nextQ);
      setQuestionIndex(nextIdx);
      addBotMessage(nextQ.text, nextQ.options || null);
    }
  };

  const pushToResumeContext = (result) => {
    setResumeData(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        fullName: result.name || prev.personal.fullName,
        title: result.title || prev.personal.title,
        email: result.email || prev.personal.email,
        location: result.location || prev.personal.location,
        summary: result.summary || prev.personal.summary,
      },
    }));
    if (result.skills.length > 0) {
      setSkills(result.skills);
    }
  };

  const resetInterview = () => {
    setMessages([]);
    setProfileType(null);
    setQuestionIndex(0);
    setAnswers({});
    setCurrentQuestion(null);
    setResumeResult(null);
    setIsComplete(false);
    const initial = getInitialQuestion();
    setCurrentQuestion(initial);
    addBotMessage(initial.text, initial.options || null);
  };

  const progress = profileType
    ? Math.round(((questionIndex + (isComplete ? 1 : 0)) / getTotalQuestions(profileType)) * 100)
    : 0;

  return (
    <div className="interview-page">
      {/* Header */}
      <div className="interview-header">
        <div className="container-wide interview-header__inner">
          <div className="interview-header__left">
            <div className="interview-header__icon">
              <HiOutlineSparkles />
            </div>
            <div>
              <h1 className="interview-header__title">AI Interview Mode</h1>
              <p className="interview-header__subtitle">
                {isComplete ? 'Resume generated!' : 'Answer questions to build your resume'}
              </p>
            </div>
          </div>
          <div className="interview-header__right">
            {profileType && (
              <div className="interview-progress">
                <div className="interview-progress__bar">
                  <motion.div
                    className="interview-progress__fill"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
                <span className="interview-progress__text">{progress}%</span>
              </div>
            )}
            <button className="btn btn-ghost btn-sm" onClick={resetInterview} id="reset-interview">
              <HiOutlineRefresh /> Restart
            </button>
          </div>
        </div>
      </div>

      <div className="interview-body container-wide">
        {/* Chat Area */}
        <div className="chat-area">
          <div className="chat-messages">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={msg.timestamp + i}
                  className={`chat-message chat-message--${msg.role}`}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {msg.role === 'bot' && (
                    <div className="chat-message__avatar chat-message__avatar--bot">
                      <HiOutlineSparkles />
                    </div>
                  )}
                  <div className={`chat-message__bubble chat-message__bubble--${msg.role}`}>
                    <p className="chat-message__text">{msg.text}</p>
                    {msg.options && (
                      <div className="chat-options">
                        {msg.options.map((opt, j) => (
                          <button
                            key={j}
                            className="chat-option-btn"
                            onClick={() => handleOptionSelect(opt)}
                            disabled={i < messages.length - 1}
                            id={`option-${j}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {msg.role === 'user' && (
                    <div className="chat-message__avatar chat-message__avatar--user">
                      {answers['personal.fullName']?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <motion.div
                className="chat-message chat-message--bot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="chat-message__avatar chat-message__avatar--bot">
                  <HiOutlineSparkles />
                </div>
                <div className="chat-message__bubble chat-message__bubble--bot">
                  <div className="typing-indicator">
                    <span /><span /><span />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Area */}
          {!isComplete && (
            <div className="chat-input-area">
              <div className="chat-input-wrapper">
                <textarea
                  ref={inputRef}
                  className="chat-input"
                  placeholder="Type your answer..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={1}
                  id="chat-input"
                />
                <button
                  className="chat-send-btn"
                  onClick={handleSend}
                  disabled={!input.trim()}
                  id="chat-send"
                >
                  <HiOutlinePaperAirplane />
                </button>
              </div>
              <p className="chat-input-hint">Press Enter to send, Shift+Enter for new line</p>
            </div>
          )}
        </div>

        {/* Resume Result */}
        <AnimatePresence>
          {resumeResult && (
            <motion.div
              className="interview-result"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="interview-result__header">
                <h2>
                  <HiOutlineDocumentText /> Your Generated Resume
                </h2>
                <div className="interview-result__actions">
                  <Link to="/preview" className="btn btn-primary btn-sm" id="goto-preview">
                    <HiOutlineEye /> Preview & Download
                  </Link>
                  <Link to="/builder" className="btn btn-secondary btn-sm" id="goto-builder">
                    Edit in Builder
                  </Link>
                </div>
              </div>

              {/* Resume Content */}
              <div className="resume-output glass-card">
                {/* Header */}
                <div className="resume-output__header">
                  <h1 className="resume-output__name">{resumeResult.name}</h1>
                  <p className="resume-output__title">{resumeResult.title}</p>
                  <div className="resume-output__contact">
                    {resumeResult.email && <span>{resumeResult.email}</span>}
                    {resumeResult.location && <span>{resumeResult.location}</span>}
                  </div>
                </div>

                {/* Summary */}
                <div className="resume-output__section">
                  <h3 className="resume-output__section-title">Professional Summary</h3>
                  <p>{resumeResult.summary}</p>
                </div>

                {/* Education */}
                {resumeResult.education && (
                  <div className="resume-output__section">
                    <h3 className="resume-output__section-title">Education</h3>
                    <p>{resumeResult.education}</p>
                    {resumeResult.educationExtra && <p>{resumeResult.educationExtra}</p>}
                  </div>
                )}

                {/* Experience */}
                {resumeResult.experience.length > 0 && (
                  <div className="resume-output__section">
                    <h3 className="resume-output__section-title">Experience</h3>
                    <ul className="resume-output__bullets">
                      {resumeResult.experience.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Skills */}
                {resumeResult.skills.length > 0 && (
                  <div className="resume-output__section">
                    <h3 className="resume-output__section-title">Skills</h3>
                    <div className="resume-output__skills">
                      {resumeResult.skills.map((skill, i) => (
                        <span key={i} className="resume-output__skill">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects */}
                {resumeResult.projects.length > 0 && (
                  <div className="resume-output__section">
                    <h3 className="resume-output__section-title">Projects</h3>
                    <ul className="resume-output__bullets">
                      {resumeResult.projects.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Publications */}
                {resumeResult.publications && (
                  <div className="resume-output__section">
                    <h3 className="resume-output__section-title">Publications</h3>
                    <p>{resumeResult.publications}</p>
                  </div>
                )}

                {/* Certifications */}
                {resumeResult.certifications && (
                  <div className="resume-output__section">
                    <h3 className="resume-output__section-title">Certifications</h3>
                    <p>{resumeResult.certifications}</p>
                  </div>
                )}

                {/* Achievements */}
                {resumeResult.achievements && (
                  <div className="resume-output__section">
                    <h3 className="resume-output__section-title">Achievements</h3>
                    <p>{resumeResult.achievements}</p>
                  </div>
                )}
              </div>

              {/* AI Suggestions */}
              {resumeResult.suggestions.length > 0 && (
                <div className="interview-suggestions glass-card">
                  <h3 className="interview-suggestions__title">
                    <HiOutlineLightBulb /> AI Suggestions to Strengthen Your Resume
                  </h3>
                  <ul className="interview-suggestions__list">
                    {resumeResult.suggestions.map((s, i) => (
                      <li key={i}>
                        <HiOutlineCheckCircle className="suggestion-icon" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
