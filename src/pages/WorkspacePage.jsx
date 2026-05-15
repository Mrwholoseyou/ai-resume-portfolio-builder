import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useResume } from '../context/ResumeContext';
import {
  getInitialQuestion, getNextQuestion, getTotalQuestions, generateResume,
  profileFlows
} from '../utils/interviewEngine';
import {
  HiOutlineSparkles, HiOutlineUser, HiOutlineAcademicCap,
  HiOutlineBriefcase, HiOutlineLightningBolt, HiOutlineCode,
  HiOutlineBadgeCheck, HiOutlineStar, HiOutlineDocumentText,
  HiOutlineDownload, HiOutlineEye, HiOutlineArrowRight,
  HiOutlineArrowLeft, HiOutlineRefresh, HiOutlineMail,
  HiOutlinePhone, HiOutlineLocationMarker, HiOutlineLink,
  HiOutlineTemplate, HiOutlineCheckCircle, HiOutlineLightBulb,
  HiOutlineChevronRight
} from 'react-icons/hi';
import './WorkspacePage.css';

/* ── Section metadata ──────────────────────────── */
const sectionMeta = [
  { id: 'personal', label: 'Personal', icon: HiOutlineUser },
  { id: 'education', label: 'Education', icon: HiOutlineAcademicCap },
  { id: 'experience', label: 'Experience', icon: HiOutlineBriefcase },
  { id: 'skills', label: 'Skills', icon: HiOutlineLightningBolt },
  { id: 'projects', label: 'Projects', icon: HiOutlineCode },
  { id: 'extras', label: 'Extras', icon: HiOutlineBadgeCheck },
  { id: 'summary', label: 'Summary', icon: HiOutlineSparkles },
];

const questionToSection = {
  fullName: 'personal', title: 'personal', email: 'personal', location: 'personal',
  education: 'education', educationMore: 'education',
  experienceOverview: 'experience', industryRole: 'experience', industryTools: 'experience',
  industryImpact: 'experience', industryTeam: 'experience',
  researchArea: 'experience', researchTechniques: 'experience', researchOutput: 'experience',
  researchImpact: 'experience', internship: 'experience', academicProject: 'experience',
  phdMotivation: 'experience', publications: 'experience', moreExperience: 'experience',
  technicalSkills: 'skills', softSkills: 'skills',
  projects: 'projects', moreProjects: 'projects',
  certifications: 'extras', achievements: 'extras',
  careerGoal: 'summary',
};

const templates = [
  { id: 'modern', name: 'Modern' },
  { id: 'classic', name: 'Classic' },
  { id: 'minimal', name: 'Minimal' },
];

/* ── Workspace Page ────────────────────────────── */
export default function WorkspacePage() {
  const { setResumeData, setSkills, selectedTemplate, setSelectedTemplate } = useResume();

  // Interview state
  const [profileType, setProfileType] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [answers, setAnswers] = useState({});
  const [input, setInput] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [resumeResult, setResumeResult] = useState(null);

  // UI state
  const [mobileTab, setMobileTab] = useState('interview'); // 'interview' | 'preview'
  const [activePreviewSection, setActivePreviewSection] = useState('personal');
  const [suggestions, setSuggestions] = useState([]);
  const inputRef = useRef(null);
  const hasInit = useRef(false);

  // Init
  useEffect(() => {
    if (hasInit.current) return;
    hasInit.current = true;
    setCurrentQuestion(getInitialQuestion());
  }, []);

  // Focus input after question changes
  useEffect(() => {
    if (currentQuestion && !currentQuestion.options) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [currentQuestion]);

  /* ── Current section ── */
  const getCurrentSectionId = () => {
    if (!profileType || !currentQuestion) return 'personal';
    const flow = profileFlows[profileType];
    if (!flow) return 'personal';
    const qId = flow[questionIndex];
    return questionToSection[qId] || 'personal';
  };

  const getCompletedSections = () => {
    if (!profileType) return new Set();
    const flow = profileFlows[profileType];
    const completed = new Set();
    for (let i = 0; i < questionIndex; i++) {
      const sec = questionToSection[flow[i]];
      if (sec) completed.add(sec);
    }
    return completed;
  };

  /* ── Answer processing ── */
  const handleOptionSelect = (option) => {
    setProfileType(option);
    setAnswers({ profileType: option });
    const nextQ = getNextQuestion(option, 0);
    if (nextQ) {
      setCurrentQuestion(nextQ);
      setQuestionIndex(0);
    }
  };

  const handleSubmit = () => {
    const text = input.trim();
    if (!text) return;
    processAnswer(text);
    setInput('');
  };

  const handleSkip = () => {
    processAnswer('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const processAnswer = (answer) => {
    const field = currentQuestion?.field;
    const newAnswers = { ...answers, [field]: answer };
    setAnswers(newAnswers);

    // Update active preview section
    const currentSec = getCurrentSectionId();
    setActivePreviewSection(currentSec);

    // Move to next question
    const nextIdx = questionIndex + 1;
    const total = getTotalQuestions(profileType);

    if (nextIdx >= total) {
      // Interview complete
      const result = generateResume(newAnswers, profileType);
      setResumeResult(result);
      setIsComplete(true);
      pushToResumeContext(result);
      setSuggestions(result.suggestions || []);
      return;
    }

    const nextQ = getNextQuestion(profileType, nextIdx);
    if (nextQ) {
      setCurrentQuestion(nextQ);
      setQuestionIndex(nextIdx);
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
    setProfileType(null);
    setQuestionIndex(0);
    setAnswers({});
    setInput('');
    setIsComplete(false);
    setResumeResult(null);
    setSuggestions([]);
    setCurrentQuestion(getInitialQuestion());
    hasInit.current = true;
  };

  /* ── Progress ── */
  const progress = profileType
    ? Math.round(((questionIndex + (isComplete ? 1 : 0)) / getTotalQuestions(profileType)) * 100)
    : 0;

  const currentSectionId = getCurrentSectionId();
  const completedSections = getCompletedSections();

  /* ── Preview data from answers ── */
  const previewData = {
    fullName: answers['personal.fullName'] || '',
    title: answers['personal.title'] || '',
    email: answers['personal.email'] || '',
    location: answers['personal.location'] || '',
    summary: resumeResult?.summary || '',
    education: answers['education'] || '',
    educationExtra: answers['educationExtra'] || '',
    experience: [],
    skills: (answers['technicalSkills'] || '').split(/[,;]/).map(s => s.trim()).filter(Boolean),
    softSkills: (answers['softSkills'] || '').split(/[,;]/).map(s => s.trim()).filter(Boolean),
    projects: answers['projects'] || '',
    certifications: answers['certifications'] || '',
    achievements: answers['achievements'] || '',
    researchArea: answers['researchArea'] || '',
    publications: answers['publications'] || '',
  };

  // Build experience entries
  const expFields = ['experience', 'industryRole', 'industryImpact', 'researchArea', 'researchTechniques', 'researchOutput', 'researchImpact', 'internship', 'academicProject'];
  expFields.forEach(f => {
    const val = answers[f];
    if (val && val.toLowerCase() !== 'no' && val.trim().length > 3) {
      previewData.experience.push(val);
    }
  });

  return (
    <div className="workspace">
      {/* ── Header ── */}
      <div className="ws-header">
        <div className="ws-header__inner">
          <div className="ws-header__left">
            <Link to="/" className="ws-header__back">
              <HiOutlineArrowLeft />
            </Link>
            <div className="ws-header__title-group">
              <h1 className="ws-header__title">
                <HiOutlineSparkles className="ws-header__icon" />
                AI Workspace
              </h1>
              <span className="ws-header__subtitle">
                {isComplete ? 'Resume ready' : profileType ? `Building your resume` : 'Select your profile'}
              </span>
            </div>
          </div>

          {profileType && (
            <div className="ws-header__center">
              <div className="ws-progress">
                {sectionMeta.map((sec) => {
                  const Icon = sec.icon;
                  const isActive = sec.id === currentSectionId;
                  const isDone = completedSections.has(sec.id);
                  return (
                    <div
                      key={sec.id}
                      className={`ws-progress__step ${isActive ? 'ws-progress__step--active' : ''} ${isDone ? 'ws-progress__step--done' : ''}`}
                      title={sec.label}
                    >
                      <div className="ws-progress__dot">
                        {isDone ? <HiOutlineCheckCircle /> : <Icon />}
                      </div>
                      <span className="ws-progress__label">{sec.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="ws-header__right">
            {profileType && (
              <span className="ws-header__progress-text">{progress}%</span>
            )}
            <button className="ws-header__btn" onClick={resetInterview} title="Restart">
              <HiOutlineRefresh />
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Tab Switcher ── */}
      {profileType && (
        <div className="ws-mobile-tabs">
          <button
            className={`ws-mobile-tab ${mobileTab === 'interview' ? 'ws-mobile-tab--active' : ''}`}
            onClick={() => setMobileTab('interview')}
          >
            <HiOutlineSparkles /> Interview
          </button>
          <button
            className={`ws-mobile-tab ${mobileTab === 'preview' ? 'ws-mobile-tab--active' : ''}`}
            onClick={() => setMobileTab('preview')}
          >
            <HiOutlineEye /> Preview
          </button>
        </div>
      )}

      {/* ── Body ── */}
      <div className="ws-body">
        {/* ── Left Panel: Interview ── */}
        <div className={`ws-panel ws-panel--interview ${mobileTab !== 'interview' ? 'ws-panel--mobile-hidden' : ''}`}>
          <div className="ws-panel__scroll">
            <AnimatePresence mode="wait">
              {!profileType ? (
                /* ── Profile Selection ── */
                <motion.div
                  key="profile-select"
                  className="ws-card ws-card--profile"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="ws-card__icon-wrap">
                    <HiOutlineSparkles />
                  </div>
                  <h2 className="ws-card__heading">Let's build your resume</h2>
                  <p className="ws-card__subtext">
                    I'll ask targeted questions based on your background and generate a professional, competitive resume.
                  </p>
                  <div className="ws-profile-grid">
                    {currentQuestion?.options?.map((opt, i) => (
                      <button
                        key={i}
                        className="ws-profile-btn"
                        onClick={() => handleOptionSelect(opt)}
                        id={`profile-${i}`}
                      >
                        <span className="ws-profile-btn__label">{opt}</span>
                        <HiOutlineChevronRight className="ws-profile-btn__arrow" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : isComplete ? (
                /* ── Complete State ── */
                <motion.div
                  key="complete"
                  className="ws-card ws-card--complete"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="ws-complete-icon">
                    <HiOutlineCheckCircle />
                  </div>
                  <h2 className="ws-card__heading">Your resume is ready</h2>
                  <p className="ws-card__subtext">
                    Review the preview on the right, then download as PDF or view your portfolio.
                  </p>
                  <div className="ws-complete-actions">
                    <Link to="/preview" className="btn btn-primary" id="ws-goto-preview">
                      <HiOutlineDownload /> Download PDF
                    </Link>
                    <Link to="/portfolio" className="btn btn-secondary" id="ws-goto-portfolio">
                      <HiOutlineEye /> View Portfolio
                    </Link>
                    <Link to="/builder" className="btn btn-ghost" id="ws-goto-builder">
                      Edit in Builder <HiOutlineArrowRight />
                    </Link>
                  </div>

                  {/* AI Suggestions */}
                  {suggestions.length > 0 && (
                    <div className="ws-suggestions">
                      <h3 className="ws-suggestions__title">
                        <HiOutlineLightBulb /> Ways to strengthen your resume
                      </h3>
                      {suggestions.map((s, i) => (
                        <div key={i} className="ws-suggestion-item">
                          <HiOutlineCheckCircle className="ws-suggestion-item__icon" />
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ) : (
                /* ── Question Card ── */
                <motion.div
                  key={`q-${questionIndex}`}
                  className="ws-card ws-card--question"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35 }}
                >
                  {/* Section badge */}
                  <div className="ws-question__section-badge">
                    {(() => {
                      const sec = sectionMeta.find(s => s.id === currentSectionId);
                      const Icon = sec?.icon || HiOutlineSparkles;
                      return <><Icon /> {sec?.label || 'Details'}</>;
                    })()}
                  </div>

                  {/* Question */}
                  <h2 className="ws-question__text">{currentQuestion?.text}</h2>

                  {/* Progress within section */}
                  <div className="ws-question__step-info">
                    Question {questionIndex + 1} of {getTotalQuestions(profileType)}
                  </div>

                  {/* Answer input */}
                  <div className="ws-answer">
                    <textarea
                      ref={inputRef}
                      className="ws-answer__input"
                      placeholder="Type your answer here..."
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      rows={3}
                      id="ws-answer-input"
                    />
                    <div className="ws-answer__actions">
                      <button
                        className="btn btn-primary"
                        onClick={handleSubmit}
                        disabled={!input.trim()}
                        id="ws-submit"
                      >
                        Continue <HiOutlineArrowRight />
                      </button>
                      <button className="btn btn-ghost btn-sm" onClick={handleSkip} id="ws-skip">
                        Skip
                      </button>
                    </div>
                  </div>

                  {/* Answered items summary */}
                  {Object.keys(answers).filter(k => k !== 'profileType' && answers[k]).length > 0 && (
                    <div className="ws-answered-summary">
                      <h4 className="ws-answered-summary__title">Collected so far</h4>
                      {Object.entries(answers)
                        .filter(([k, v]) => k !== 'profileType' && v && v.length > 0)
                        .slice(-5)
                        .map(([key, val]) => (
                          <div key={key} className="ws-answered-item">
                            <HiOutlineCheckCircle className="ws-answered-item__check" />
                            <span className="ws-answered-item__key">
                              {key.replace('personal.', '').replace(/([A-Z])/g, ' $1').trim()}
                            </span>
                            <span className="ws-answered-item__val">
                              {val.length > 50 ? val.slice(0, 50) + '…' : val}
                            </span>
                          </div>
                        ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ── Right Panel: Live Preview ── */}
        <div className={`ws-panel ws-panel--preview ${mobileTab !== 'preview' ? 'ws-panel--mobile-hidden' : ''}`}>
          {/* Template Selector */}
          <div className="ws-preview-toolbar">
            <div className="ws-template-selector">
              <HiOutlineTemplate className="ws-template-selector__icon" />
              {templates.map(t => (
                <button
                  key={t.id}
                  className={`ws-template-btn ${selectedTemplate === t.id ? 'ws-template-btn--active' : ''}`}
                  onClick={() => setSelectedTemplate(t.id)}
                  id={`ws-template-${t.id}`}
                >
                  {t.name}
                </button>
              ))}
            </div>
            {isComplete && (
              <Link to="/preview" className="btn btn-primary btn-sm" id="ws-download-btn">
                <HiOutlineDownload /> PDF
              </Link>
            )}
          </div>

          {/* Live Resume Preview */}
          <div className="ws-preview-scroll">
            <div className={`ws-resume ws-resume--${selectedTemplate}`}>
              {/* Header */}
              <div className={`ws-resume__header ${activePreviewSection === 'personal' ? 'ws-resume__section--active' : ''}`}>
                <h1 className="ws-resume__name">
                  {previewData.fullName || 'Your Name'}
                </h1>
                <p className="ws-resume__title-text">
                  {previewData.title || 'Professional Title'}
                </p>
                <div className="ws-resume__contact">
                  {previewData.email && (
                    <span><HiOutlineMail /> {previewData.email}</span>
                  )}
                  {previewData.location && (
                    <span><HiOutlineLocationMarker /> {previewData.location}</span>
                  )}
                </div>
              </div>

              {/* Summary */}
              {previewData.summary && (
                <div className={`ws-resume__section ${activePreviewSection === 'summary' ? 'ws-resume__section--active' : ''}`}>
                  <h2 className="ws-resume__section-heading">Professional Summary</h2>
                  <p className="ws-resume__text">{previewData.summary}</p>
                </div>
              )}

              {/* Education */}
              {previewData.education && previewData.education.toLowerCase() !== 'no' && (
                <div className={`ws-resume__section ${activePreviewSection === 'education' ? 'ws-resume__section--active' : ''}`}>
                  <h2 className="ws-resume__section-heading">Education</h2>
                  <p className="ws-resume__text">{previewData.education}</p>
                  {previewData.educationExtra && previewData.educationExtra.toLowerCase() !== 'no' && (
                    <p className="ws-resume__text">{previewData.educationExtra}</p>
                  )}
                </div>
              )}

              {/* Experience */}
              {previewData.experience.length > 0 && (
                <div className={`ws-resume__section ${activePreviewSection === 'experience' ? 'ws-resume__section--active' : ''}`}>
                  <h2 className="ws-resume__section-heading">Experience</h2>
                  {previewData.experience.map((exp, i) => (
                    <p key={i} className="ws-resume__bullet">▸ {exp}</p>
                  ))}
                </div>
              )}

              {/* Skills */}
              {(previewData.skills.length > 0 || previewData.softSkills.length > 0) && (
                <div className={`ws-resume__section ${activePreviewSection === 'skills' ? 'ws-resume__section--active' : ''}`}>
                  <h2 className="ws-resume__section-heading">Skills</h2>
                  <div className="ws-resume__skills">
                    {[...previewData.skills, ...previewData.softSkills].map((s, i) => (
                      <span key={i} className="ws-resume__skill-tag">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {previewData.projects && previewData.projects.toLowerCase() !== 'no' && (
                <div className={`ws-resume__section ${activePreviewSection === 'projects' ? 'ws-resume__section--active' : ''}`}>
                  <h2 className="ws-resume__section-heading">Projects</h2>
                  <p className="ws-resume__text">{previewData.projects}</p>
                </div>
              )}

              {/* Publications */}
              {previewData.publications && previewData.publications.toLowerCase() !== 'no' && (
                <div className="ws-resume__section">
                  <h2 className="ws-resume__section-heading">Publications</h2>
                  <p className="ws-resume__text">{previewData.publications}</p>
                </div>
              )}

              {/* Certifications */}
              {previewData.certifications && previewData.certifications.toLowerCase() !== 'no' && (
                <div className={`ws-resume__section ${activePreviewSection === 'extras' ? 'ws-resume__section--active' : ''}`}>
                  <h2 className="ws-resume__section-heading">Certifications</h2>
                  <p className="ws-resume__text">{previewData.certifications}</p>
                </div>
              )}

              {/* Achievements */}
              {previewData.achievements && previewData.achievements.toLowerCase() !== 'no' && (
                <div className="ws-resume__section">
                  <h2 className="ws-resume__section-heading">Achievements</h2>
                  <p className="ws-resume__text">{previewData.achievements}</p>
                </div>
              )}

              {/* Empty state */}
              {!previewData.fullName && !previewData.education && previewData.experience.length === 0 && (
                <div className="ws-resume__empty">
                  <HiOutlineDocumentText />
                  <p>Your resume will appear here as you answer questions</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
