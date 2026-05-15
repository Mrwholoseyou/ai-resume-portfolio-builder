import { createContext, useContext, useState, useCallback } from 'react';

const ResumeContext = createContext();

const defaultData = {
  personal: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    summary: '',
  },
  education: [
    { id: 1, institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '' }
  ],
  experience: [
    { id: 1, company: '', position: '', startDate: '', endDate: '', current: false, description: '' }
  ],
  skills: [],
  projects: [
    { id: 1, name: '', description: '', technologies: '', link: '', github: '' }
  ],
  certifications: [
    { id: 1, name: '', issuer: '', date: '', link: '' }
  ],
  achievements: [
    { id: 1, title: '', description: '', date: '' }
  ],
};

const aiSuggestions = {
  summary: [
    "Results-driven software engineer with 5+ years of experience building scalable web applications. Passionate about clean code, user experience, and leveraging cutting-edge technologies to solve complex problems.",
    "Creative and detail-oriented full-stack developer skilled in React, Node.js, and cloud technologies. Proven track record of delivering high-impact projects on time while mentoring junior developers.",
    "Dynamic professional with expertise in data analysis and machine learning. Committed to transforming raw data into actionable insights that drive business growth and operational efficiency.",
  ],
  skills: [
    ["JavaScript", "TypeScript", "React", "Node.js", "Python", "SQL", "Git", "AWS", "Docker", "REST APIs"],
    ["UI/UX Design", "Figma", "Adobe XD", "HTML/CSS", "Responsive Design", "Accessibility", "Design Systems"],
    ["Project Management", "Agile/Scrum", "Team Leadership", "Strategic Planning", "Stakeholder Communication"],
  ],
  experience: [
    "Led development of a microservices architecture serving 1M+ daily active users, reducing API response times by 40%. Collaborated with cross-functional teams to deliver features 2 weeks ahead of schedule.",
    "Designed and implemented a real-time analytics dashboard that increased data visibility by 60%. Mentored a team of 4 junior developers, improving code review efficiency by 35%.",
    "Spearheaded the migration from monolithic to serverless architecture, reducing infrastructure costs by 50%. Established CI/CD pipelines that decreased deployment time from hours to minutes.",
  ],
  project: [
    "Built a full-stack e-commerce platform with real-time inventory management, payment processing via Stripe, and an admin dashboard. Achieved 99.9% uptime and processed over $500K in transactions.",
    "Developed an AI-powered content recommendation engine using collaborative filtering and NLP. Increased user engagement by 45% and average session duration by 30%.",
    "Created an open-source component library with 50+ reusable React components, comprehensive documentation, and 95% test coverage. Gained 2K+ GitHub stars within 6 months.",
  ],
};

export function ResumeProvider({ children }) {
  const [resumeData, setResumeData] = useState(defaultData);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [currentStep, setCurrentStep] = useState(0);

  const updatePersonal = useCallback((field, value) => {
    setResumeData(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value }
    }));
  }, []);

  const updateSection = useCallback((section, index, field, value) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    }));
  }, []);

  const addSectionItem = useCallback((section) => {
    const templates = {
      education: { institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '' },
      experience: { company: '', position: '', startDate: '', endDate: '', current: false, description: '' },
      projects: { name: '', description: '', technologies: '', link: '', github: '' },
      certifications: { name: '', issuer: '', date: '', link: '' },
      achievements: { title: '', description: '', date: '' },
    };
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], { id: Date.now(), ...templates[section] }]
    }));
  }, []);

  const removeSectionItem = useCallback((section, index) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  }, []);

  const setSkills = useCallback((skills) => {
    setResumeData(prev => ({ ...prev, skills }));
  }, []);

  const getAISuggestion = useCallback((type, index = 0) => {
    const suggestions = aiSuggestions[type];
    if (!suggestions) return '';
    return suggestions[index % suggestions.length];
  }, []);

  const value = {
    resumeData,
    setResumeData,
    selectedTemplate,
    setSelectedTemplate,
    currentStep,
    setCurrentStep,
    updatePersonal,
    updateSection,
    addSectionItem,
    removeSectionItem,
    setSkills,
    getAISuggestion,
    aiSuggestions,
  };

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
