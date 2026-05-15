import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiOutlineSparkles, HiOutlineDocumentText, HiOutlineTemplate,
  HiOutlineDownload, HiOutlineGlobeAlt, HiOutlineLightningBolt,
  HiOutlineColorSwatch, HiOutlinePencilAlt, HiOutlineArrowRight,
  HiOutlineCheckCircle, HiOutlineUser, HiOutlineAcademicCap
} from 'react-icons/hi';
import './LandingPage.css';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
};

const stagger = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const features = [
  {
    icon: <HiOutlineDocumentText />,
    title: 'Smart Form Builder',
    desc: 'Fill in your details in plain English. Our intelligent parser structures your information perfectly.',
    color: 'var(--color-accent-primary)',
    bg: 'rgba(108, 99, 255, 0.1)',
  },
  {
    icon: <HiOutlineTemplate />,
    title: 'Multiple Templates',
    desc: 'Choose from stunning professional templates designed by experts. Switch between them instantly.',
    color: 'var(--color-accent-secondary)',
    bg: 'rgba(0, 212, 170, 0.1)',
  },
  {
    icon: <HiOutlineDownload />,
    title: 'PDF Export',
    desc: 'Download your resume as a pixel-perfect PDF. Print-ready and ATS-friendly formatting.',
    color: 'var(--color-accent-tertiary)',
    bg: 'rgba(255, 107, 157, 0.1)',
  },
  {
    icon: <HiOutlineGlobeAlt />,
    title: 'Portfolio Generator',
    desc: 'Instantly create a stunning personal portfolio website from your resume data.',
    color: '#ffa726',
    bg: 'rgba(255, 167, 38, 0.1)',
  },
  {
    icon: <HiOutlineLightningBolt />,
    title: 'AI Suggestions',
    desc: 'Get intelligent suggestions to enhance your resume content and stand out from the crowd.',
    color: '#29b6f6',
    bg: 'rgba(41, 182, 246, 0.1)',
  },
  {
    icon: <HiOutlineColorSwatch />,
    title: 'Live Preview',
    desc: 'See changes in real-time as you type. Switch templates and watch your resume transform.',
    color: '#ab47bc',
    bg: 'rgba(171, 71, 188, 0.1)',
  },
];

const steps = [
  { num: '01', title: 'Fill Your Details', desc: 'Enter your information step-by-step using our intuitive form builder.' },
  { num: '02', title: 'Choose a Template', desc: 'Pick from our collection of professionally designed resume templates.' },
  { num: '03', title: 'AI Enhancement', desc: 'Let AI optimize your content with powerful suggestions and improvements.' },
  { num: '04', title: 'Download & Share', desc: 'Export your resume as PDF or generate a live portfolio website.' },
];

export default function LandingPage() {
  return (
    <div className="landing">
      {/* Background Elements */}
      <div className="landing__bg">
        <div className="landing__bg-orb landing__bg-orb--1" />
        <div className="landing__bg-orb landing__bg-orb--2" />
        <div className="landing__bg-orb landing__bg-orb--3" />
        <div className="landing__bg-grid" />
      </div>

      {/* Hero Section */}
      <section className="hero" id="hero-section">
        <div className="container">
          <motion.div
            className="hero__content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.div
              className="hero__badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <HiOutlineSparkles />
              <span>AI-Powered Resume Builder</span>
            </motion.div>

            <h1 className="hero__title">
              Build Your Dream Resume
              <br />
              <span className="gradient-text">in Minutes, Not Hours</span>
            </h1>

            <p className="hero__subtitle">
              Transform your career story into a stunning resume and portfolio.
              Simply fill in your details and let our AI create professional,
              ATS-friendly documents that get you noticed.
            </p>

            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <Link to="/builder" className="btn btn-primary btn-lg" id="hero-build-btn">
                <HiOutlinePencilAlt />
                Start Building Free
                <HiOutlineArrowRight />
              </Link>
              <a href="#features" className="btn btn-secondary btn-lg" id="hero-learn-btn">
                Learn More
              </a>
            </motion.div>

            <motion.div
              className="hero__stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              {[
                { value: '10K+', label: 'Resumes Created' },
                { value: '50+', label: 'Templates' },
                { value: '95%', label: 'Success Rate' },
              ].map((stat, i) => (
                <div key={i} className="hero__stat">
                  <span className="hero__stat-value">{stat.value}</span>
                  <span className="hero__stat-label">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="hero__mockup animate-float">
              <div className="hero__mockup-card">
                <div className="mockup__header">
                  <div className="mockup__dots">
                    <span /><span /><span />
                  </div>
                  <span className="mockup__title">Resume Preview</span>
                </div>
                <div className="mockup__body">
                  <div className="mockup__name-block">
                    <div className="mockup__avatar" />
                    <div>
                      <div className="mockup__line mockup__line--name" />
                      <div className="mockup__line mockup__line--title" />
                    </div>
                  </div>
                  <div className="mockup__section">
                    <div className="mockup__line mockup__line--heading" />
                    <div className="mockup__line mockup__line--full" />
                    <div className="mockup__line mockup__line--full" />
                    <div className="mockup__line mockup__line--partial" />
                  </div>
                  <div className="mockup__section">
                    <div className="mockup__line mockup__line--heading" />
                    <div className="mockup__skills">
                      <span /><span /><span /><span />
                    </div>
                  </div>
                  <div className="mockup__section">
                    <div className="mockup__line mockup__line--heading" />
                    <div className="mockup__line mockup__line--full" />
                    <div className="mockup__line mockup__line--partial" />
                  </div>
                </div>
              </div>
              <div className="hero__mockup-glow" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="container">
          <motion.div className="features__header" {...fadeInUp}>
            <span className="section-eyebrow">
              <HiOutlineLightningBolt /> Features
            </span>
            <h2 className="section-title">
              Everything You Need to <span className="gradient-text-2">Stand Out</span>
            </h2>
            <p className="section-subtitle">
              Our comprehensive toolkit makes building professional resumes and portfolios effortless.
            </p>
          </motion.div>

          <div className="features__grid">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                className="feature-card glass-card"
                {...stagger}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                id={`feature-card-${i}`}
              >
                <div className="feature-card__icon" style={{ background: feature.bg, color: feature.color }}>
                  {feature.icon}
                </div>
                <h3 className="feature-card__title">{feature.title}</h3>
                <p className="feature-card__desc">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" id="how-it-works">
        <div className="container">
          <motion.div className="how-it-works__header" {...fadeInUp}>
            <span className="section-eyebrow">
              <HiOutlineCheckCircle /> How It Works
            </span>
            <h2 className="section-title">
              Four Simple Steps to Your <span className="gradient-text">Perfect Resume</span>
            </h2>
          </motion.div>

          <div className="steps-grid">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                className="step-card"
                {...stagger}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                id={`step-card-${i}`}
              >
                <span className="step-card__num">{step.num}</span>
                <h3 className="step-card__title">{step.title}</h3>
                <p className="step-card__desc">{step.desc}</p>
                {i < steps.length - 1 && <div className="step-card__connector" />}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About the Creator Section */}
      <section className="about-creator" id="about-creator">
        <div className="container">
          <motion.div className="about-creator__inner glass-card" {...fadeInUp}>
            <div className="about-creator__avatar">
              <span>MR</span>
              <div className="about-creator__avatar-glow" />
            </div>
            <div className="about-creator__content">
              <span className="section-eyebrow">
                <HiOutlineUser /> About the Creator
              </span>
              <h2 className="about-creator__name">Mayurdhvajsinh Raulji</h2>
              <div className="about-creator__credentials">
                <span className="badge badge-primary">
                  <HiOutlineAcademicCap /> Chemistry Graduate
                </span>
                <span className="badge badge-secondary">PhD Applicant — USA</span>
                <span className="badge badge-tertiary">Computational Research</span>
              </div>
              <p className="about-creator__bio">
                Mayurdhvajsinh Raulji is a chemistry graduate whose research background in organic
                synthesis and computational methods informed a straightforward observation: scientists
                and researchers consistently underrepresent their qualifications in application
                documents — not from lack of substance, but from unfamiliarity with professional
                communication conventions. Currently navigating the PhD application process in the
                United States, he built the AI Resume &amp; Portfolio Builder to eliminate that friction,
                translating domain expertise into structured, compelling narratives without requiring
                the user to master an entirely separate skill set. The tool applies AI-assisted text
                refinement to unstructured input, making it particularly effective for students and
                early-career researchers who need precision in how their work is communicated,
                not just performed.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta" id="cta-section">
        <div className="container">
          <motion.div className="cta__card glass-card" {...fadeInUp}>
            <div className="cta__glow" />
            <h2 className="cta__title">
              Ready to Build Your <span className="gradient-text">Professional Resume</span>?
            </h2>
            <p className="cta__desc">
              Join thousands of professionals who have already crafted their perfect resume.
              It's free, fast, and powered by AI.
            </p>
            <Link to="/builder" className="btn btn-primary btn-lg" id="cta-start-btn">
              <HiOutlineSparkles />
              Start Building Now
              <HiOutlineArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer__inner">
            <div className="footer__brand">
              <span className="navbar__logo-text" style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                Resume<span className="gradient-text-2">AI</span>
              </span>
              <p className="footer__tagline">Build stunning resumes with AI</p>
            </div>
            <p className="footer__copy">© 2026 ResumeAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
