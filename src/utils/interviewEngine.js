/**
 * AI Interview Engine
 * Adaptive question flow that builds a resume from a conversation.
 */

// ─── Profile-Specific Question Trees ────────────────────────────────
const questionTrees = {
  // ── Stage 0: Identify profile ──
  profileType: {
    id: 'profileType',
    text: "Welcome! I'm your AI resume coach. Let's build a strong, tailored resume together.\n\nTo get started, which best describes you?",
    options: ['Student', 'Researcher', 'Industry Professional', 'PhD Applicant', 'Fresher / Recent Graduate', 'Experienced Professional'],
    field: 'profileType',
    stage: 'profile',
  },

  // ── Stage 1: Personal basics ──
  fullName: {
    id: 'fullName',
    text: "Great. Let's start with the basics.\n\nWhat is your full name?",
    field: 'personal.fullName',
    stage: 'personal',
  },
  title: {
    id: 'title',
    text: "What is your current job title or professional role? (e.g., \"Research Chemist\", \"Computer Science Student\", \"Software Engineer\")",
    field: 'personal.title',
    stage: 'personal',
  },
  email: {
    id: 'email',
    text: "What email address would you like on the resume?",
    field: 'personal.email',
    stage: 'personal',
  },
  location: {
    id: 'location',
    text: "Which city and country are you based in?",
    field: 'personal.location',
    stage: 'personal',
  },

  // ── Stage 2: Education ──
  education: {
    id: 'education',
    text: "Let's cover your education.\n\nWhat is your highest degree? Include the degree type, field, institution, and year of completion.",
    field: 'education',
    stage: 'education',
  },
  educationMore: {
    id: 'educationMore',
    text: "Do you have any other degrees or relevant coursework you'd like to include? If not, just say \"no\".",
    field: 'educationExtra',
    stage: 'education',
  },

  // ── Stage 3: Experience (profile-adaptive) ──
  experienceOverview: {
    id: 'experienceOverview',
    text: "Now let's talk about your work experience.\n\nWhat was your most recent (or current) role? Include the company name, your title, and how long you've been there.",
    field: 'experience',
    stage: 'experience',
  },

  // ── Researcher-specific ──
  researchArea: {
    id: 'researchArea',
    text: "What is your primary research area or specialization? (e.g., organic synthesis, machine learning, molecular biology)",
    field: 'researchArea',
    stage: 'experience',
  },
  researchTechniques: {
    id: 'researchTechniques',
    text: "What specific techniques, instruments, or methods do you use regularly in your research?",
    field: 'researchTechniques',
    stage: 'experience',
  },
  researchOutput: {
    id: 'researchOutput',
    text: "What outputs has your research produced? (e.g., publications, patents, conference presentations, datasets, reports)",
    field: 'researchOutput',
    stage: 'experience',
  },
  researchImpact: {
    id: 'researchImpact',
    text: "Can you describe one specific achievement or result from your research? I'm looking for numbers or outcomes — like \"synthesized 15 novel compounds\" or \"reduced analysis time by 40%.\"",
    field: 'researchImpact',
    stage: 'experience',
  },

  // ── Industry-specific ──
  industryRole: {
    id: 'industryRole',
    text: "Describe your main responsibilities in your current or most recent role. What does a typical workday look like?",
    field: 'industryRole',
    stage: 'experience',
  },
  industryTools: {
    id: 'industryTools',
    text: "What tools, software, platforms, or technologies do you use in this role?",
    field: 'industryTools',
    stage: 'experience',
  },
  industryImpact: {
    id: 'industryImpact',
    text: "What's a measurable result you achieved? For example: \"Increased throughput by 30%\" or \"Managed a team of 8 across 3 projects.\"",
    field: 'industryImpact',
    stage: 'experience',
  },
  industryTeam: {
    id: 'industryTeam',
    text: "Did you lead or collaborate with a team? If so, how large was it and what was your role in the team?",
    field: 'industryTeam',
    stage: 'experience',
  },

  // ── Student / Fresher specific ──
  internship: {
    id: 'internship',
    text: "Have you completed any internships, co-ops, or relevant part-time work? If yes, describe the most important one.",
    field: 'internship',
    stage: 'experience',
  },
  academicProject: {
    id: 'academicProject',
    text: "Tell me about a significant academic project you worked on. What did you build, research, or accomplish?",
    field: 'academicProject',
    stage: 'experience',
  },

  // ── PhD Applicant specific ──
  phdMotivation: {
    id: 'phdMotivation',
    text: "What specific research problems are you hoping to investigate during your PhD?",
    field: 'phdMotivation',
    stage: 'experience',
  },
  publications: {
    id: 'publications',
    text: "Do you have any publications, preprints, or manuscripts in preparation? If yes, give me the details.",
    field: 'publications',
    stage: 'experience',
  },

  // ── Experience follow-up ──
  moreExperience: {
    id: 'moreExperience',
    text: "Do you have any other roles or positions worth including? (Previous jobs, volunteering, teaching.) If not, say \"no.\"",
    field: 'moreExperience',
    stage: 'experience',
  },

  // ── Stage 4: Skills ──
  technicalSkills: {
    id: 'technicalSkills',
    text: "What are your key technical skills? List the tools, languages, frameworks, lab techniques, or software you're most proficient in.",
    field: 'technicalSkills',
    stage: 'skills',
  },
  softSkills: {
    id: 'softSkills',
    text: "What soft skills or professional competencies would you like to highlight? (e.g., leadership, project management, cross-functional collaboration, scientific writing)",
    field: 'softSkills',
    stage: 'skills',
  },

  // ── Stage 5: Projects ──
  projects: {
    id: 'projects',
    text: "Do you have any notable projects (personal, open-source, or professional) that demonstrate your abilities? Describe the most impressive one.",
    field: 'projects',
    stage: 'projects',
  },
  moreProjects: {
    id: 'moreProjects',
    text: "Any other projects you'd like to include? If not, say \"no.\"",
    field: 'moreProjects',
    stage: 'projects',
  },

  // ── Stage 6: Certifications ──
  certifications: {
    id: 'certifications',
    text: "Do you hold any certifications, licenses, or completed any professional courses? (e.g., AWS Certified, PMP, Coursera/edX specializations)",
    field: 'certifications',
    stage: 'certifications',
  },

  // ── Stage 7: Achievements ──
  achievements: {
    id: 'achievements',
    text: "List any awards, honors, scholarships, or notable recognitions you've received.",
    field: 'achievements',
    stage: 'achievements',
  },

  // ── Stage 8: Summary / Goals ──
  careerGoal: {
    id: 'careerGoal',
    text: "Finally — in one or two sentences, what type of role or opportunity are you targeting with this resume?",
    field: 'careerGoal',
    stage: 'summary',
  },
};

// ─── Question Flow Per Profile ──────────────────────────────────────
const profileFlows = {
  'Student': [
    'fullName', 'title', 'email', 'location',
    'education', 'educationMore',
    'internship', 'academicProject', 'moreExperience',
    'technicalSkills', 'softSkills',
    'projects', 'moreProjects',
    'certifications', 'achievements', 'careerGoal',
  ],
  'Researcher': [
    'fullName', 'title', 'email', 'location',
    'education', 'educationMore',
    'researchArea', 'researchTechniques', 'researchOutput', 'researchImpact', 'moreExperience',
    'technicalSkills', 'softSkills',
    'projects', 'moreProjects',
    'certifications', 'achievements', 'careerGoal',
  ],
  'Industry Professional': [
    'fullName', 'title', 'email', 'location',
    'education', 'educationMore',
    'experienceOverview', 'industryRole', 'industryTools', 'industryImpact', 'industryTeam', 'moreExperience',
    'technicalSkills', 'softSkills',
    'projects', 'moreProjects',
    'certifications', 'achievements', 'careerGoal',
  ],
  'PhD Applicant': [
    'fullName', 'title', 'email', 'location',
    'education', 'educationMore',
    'researchArea', 'researchTechniques', 'phdMotivation', 'publications', 'researchImpact', 'moreExperience',
    'technicalSkills', 'softSkills',
    'projects', 'moreProjects',
    'certifications', 'achievements', 'careerGoal',
  ],
  'Fresher / Recent Graduate': [
    'fullName', 'title', 'email', 'location',
    'education', 'educationMore',
    'internship', 'academicProject', 'moreExperience',
    'technicalSkills', 'softSkills',
    'projects', 'moreProjects',
    'certifications', 'achievements', 'careerGoal',
  ],
  'Experienced Professional': [
    'fullName', 'title', 'email', 'location',
    'education', 'educationMore',
    'experienceOverview', 'industryRole', 'industryTools', 'industryImpact', 'industryTeam', 'moreExperience',
    'technicalSkills', 'softSkills',
    'projects', 'moreProjects',
    'certifications', 'achievements', 'careerGoal',
  ],
};

// ─── Strong Action Verbs ────────────────────────────────────────────
const actionVerbs = {
  research: ['Conducted', 'Investigated', 'Analyzed', 'Characterized', 'Synthesized', 'Developed', 'Optimized', 'Evaluated', 'Designed', 'Validated'],
  industry: ['Spearheaded', 'Implemented', 'Streamlined', 'Delivered', 'Managed', 'Engineered', 'Automated', 'Scaled', 'Reduced', 'Increased'],
  student: ['Completed', 'Built', 'Designed', 'Collaborated', 'Presented', 'Researched', 'Developed', 'Led', 'Coordinated', 'Contributed'],
  general: ['Achieved', 'Directed', 'Established', 'Facilitated', 'Generated', 'Launched', 'Mentored', 'Produced', 'Resolved', 'Transformed'],
};

// ─── Resume Generator ───────────────────────────────────────────────
function generateResume(answers, profileType) {
  const profile = profileType || 'general';
  const verbSet = profileType?.includes('Research') || profileType?.includes('PhD')
    ? actionVerbs.research
    : profileType?.includes('Student') || profileType?.includes('Fresher')
      ? actionVerbs.student
      : actionVerbs.industry;

  // Build professional summary
  const name = answers['personal.fullName'] || 'Professional';
  const title = answers['personal.title'] || '';
  const goal = answers['careerGoal'] || '';
  const area = answers['researchArea'] || '';

  let summary = '';
  if (profileType?.includes('PhD')) {
    summary = `${title} with expertise in ${area || 'specialized research'}. ${goal ? `Seeking opportunities in ${goal}.` : ''} Combines rigorous analytical methodology with hands-on research experience to drive meaningful scientific outcomes.`;
  } else if (profileType?.includes('Research')) {
    summary = `${title} specializing in ${area || 'applied research'}. Brings a strong foundation in experimental design, data analysis, and technical problem-solving. ${goal ? `Targeting roles in ${goal}.` : ''}`;
  } else if (profileType?.includes('Student') || profileType?.includes('Fresher')) {
    summary = `${title || 'Recent graduate'} with a strong academic foundation and hands-on project experience. ${goal ? `Seeking opportunities in ${goal}.` : ''} Combines technical competency with a drive to contribute to impactful work.`;
  } else {
    summary = `Results-driven ${title || 'professional'} with demonstrated expertise in delivering measurable outcomes. ${goal ? `Targeting ${goal}.` : ''} Proven ability to leverage technical skills and cross-functional collaboration to solve complex challenges.`;
  }

  // Parse skills
  const techSkills = answers['technicalSkills']?.split(/[,;]/).map(s => s.trim()).filter(Boolean) || [];
  const softSkillsList = answers['softSkills']?.split(/[,;]/).map(s => s.trim()).filter(Boolean) || [];

  // Build experience bullets
  const experienceBullets = [];
  const expFields = ['experience', 'industryRole', 'industryImpact', 'industryTeam', 'researchArea', 'researchTechniques', 'researchOutput', 'researchImpact', 'internship', 'academicProject'];
  expFields.forEach(f => {
    const val = answers[f];
    if (val && val.toLowerCase() !== 'no' && val.toLowerCase() !== 'none' && val.trim().length > 5) {
      experienceBullets.push(enhanceBullet(val, verbSet));
    }
  });

  // More experience
  const moreExp = answers['moreExperience'];
  if (moreExp && moreExp.toLowerCase() !== 'no' && moreExp.toLowerCase() !== 'none') {
    experienceBullets.push(enhanceBullet(moreExp, verbSet));
  }

  // Build projects
  const projectBullets = [];
  const proj = answers['projects'];
  if (proj && proj.toLowerCase() !== 'no' && proj.toLowerCase() !== 'none') {
    projectBullets.push(enhanceBullet(proj, verbSet));
  }
  const moreProj = answers['moreProjects'];
  if (moreProj && moreProj.toLowerCase() !== 'no' && moreProj.toLowerCase() !== 'none') {
    projectBullets.push(enhanceBullet(moreProj, verbSet));
  }

  // Education
  const education = answers['education'] || '';
  const educationExtra = answers['educationExtra'] || '';

  // Certifications
  const certifications = answers['certifications'] || '';

  // Achievements
  const achievements = answers['achievements'] || '';

  // Publications
  const publications = answers['publications'] || '';

  // AI Suggestions
  const suggestions = generateSuggestions(answers, profileType);

  return {
    name,
    title,
    email: answers['personal.email'] || '',
    location: answers['personal.location'] || '',
    summary: summary.trim(),
    skills: [...techSkills, ...softSkillsList],
    education,
    educationExtra: educationExtra.toLowerCase() !== 'no' ? educationExtra : '',
    experience: experienceBullets,
    projects: projectBullets,
    certifications: certifications.toLowerCase() !== 'no' && certifications.toLowerCase() !== 'none' ? certifications : '',
    achievements: achievements.toLowerCase() !== 'no' && achievements.toLowerCase() !== 'none' ? achievements : '',
    publications: publications && publications.toLowerCase() !== 'no' && publications.toLowerCase() !== 'none' ? publications : '',
    suggestions,
    profileType,
  };
}

function enhanceBullet(text, verbs) {
  let bullet = text.trim();
  // Capitalize first letter
  bullet = bullet.charAt(0).toUpperCase() + bullet.slice(1);
  // Add period if missing
  if (!bullet.endsWith('.')) bullet += '.';
  // If doesn't start with a strong verb, try to improve
  const startsWithVerb = verbs.some(v => bullet.toLowerCase().startsWith(v.toLowerCase()));
  if (!startsWithVerb && bullet.toLowerCase().startsWith('i ')) {
    // Remove "I " and capitalize
    bullet = bullet.slice(2);
    bullet = bullet.charAt(0).toUpperCase() + bullet.slice(1);
  }
  return bullet;
}

function generateSuggestions(answers, profileType) {
  const suggestions = [];

  if (!answers['personal.location']) {
    suggestions.push('Consider adding your location — many recruiters filter by geography.');
  }

  const exp = answers['industryImpact'] || answers['researchImpact'] || '';
  if (exp && !/\d/.test(exp)) {
    suggestions.push('Your experience description could be stronger with specific numbers. Try adding metrics like percentages, team sizes, or timeframes.');
  }

  if (!answers['certifications'] || answers['certifications'].toLowerCase() === 'no') {
    suggestions.push('Adding relevant certifications (even free ones from Coursera or edX) can strengthen your resume significantly.');
  }

  if (!answers['achievements'] || answers['achievements'].toLowerCase() === 'no') {
    suggestions.push('Consider including academic honors, scholarships, or competition placements — even small ones add credibility.');
  }

  const skills = answers['technicalSkills'] || '';
  if (skills.split(/[,;]/).length < 5) {
    suggestions.push('Consider expanding your skills section. Aim for 8–12 targeted skills that match job descriptions in your field.');
  }

  if (profileType?.includes('PhD') && (!answers['publications'] || answers['publications'].toLowerCase() === 'no')) {
    suggestions.push('For PhD applications, even a manuscript "in preparation" or a conference poster is worth listing.');
  }

  if (suggestions.length === 0) {
    suggestions.push('Your resume content looks strong! Consider having it reviewed by a peer in your field for final polish.');
  }

  return suggestions;
}

// ─── Get initial question ───────────────────────────────────────────
function getInitialQuestion() {
  return questionTrees.profileType;
}

// ─── Get next question ──────────────────────────────────────────────
function getNextQuestion(profileType, currentIndex) {
  const flow = profileFlows[profileType];
  if (!flow || currentIndex >= flow.length) return null;
  const questionId = flow[currentIndex];
  return questionTrees[questionId] || null;
}

// ─── Get total questions for profile ────────────────────────────────
function getTotalQuestions(profileType) {
  const flow = profileFlows[profileType];
  return flow ? flow.length : 0;
}

export { getInitialQuestion, getNextQuestion, getTotalQuestions, generateResume, questionTrees, profileFlows };
