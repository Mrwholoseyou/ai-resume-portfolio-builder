import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useResume } from '../context/ResumeContext';
import {
  HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker,
  HiOutlineLink, HiOutlineExternalLink, HiOutlineCode,
  HiOutlineArrowLeft, HiOutlineDownload, HiOutlineSparkles,
  HiOutlineAcademicCap, HiOutlineBriefcase, HiOutlineBadgeCheck,
  HiOutlineStar
} from 'react-icons/hi';
import './PortfolioPage.css';

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-30px" },
  transition: { duration: 0.6 },
};

export default function PortfolioPage() {
  const { resumeData } = useResume();
  const { personal, education, experience, skills, projects, certifications, achievements } = resumeData;

  const hasData = personal.fullName || skills.length > 0;

  return (
    <div className="portfolio">
      {/* Floating Background */}
      <div className="portfolio__bg">
        <div className="portfolio__bg-orb portfolio__bg-orb--1" />
        <div className="portfolio__bg-orb portfolio__bg-orb--2" />
        <div className="portfolio__bg-grid" />
      </div>

      {/* Top Nav */}
      <nav className="portfolio__nav">
        <Link to="/preview" className="btn btn-ghost btn-sm" id="portfolio-back-btn">
          <HiOutlineArrowLeft /> Back to Resume
        </Link>
        <div className="portfolio__nav-links">
          <a href="#about" className="portfolio__nav-link">About</a>
          <a href="#skills" className="portfolio__nav-link">Skills</a>
          <a href="#experience" className="portfolio__nav-link">Experience</a>
          <a href="#projects" className="portfolio__nav-link">Projects</a>
          <a href="#contact" className="portfolio__nav-link">Contact</a>
        </div>
      </nav>

      {!hasData ? (
        <div className="portfolio__empty">
          <HiOutlineSparkles style={{ fontSize: '3rem', color: 'var(--color-accent-primary)' }} />
          <h2>Your Portfolio is Empty</h2>
          <p>Fill in your details in the Builder to generate your portfolio.</p>
          <Link to="/builder" className="btn btn-primary" id="portfolio-empty-cta">
            Go to Builder
          </Link>
        </div>
      ) : (
        <>
          {/* Hero */}
          <section className="portfolio__hero" id="about">
            <div className="container">
              <motion.div className="portfolio__hero-content"
                initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}>
                <div className="portfolio__hero-avatar">
                  <span>{personal.fullName?.charAt(0) || '?'}</span>
                </div>
                <h1 className="portfolio__hero-name">
                  {personal.fullName || 'Your Name'}
                </h1>
                <p className="portfolio__hero-title">
                  {personal.title || 'Your Title'}
                </p>
                {personal.location && (
                  <p className="portfolio__hero-location">
                    <HiOutlineLocationMarker /> {personal.location}
                  </p>
                )}
                {personal.summary && (
                  <p className="portfolio__hero-summary">{personal.summary}</p>
                )}
                <div className="portfolio__hero-links">
                  {personal.email && (
                    <a href={`mailto:${personal.email}`} className="portfolio__social-link" id="portfolio-email">
                      <HiOutlineMail />
                    </a>
                  )}
                  {personal.linkedin && (
                    <a href={personal.linkedin.startsWith('http') ? personal.linkedin : `https://${personal.linkedin}`}
                      target="_blank" rel="noopener noreferrer" className="portfolio__social-link" id="portfolio-linkedin">
                      in
                    </a>
                  )}
                  {personal.github && (
                    <a href={personal.github.startsWith('http') ? personal.github : `https://${personal.github}`}
                      target="_blank" rel="noopener noreferrer" className="portfolio__social-link" id="portfolio-github">
                      <HiOutlineCode />
                    </a>
                  )}
                  {personal.website && (
                    <a href={personal.website.startsWith('http') ? personal.website : `https://${personal.website}`}
                      target="_blank" rel="noopener noreferrer" className="portfolio__social-link" id="portfolio-website">
                      <HiOutlineLink />
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Skills */}
          {skills.length > 0 && (
            <section className="portfolio__section" id="skills">
              <div className="container">
                <motion.div {...fadeIn}>
                  <span className="section-eyebrow"><HiOutlineSparkles /> Skills</span>
                  <h2 className="section-title">What I <span className="gradient-text-2">Know</span></h2>
                  <div className="portfolio__skills-grid">
                    {skills.map((skill, i) => (
                      <motion.div key={i} className="portfolio__skill-card glass-card"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05, duration: 0.4 }}>
                        <span className="portfolio__skill-name">{skill}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>
          )}

          {/* Experience */}
          {experience.some(e => e.company || e.position) && (
            <section className="portfolio__section" id="experience">
              <div className="container">
                <motion.div {...fadeIn}>
                  <span className="section-eyebrow"><HiOutlineBriefcase /> Experience</span>
                  <h2 className="section-title">Where I've <span className="gradient-text">Worked</span></h2>
                  <div className="portfolio__timeline">
                    {experience.filter(e => e.company || e.position).map((exp, i) => (
                      <motion.div key={i} className="portfolio__timeline-item glass-card"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}>
                        <div className="portfolio__timeline-dot" />
                        <div className="portfolio__timeline-content">
                          <div className="portfolio__timeline-header">
                            <div>
                              <h3 className="portfolio__timeline-title">{exp.position}</h3>
                              <p className="portfolio__timeline-company">{exp.company}</p>
                            </div>
                            <span className="portfolio__timeline-date">
                              {exp.startDate}{exp.startDate && (exp.endDate || exp.current) ? ' — ' : ''}
                              {exp.current ? 'Present' : exp.endDate}
                            </span>
                          </div>
                          {exp.description && (
                            <p className="portfolio__timeline-desc">{exp.description}</p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.some(p => p.name) && (
            <section className="portfolio__section" id="projects">
              <div className="container">
                <motion.div {...fadeIn}>
                  <span className="section-eyebrow"><HiOutlineCode /> Projects</span>
                  <h2 className="section-title">What I've <span className="gradient-text-2">Built</span></h2>
                  <div className="portfolio__projects-grid">
                    {projects.filter(p => p.name).map((proj, i) => (
                      <motion.div key={i} className="portfolio__project-card glass-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}>
                        <div className="portfolio__project-header">
                          <HiOutlineCode className="portfolio__project-icon" />
                          <div className="portfolio__project-links">
                            {proj.link && (
                              <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`}
                                target="_blank" rel="noopener noreferrer" className="portfolio__project-link">
                                <HiOutlineExternalLink />
                              </a>
                            )}
                            {proj.github && (
                              <a href={proj.github.startsWith('http') ? proj.github : `https://${proj.github}`}
                                target="_blank" rel="noopener noreferrer" className="portfolio__project-link">
                                <HiOutlineCode />
                              </a>
                            )}
                          </div>
                        </div>
                        <h3 className="portfolio__project-name">{proj.name}</h3>
                        {proj.description && (
                          <p className="portfolio__project-desc">{proj.description}</p>
                        )}
                        {proj.technologies && (
                          <div className="portfolio__project-tech">
                            {proj.technologies.split(',').map((t, j) => (
                              <span key={j} className="badge badge-primary">{t.trim()}</span>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>
          )}

          {/* Education */}
          {education.some(e => e.institution || e.degree) && (
            <section className="portfolio__section" id="education">
              <div className="container">
                <motion.div {...fadeIn}>
                  <span className="section-eyebrow"><HiOutlineAcademicCap /> Education</span>
                  <h2 className="section-title">Where I <span className="gradient-text">Studied</span></h2>
                  <div className="portfolio__edu-grid">
                    {education.filter(e => e.institution || e.degree).map((edu, i) => (
                      <motion.div key={i} className="portfolio__edu-card glass-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}>
                        <h3>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</h3>
                        <p className="portfolio__edu-school">{edu.institution}</p>
                        <span className="portfolio__edu-date">
                          {edu.startDate}{edu.startDate && edu.endDate ? ' — ' : ''}{edu.endDate}
                        </span>
                        {edu.gpa && <span className="badge badge-secondary">GPA: {edu.gpa}</span>}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>
          )}

          {/* Certifications & Achievements */}
          {(certifications.some(c => c.name) || achievements.some(a => a.title)) && (
            <section className="portfolio__section" id="certifications">
              <div className="container">
                <motion.div {...fadeIn}>
                  {certifications.some(c => c.name) && (
                    <>
                      <span className="section-eyebrow"><HiOutlineBadgeCheck /> Certifications</span>
                      <div className="portfolio__certs-grid" style={{ marginBottom: '3rem' }}>
                        {certifications.filter(c => c.name).map((cert, i) => (
                          <div key={i} className="portfolio__cert-card glass-card">
                            <HiOutlineBadgeCheck className="portfolio__cert-icon" />
                            <h3>{cert.name}</h3>
                            <p>{cert.issuer}</p>
                            <span className="portfolio__cert-date">{cert.date}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                  {achievements.some(a => a.title) && (
                    <>
                      <span className="section-eyebrow"><HiOutlineStar /> Achievements</span>
                      <div className="portfolio__certs-grid">
                        {achievements.filter(a => a.title).map((ach, i) => (
                          <div key={i} className="portfolio__cert-card glass-card">
                            <HiOutlineStar className="portfolio__cert-icon" style={{ color: 'var(--color-accent-warning)' }} />
                            <h3>{ach.title}</h3>
                            {ach.description && <p>{ach.description}</p>}
                            <span className="portfolio__cert-date">{ach.date}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </motion.div>
              </div>
            </section>
          )}

          {/* Contact */}
          <section className="portfolio__section portfolio__contact" id="contact">
            <div className="container">
              <motion.div className="portfolio__contact-card glass-card" {...fadeIn}>
                <h2 className="section-title" style={{ textAlign: 'center' }}>
                  Let's <span className="gradient-text">Connect</span>
                </h2>
                <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
                  I'm always open to discussing new opportunities, collaborations, or just having a chat.
                </p>
                <div className="portfolio__contact-details">
                  {personal.email && (
                    <a href={`mailto:${personal.email}`} className="portfolio__contact-item glass-card">
                      <HiOutlineMail /> {personal.email}
                    </a>
                  )}
                  {personal.phone && (
                    <a href={`tel:${personal.phone}`} className="portfolio__contact-item glass-card">
                      <HiOutlinePhone /> {personal.phone}
                    </a>
                  )}
                  {personal.location && (
                    <div className="portfolio__contact-item glass-card">
                      <HiOutlineLocationMarker /> {personal.location}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Footer */}
          <footer className="portfolio__footer">
            <p>
              Built with <span style={{ color: 'var(--color-accent-tertiary)' }}>♥</span> using Resume
              <span className="gradient-text-2">AI</span>
            </p>
          </footer>
        </>
      )}
    </div>
  );
}
