import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useResume } from '../context/ResumeContext';
import {
  HiOutlineDownload, HiOutlineEye, HiOutlineGlobeAlt,
  HiOutlineTemplate, HiOutlineMail, HiOutlinePhone,
  HiOutlineLocationMarker, HiOutlineLink, HiOutlineArrowLeft
} from 'react-icons/hi';
import './PreviewPage.css';

const templates = [
  { id: 'modern', name: 'Modern', color: '#6c63ff' },
  { id: 'classic', name: 'Classic', color: '#00d4aa' },
  { id: 'minimal', name: 'Minimal', color: '#ff6b9d' },
  { id: 'creative', name: 'Creative', color: '#ffa726' },
];

export default function PreviewPage() {
  const { resumeData, selectedTemplate, setSelectedTemplate } = useResume();
  const resumeRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  const downloadPDF = async () => {
    if (!resumeRef.current) return;
    setDownloading(true);
    try {
      const html2pdf = (await import('html2pdf.js')).default;
      const opt = {
        margin: 0,
        filename: `${resumeData.personal.fullName || 'Resume'}_Resume.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, letterRendering: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      };
      await html2pdf().set(opt).from(resumeRef.current).save();
    } catch (err) {
      console.error('PDF generation failed:', err);
    }
    setDownloading(false);
  };

  const { personal, education, experience, skills, projects, certifications, achievements } = resumeData;

  const hasContent = (section) => {
    if (Array.isArray(section)) {
      return section.some(item => {
        const { id, current, ...rest } = item;
        return Object.values(rest).some(v => v && String(v).trim());
      });
    }
    return false;
  };

  return (
    <div className="preview-page">
      <div className="preview-page__container container-wide">
        {/* Controls Bar */}
        <motion.div className="preview-controls glass-card"
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}>
          <div className="preview-controls__left">
            <Link to="/builder" className="btn btn-ghost btn-sm" id="back-to-builder">
              <HiOutlineArrowLeft /> Edit
            </Link>
            <div className="preview-controls__divider" />
            <span className="preview-controls__label">
              <HiOutlineTemplate /> Template:
            </span>
            <div className="template-selector">
              {templates.map((t) => (
                <button key={t.id}
                  className={`template-option ${selectedTemplate === t.id ? 'template-option--active' : ''}`}
                  onClick={() => setSelectedTemplate(t.id)}
                  style={{ '--template-color': t.color }}
                  id={`template-${t.id}`}>
                  <span className="template-option__dot" />
                  <span className="template-option__name">{t.name}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="preview-controls__right">
            <Link to="/portfolio" className="btn btn-secondary btn-sm" id="view-portfolio-btn">
              <HiOutlineGlobeAlt /> Portfolio
            </Link>
            <button className="btn btn-primary btn-sm" onClick={downloadPDF}
              disabled={downloading} id="download-pdf-btn">
              <HiOutlineDownload /> {downloading ? 'Generating...' : 'Download PDF'}
            </button>
          </div>
        </motion.div>

        {/* Resume Preview */}
        <motion.div className="preview-wrapper"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}>
          <div ref={resumeRef} className={`resume resume--${selectedTemplate}`} id="resume-preview">
            {/* Header */}
            <div className="resume__header">
              <div className="resume__header-main">
                <h1 className="resume__name">{personal.fullName || 'Your Name'}</h1>
                <p className="resume__title">{personal.title || 'Your Professional Title'}</p>
              </div>
              <div className="resume__contact">
                {personal.email && (
                  <span className="resume__contact-item">
                    <HiOutlineMail /> {personal.email}
                  </span>
                )}
                {personal.phone && (
                  <span className="resume__contact-item">
                    <HiOutlinePhone /> {personal.phone}
                  </span>
                )}
                {personal.location && (
                  <span className="resume__contact-item">
                    <HiOutlineLocationMarker /> {personal.location}
                  </span>
                )}
                {personal.website && (
                  <span className="resume__contact-item">
                    <HiOutlineLink /> {personal.website}
                  </span>
                )}
                {personal.linkedin && (
                  <span className="resume__contact-item">
                    <HiOutlineLink /> {personal.linkedin}
                  </span>
                )}
                {personal.github && (
                  <span className="resume__contact-item">
                    <HiOutlineLink /> {personal.github}
                  </span>
                )}
              </div>
            </div>

            {/* Summary */}
            {personal.summary && (
              <div className="resume__section">
                <h2 className="resume__section-title">Professional Summary</h2>
                <div className="resume__divider" />
                <p className="resume__summary">{personal.summary}</p>
              </div>
            )}

            {/* Experience */}
            {hasContent(experience) && (
              <div className="resume__section">
                <h2 className="resume__section-title">Experience</h2>
                <div className="resume__divider" />
                {experience.filter(e => e.company || e.position).map((exp, i) => (
                  <div key={i} className="resume__entry">
                    <div className="resume__entry-header">
                      <div>
                        <h3 className="resume__entry-title">{exp.position}</h3>
                        <p className="resume__entry-subtitle">{exp.company}</p>
                      </div>
                      <span className="resume__entry-date">
                        {exp.startDate}{exp.startDate && (exp.endDate || exp.current) ? ' — ' : ''}{exp.current ? 'Present' : exp.endDate}
                      </span>
                    </div>
                    {exp.description && (
                      <p className="resume__entry-desc">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Education */}
            {hasContent(education) && (
              <div className="resume__section">
                <h2 className="resume__section-title">Education</h2>
                <div className="resume__divider" />
                {education.filter(e => e.institution || e.degree).map((edu, i) => (
                  <div key={i} className="resume__entry">
                    <div className="resume__entry-header">
                      <div>
                        <h3 className="resume__entry-title">{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</h3>
                        <p className="resume__entry-subtitle">{edu.institution}{edu.gpa ? ` • GPA: ${edu.gpa}` : ''}</p>
                      </div>
                      <span className="resume__entry-date">
                        {edu.startDate}{edu.startDate && edu.endDate ? ' — ' : ''}{edu.endDate}
                      </span>
                    </div>
                    {edu.description && (
                      <p className="resume__entry-desc">{edu.description}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
              <div className="resume__section">
                <h2 className="resume__section-title">Skills</h2>
                <div className="resume__divider" />
                <div className="resume__skills">
                  {skills.map((skill, i) => (
                    <span key={i} className="resume__skill">{skill}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {hasContent(projects) && (
              <div className="resume__section">
                <h2 className="resume__section-title">Projects</h2>
                <div className="resume__divider" />
                {projects.filter(p => p.name).map((proj, i) => (
                  <div key={i} className="resume__entry">
                    <div className="resume__entry-header">
                      <div>
                        <h3 className="resume__entry-title">{proj.name}</h3>
                        {proj.technologies && (
                          <p className="resume__entry-subtitle">{proj.technologies}</p>
                        )}
                      </div>
                      <div className="resume__entry-links">
                        {proj.link && <span className="resume__entry-link">{proj.link}</span>}
                        {proj.github && <span className="resume__entry-link">{proj.github}</span>}
                      </div>
                    </div>
                    {proj.description && <p className="resume__entry-desc">{proj.description}</p>}
                  </div>
                ))}
              </div>
            )}

            {/* Certifications */}
            {hasContent(certifications) && (
              <div className="resume__section">
                <h2 className="resume__section-title">Certifications</h2>
                <div className="resume__divider" />
                {certifications.filter(c => c.name).map((cert, i) => (
                  <div key={i} className="resume__entry resume__entry--compact">
                    <div className="resume__entry-header">
                      <div>
                        <h3 className="resume__entry-title">{cert.name}</h3>
                        <p className="resume__entry-subtitle">{cert.issuer}</p>
                      </div>
                      <span className="resume__entry-date">{cert.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Achievements */}
            {hasContent(achievements) && (
              <div className="resume__section">
                <h2 className="resume__section-title">Achievements</h2>
                <div className="resume__divider" />
                {achievements.filter(a => a.title).map((ach, i) => (
                  <div key={i} className="resume__entry resume__entry--compact">
                    <div className="resume__entry-header">
                      <div>
                        <h3 className="resume__entry-title">{ach.title}</h3>
                        {ach.description && <p className="resume__entry-desc">{ach.description}</p>}
                      </div>
                      <span className="resume__entry-date">{ach.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
