import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useResume } from '../context/ResumeContext';
import {
  HiOutlineUser, HiOutlineAcademicCap, HiOutlineBriefcase,
  HiOutlineLightningBolt, HiOutlineCode, HiOutlineBadgeCheck,
  HiOutlineStar, HiOutlineArrowRight, HiOutlineArrowLeft,
  HiOutlinePlus, HiOutlineTrash, HiOutlineSparkles, HiOutlineEye,
  HiOutlineX
} from 'react-icons/hi';
import './BuilderPage.css';

const formSteps = [
  { id: 'personal', label: 'Personal', icon: <HiOutlineUser /> },
  { id: 'education', label: 'Education', icon: <HiOutlineAcademicCap /> },
  { id: 'experience', label: 'Experience', icon: <HiOutlineBriefcase /> },
  { id: 'skills', label: 'Skills', icon: <HiOutlineLightningBolt /> },
  { id: 'projects', label: 'Projects', icon: <HiOutlineCode /> },
  { id: 'certifications', label: 'Certs', icon: <HiOutlineBadgeCheck /> },
  { id: 'achievements', label: 'Awards', icon: <HiOutlineStar /> },
];

const slideVariants = {
  enter: (direction) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
};

export default function BuilderPage() {
  const {
    resumeData, currentStep, setCurrentStep,
    updatePersonal, updateSection, addSectionItem,
    removeSectionItem, setSkills, getAISuggestion, aiSuggestions
  } = useResume();
  const [direction, setDirection] = useState(0);
  const [skillInput, setSkillInput] = useState('');
  const [aiPanel, setAiPanel] = useState(null);

  const goNext = () => {
    if (currentStep < formSteps.length - 1) {
      setDirection(1);
      setCurrentStep(currentStep + 1);
    }
  };

  const goPrev = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (step) => {
    setDirection(step > currentStep ? 1 : -1);
    setCurrentStep(step);
  };

  const addSkill = () => {
    if (skillInput.trim() && !resumeData.skills.includes(skillInput.trim())) {
      setSkills([...resumeData.skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSkill = (index) => {
    setSkills(resumeData.skills.filter((_, i) => i !== index));
  };

  const applyAISuggestion = useCallback((type, value) => {
    if (type === 'summary') {
      updatePersonal('summary', value);
    } else if (type === 'skills') {
      const newSkills = [...new Set([...resumeData.skills, ...value])];
      setSkills(newSkills);
    }
    setAiPanel(null);
  }, [updatePersonal, setSkills, resumeData.skills]);

  const progress = ((currentStep + 1) / formSteps.length) * 100;

  const renderStep = () => {
    switch (formSteps[currentStep].id) {
      case 'personal':
        return (
          <div className="form-step" key="personal">
            <h2 className="form-step__title">
              <HiOutlineUser /> Personal Information
            </h2>
            <p className="form-step__desc">Let's start with your basic details.</p>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" placeholder="e.g. John Doe" value={resumeData.personal.fullName}
                  onChange={(e) => updatePersonal('fullName', e.target.value)} id="input-fullname" />
              </div>
              <div className="form-group">
                <label className="form-label">Job Title</label>
                <input className="form-input" placeholder="e.g. Senior Software Engineer" value={resumeData.personal.title}
                  onChange={(e) => updatePersonal('title', e.target.value)} id="input-title" />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" placeholder="john@example.com" value={resumeData.personal.email}
                  onChange={(e) => updatePersonal('email', e.target.value)} id="input-email" />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" type="tel" placeholder="+1 (555) 000-0000" value={resumeData.personal.phone}
                  onChange={(e) => updatePersonal('phone', e.target.value)} id="input-phone" />
              </div>
              <div className="form-group">
                <label className="form-label">Location</label>
                <input className="form-input" placeholder="San Francisco, CA" value={resumeData.personal.location}
                  onChange={(e) => updatePersonal('location', e.target.value)} id="input-location" />
              </div>
              <div className="form-group">
                <label className="form-label">Website</label>
                <input className="form-input" placeholder="https://yourwebsite.com" value={resumeData.personal.website}
                  onChange={(e) => updatePersonal('website', e.target.value)} id="input-website" />
              </div>
              <div className="form-group">
                <label className="form-label">LinkedIn</label>
                <input className="form-input" placeholder="linkedin.com/in/johndoe" value={resumeData.personal.linkedin}
                  onChange={(e) => updatePersonal('linkedin', e.target.value)} id="input-linkedin" />
              </div>
              <div className="form-group">
                <label className="form-label">GitHub</label>
                <input className="form-input" placeholder="github.com/johndoe" value={resumeData.personal.github}
                  onChange={(e) => updatePersonal('github', e.target.value)} id="input-github" />
              </div>
            </div>
            <div className="form-group" style={{ marginTop: '0.5rem' }}>
              <label className="form-label">
                Professional Summary
                <button className="ai-suggest-btn" onClick={() => setAiPanel('summary')} id="ai-suggest-summary">
                  <HiOutlineSparkles /> AI Suggest
                </button>
              </label>
              <textarea className="form-input form-textarea" placeholder="Write a brief summary about yourself..."
                value={resumeData.personal.summary}
                onChange={(e) => updatePersonal('summary', e.target.value)} id="input-summary" />
            </div>
          </div>
        );

      case 'education':
        return (
          <div className="form-step" key="education">
            <h2 className="form-step__title">
              <HiOutlineAcademicCap /> Education
            </h2>
            <p className="form-step__desc">Add your educational background.</p>
            {resumeData.education.map((edu, i) => (
              <div key={edu.id} className="form-entry glass-card">
                <div className="form-entry__header">
                  <span className="form-entry__num">#{i + 1}</span>
                  {resumeData.education.length > 1 && (
                    <button className="form-entry__remove" onClick={() => removeSectionItem('education', i)}
                      id={`remove-edu-${i}`}>
                      <HiOutlineTrash />
                    </button>
                  )}
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Institution</label>
                    <input className="form-input" placeholder="MIT" value={edu.institution}
                      onChange={(e) => updateSection('education', i, 'institution', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Degree</label>
                    <input className="form-input" placeholder="Bachelor of Science" value={edu.degree}
                      onChange={(e) => updateSection('education', i, 'degree', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Field of Study</label>
                    <input className="form-input" placeholder="Computer Science" value={edu.field}
                      onChange={(e) => updateSection('education', i, 'field', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">GPA (Optional)</label>
                    <input className="form-input" placeholder="3.9/4.0" value={edu.gpa}
                      onChange={(e) => updateSection('education', i, 'gpa', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Start Date</label>
                    <input className="form-input" placeholder="Sep 2018" value={edu.startDate}
                      onChange={(e) => updateSection('education', i, 'startDate', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">End Date</label>
                    <input className="form-input" placeholder="Jun 2022" value={edu.endDate}
                      onChange={(e) => updateSection('education', i, 'endDate', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Description (Optional)</label>
                  <textarea className="form-input form-textarea" placeholder="Relevant coursework, honors, activities..."
                    value={edu.description}
                    onChange={(e) => updateSection('education', i, 'description', e.target.value)} />
                </div>
              </div>
            ))}
            <button className="btn btn-secondary add-item-btn" onClick={() => addSectionItem('education')} id="add-education">
              <HiOutlinePlus /> Add Education
            </button>
          </div>
        );

      case 'experience':
        return (
          <div className="form-step" key="experience">
            <h2 className="form-step__title">
              <HiOutlineBriefcase /> Work Experience
            </h2>
            <p className="form-step__desc">Describe your professional experience.</p>
            {resumeData.experience.map((exp, i) => (
              <div key={exp.id} className="form-entry glass-card">
                <div className="form-entry__header">
                  <span className="form-entry__num">#{i + 1}</span>
                  {resumeData.experience.length > 1 && (
                    <button className="form-entry__remove" onClick={() => removeSectionItem('experience', i)}
                      id={`remove-exp-${i}`}>
                      <HiOutlineTrash />
                    </button>
                  )}
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Company</label>
                    <input className="form-input" placeholder="Google" value={exp.company}
                      onChange={(e) => updateSection('experience', i, 'company', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Position</label>
                    <input className="form-input" placeholder="Software Engineer" value={exp.position}
                      onChange={(e) => updateSection('experience', i, 'position', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Start Date</label>
                    <input className="form-input" placeholder="Jan 2022" value={exp.startDate}
                      onChange={(e) => updateSection('experience', i, 'startDate', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">End Date</label>
                    <input className="form-input" placeholder="Present" value={exp.endDate}
                      onChange={(e) => updateSection('experience', i, 'endDate', e.target.value)}
                      disabled={exp.current} />
                  </div>
                </div>
                <div className="form-group" style={{ marginBottom: '0.75rem' }}>
                  <label className="form-checkbox">
                    <input type="checkbox" checked={exp.current}
                      onChange={(e) => {
                        updateSection('experience', i, 'current', e.target.checked);
                        if (e.target.checked) updateSection('experience', i, 'endDate', 'Present');
                      }} />
                    <span>Currently working here</span>
                  </label>
                </div>
                <div className="form-group">
                  <label className="form-label">
                    Description
                    <button className="ai-suggest-btn" onClick={() => setAiPanel('experience')} id={`ai-suggest-exp-${i}`}>
                      <HiOutlineSparkles /> AI Suggest
                    </button>
                  </label>
                  <textarea className="form-input form-textarea" placeholder="Describe your responsibilities and achievements..."
                    value={exp.description}
                    onChange={(e) => updateSection('experience', i, 'description', e.target.value)} />
                </div>
              </div>
            ))}
            <button className="btn btn-secondary add-item-btn" onClick={() => addSectionItem('experience')} id="add-experience">
              <HiOutlinePlus /> Add Experience
            </button>
          </div>
        );

      case 'skills':
        return (
          <div className="form-step" key="skills">
            <h2 className="form-step__title">
              <HiOutlineLightningBolt /> Skills
            </h2>
            <p className="form-step__desc">Add your technical and soft skills.</p>
            <div className="skills-input-row">
              <input className="form-input" placeholder="Type a skill and press Enter or Add"
                value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }}
                id="input-skill" />
              <button className="btn btn-primary btn-sm" onClick={addSkill} id="add-skill-btn">
                <HiOutlinePlus /> Add
              </button>
              <button className="btn btn-accent btn-sm" onClick={() => setAiPanel('skills')} id="ai-suggest-skills">
                <HiOutlineSparkles /> AI Suggest
              </button>
            </div>
            <div className="skills-tags">
              {resumeData.skills.map((skill, i) => (
                <motion.span key={skill} className="skill-tag" initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
                  {skill}
                  <button onClick={() => removeSkill(i)} className="skill-tag__remove" id={`remove-skill-${i}`}>
                    <HiOutlineX />
                  </button>
                </motion.span>
              ))}
              {resumeData.skills.length === 0 && (
                <p className="skills-empty">No skills added yet. Start typing above!</p>
              )}
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="form-step" key="projects">
            <h2 className="form-step__title">
              <HiOutlineCode /> Projects
            </h2>
            <p className="form-step__desc">Showcase your best projects.</p>
            {resumeData.projects.map((proj, i) => (
              <div key={proj.id} className="form-entry glass-card">
                <div className="form-entry__header">
                  <span className="form-entry__num">#{i + 1}</span>
                  {resumeData.projects.length > 1 && (
                    <button className="form-entry__remove" onClick={() => removeSectionItem('projects', i)}
                      id={`remove-proj-${i}`}>
                      <HiOutlineTrash />
                    </button>
                  )}
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Project Name</label>
                    <input className="form-input" placeholder="E-commerce Platform" value={proj.name}
                      onChange={(e) => updateSection('projects', i, 'name', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Technologies Used</label>
                    <input className="form-input" placeholder="React, Node.js, MongoDB" value={proj.technologies}
                      onChange={(e) => updateSection('projects', i, 'technologies', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Live Link (Optional)</label>
                    <input className="form-input" placeholder="https://project.com" value={proj.link}
                      onChange={(e) => updateSection('projects', i, 'link', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">GitHub (Optional)</label>
                    <input className="form-input" placeholder="github.com/user/project" value={proj.github}
                      onChange={(e) => updateSection('projects', i, 'github', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea className="form-input form-textarea" placeholder="Describe what the project does..."
                    value={proj.description}
                    onChange={(e) => updateSection('projects', i, 'description', e.target.value)} />
                </div>
              </div>
            ))}
            <button className="btn btn-secondary add-item-btn" onClick={() => addSectionItem('projects')} id="add-project">
              <HiOutlinePlus /> Add Project
            </button>
          </div>
        );

      case 'certifications':
        return (
          <div className="form-step" key="certifications">
            <h2 className="form-step__title">
              <HiOutlineBadgeCheck /> Certifications
            </h2>
            <p className="form-step__desc">Add your professional certifications.</p>
            {resumeData.certifications.map((cert, i) => (
              <div key={cert.id} className="form-entry glass-card">
                <div className="form-entry__header">
                  <span className="form-entry__num">#{i + 1}</span>
                  {resumeData.certifications.length > 1 && (
                    <button className="form-entry__remove" onClick={() => removeSectionItem('certifications', i)}
                      id={`remove-cert-${i}`}>
                      <HiOutlineTrash />
                    </button>
                  )}
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Certification Name</label>
                    <input className="form-input" placeholder="AWS Solutions Architect" value={cert.name}
                      onChange={(e) => updateSection('certifications', i, 'name', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Issuing Organization</label>
                    <input className="form-input" placeholder="Amazon Web Services" value={cert.issuer}
                      onChange={(e) => updateSection('certifications', i, 'issuer', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Date</label>
                    <input className="form-input" placeholder="Mar 2023" value={cert.date}
                      onChange={(e) => updateSection('certifications', i, 'date', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Link (Optional)</label>
                    <input className="form-input" placeholder="https://credential-link.com" value={cert.link}
                      onChange={(e) => updateSection('certifications', i, 'link', e.target.value)} />
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn-secondary add-item-btn" onClick={() => addSectionItem('certifications')} id="add-certification">
              <HiOutlinePlus /> Add Certification
            </button>
          </div>
        );

      case 'achievements':
        return (
          <div className="form-step" key="achievements">
            <h2 className="form-step__title">
              <HiOutlineStar /> Achievements
            </h2>
            <p className="form-step__desc">Highlight your notable achievements.</p>
            {resumeData.achievements.map((ach, i) => (
              <div key={ach.id} className="form-entry glass-card">
                <div className="form-entry__header">
                  <span className="form-entry__num">#{i + 1}</span>
                  {resumeData.achievements.length > 1 && (
                    <button className="form-entry__remove" onClick={() => removeSectionItem('achievements', i)}
                      id={`remove-ach-${i}`}>
                      <HiOutlineTrash />
                    </button>
                  )}
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Achievement Title</label>
                    <input className="form-input" placeholder="Best Innovation Award" value={ach.title}
                      onChange={(e) => updateSection('achievements', i, 'title', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Date</label>
                    <input className="form-input" placeholder="2023" value={ach.date}
                      onChange={(e) => updateSection('achievements', i, 'date', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea className="form-input form-textarea" placeholder="Describe the achievement..."
                    value={ach.description}
                    onChange={(e) => updateSection('achievements', i, 'description', e.target.value)} />
                </div>
              </div>
            ))}
            <button className="btn btn-secondary add-item-btn" onClick={() => addSectionItem('achievements')} id="add-achievement">
              <HiOutlinePlus /> Add Achievement
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="builder">
      <div className="builder__container container-wide">
        {/* Sidebar */}
        <aside className="builder__sidebar">
          <div className="builder__progress">
            <div className="builder__progress-bar">
              <motion.div className="builder__progress-fill" animate={{ height: `${progress}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }} />
            </div>
          </div>
          <nav className="builder__nav">
            {formSteps.map((step, i) => (
              <button key={step.id}
                className={`builder__nav-item ${i === currentStep ? 'builder__nav-item--active' : ''} ${i < currentStep ? 'builder__nav-item--done' : ''}`}
                onClick={() => goToStep(i)} id={`step-btn-${step.id}`}>
                <span className="builder__nav-icon">{step.icon}</span>
                <span className="builder__nav-label">{step.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Form Area */}
        <main className="builder__main">
          <div className="builder__header">
            <div>
              <span className="builder__step-indicator">
                Step {currentStep + 1} of {formSteps.length}
              </span>
              <h1 className="builder__title">Build Your Resume</h1>
            </div>
            <Link to="/preview" className="btn btn-accent btn-sm" id="preview-btn-header">
              <HiOutlineEye /> Preview
            </Link>
          </div>

          {/* Mobile Progress */}
          <div className="builder__mobile-progress">
            <div className="builder__mobile-progress-bar">
              <motion.div className="builder__mobile-progress-fill" animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }} />
            </div>
            <span className="builder__mobile-progress-text">{Math.round(progress)}% complete</span>
          </div>

          <div className="builder__form-area">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div key={currentStep} custom={direction}
                variants={slideVariants} initial="enter" animate="center" exit="exit"
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}>
                {renderStep()}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="builder__footer">
            <button className="btn btn-secondary" onClick={goPrev}
              disabled={currentStep === 0} id="prev-step-btn">
              <HiOutlineArrowLeft /> Previous
            </button>
            {currentStep < formSteps.length - 1 ? (
              <button className="btn btn-primary" onClick={goNext} id="next-step-btn">
                Next <HiOutlineArrowRight />
              </button>
            ) : (
              <Link to="/preview" className="btn btn-accent" id="finish-btn">
                <HiOutlineEye /> Preview Resume
              </Link>
            )}
          </div>
        </main>
      </div>

      {/* AI Suggestions Panel */}
      <AnimatePresence>
        {aiPanel && (
          <motion.div className="ai-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            exit={{ opacity: 0 }} onClick={() => setAiPanel(null)}>
            <motion.div className="ai-panel glass-card" initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 50, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}>
              <div className="ai-panel__header">
                <h3><HiOutlineSparkles /> AI Suggestions</h3>
                <button className="btn btn-ghost btn-icon" onClick={() => setAiPanel(null)} id="close-ai-panel">
                  <HiOutlineX />
                </button>
              </div>
              <div className="ai-panel__body">
                {aiPanel === 'summary' && aiSuggestions.summary.map((s, i) => (
                  <div key={i} className="ai-suggestion" id={`ai-suggestion-${i}`}>
                    <p>{s}</p>
                    <button className="btn btn-primary btn-sm" onClick={() => applyAISuggestion('summary', s)}>
                      Use This
                    </button>
                  </div>
                ))}
                {aiPanel === 'skills' && aiSuggestions.skills.map((skillSet, i) => (
                  <div key={i} className="ai-suggestion" id={`ai-skill-set-${i}`}>
                    <div className="ai-suggestion__tags">
                      {skillSet.map((s, j) => (
                        <span key={j} className="badge badge-primary">{s}</span>
                      ))}
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={() => applyAISuggestion('skills', skillSet)}>
                      Add All
                    </button>
                  </div>
                ))}
                {aiPanel === 'experience' && aiSuggestions.experience.map((s, i) => (
                  <div key={i} className="ai-suggestion" id={`ai-exp-suggestion-${i}`}>
                    <p>{s}</p>
                    <button className="btn btn-primary btn-sm" onClick={() => {
                      const idx = resumeData.experience.length - 1;
                      updateSection('experience', idx >= 0 ? idx : 0, 'description', s);
                      setAiPanel(null);
                    }}>
                      Use This
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
