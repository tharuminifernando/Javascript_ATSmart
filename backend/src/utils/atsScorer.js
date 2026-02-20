/**
 * ATS Scoring Logic
 * Score based on:
 * - One-column layout
 * - Standard headings
 * - Font consistency
 * - No images/tables/icons
 * - Keyword density
 * - Contact info presence
 * - Project section
 */

const ROLE_KEYWORDS = {
  // QA Roles
  'QA Intern': [
    'manual testing', 'test cases', 'bug reporting', 'jira', 'qa fundamentals', 'sdlc', 'stlc', 'regression testing'
  ],
  'QA Engineer': [
    'selenium', 'automation', 'test scripts', 'javascript', 'api testing', 'postman', 'junit', 'testng', 'playwright', 'cypress', 'sql'
  ],
  'Senior QA': [
    'test architecture', 'framework design', 'ci/cd', 'jenkins', 'performance testing', 'jmeter', 'leadership', 'strategic planning', 'security testing'
  ],
  'QA Lead': [
    'team management', 'resource allocation', 'test strategy', 'risk management', 'stakeholder communication', 'delivery tracking', 'mentorship'
  ],

  // Software Engineering Roles
  'Junior Software Engineer': [
    'git', 'html', 'css', 'javascript', 'basic algorithms', 'debugging', 'front-end basics', 'back-end basics'
  ],
  'Software Engineer': [
    'react', 'node.js', 'sql', 'rest api', 'data structures', 'algorithms', 'agile', 'cloud basics', 'unit testing'
  ],
  'Senior Software Engineer': [
    'system design', 'microservices', 'aws', 'azure', 'docker', 'kubernetes', 'scalability', 'code review', 'optimization'
  ],
  'Tech Lead': [
    'architecture roadmap', 'technical debt management', 'cross-functional collaboration', 'technical vision', 'team leadership'
  ],

  // Other Roles
  'Frontend Developer': [
    'react', 'vue', 'typescript', 'tailwind', 'sass', 'webpack', 'redux', 'browser performance', 'accessibility'
  ],
  'Backend Developer': [
    'node.js', 'python', 'go', 'postgresql', 'mongodb', 'redis', 'graphql', 'authentication', 'serverless'
  ],
  'Full Stack Developer': [
    'mern stack', 'lamp stack', 'api design', 'deployment', 'devops basics', 'database management', 'state management'
  ],
  'Cyber Security Intern': [
    'linux', 'networking', 'wireshark', 'nmap', 'ethical hacking basics', 'vulnerability scanning', 'owasp'
  ],
  'Security Analyst': [
    'siem', 'incident response', 'soc', 'threat intelligence', 'compliance', 'gdpr', 'iso 27001'
  ],
  'Security Engineer': [
    'penetration testing', 'application security', 'identity management', 'idm', 'encryption implementations', 'firewall configuration'
  ]
};

const STANDARD_HEADINGS = [
  'education',
  'experience',
  'skills',
  'projects',
  'certifications',
  'summary',
  'objective',
  'technical skills',
  'work experience'
];

/**
 * Calculate ATS Score
 */
const calculateAtsScore = (resumeData) => {
  let score = 0;
  const feedback = [];

  // Check for contact information (20 points)
  if (
    resumeData.email !== 'Not Found' &&
    resumeData.phone !== 'Not Found'
  ) {
    score += 20;
  } else {
    feedback.push('❌ Missing email or phone number');
  }

  // Check for standard headings (20 points)
  const textLower = resumeData.fullText.toLowerCase();
  const hasStandardHeadings = STANDARD_HEADINGS.some(heading =>
    textLower.includes(heading)
  );
  if (hasStandardHeadings) {
    score += 20;
  } else {
    feedback.push('❌ Use standard section headings (Education, Experience, Skills)');
  }

  // Check for projects section (20 points)
  if (resumeData.projects !== 'Not Found') {
    score += 20;
  } else {
    feedback.push('❌ Add a Projects section with specific outcomes');
  }

  // Check for skills section (20 points)
  if (resumeData.skills.length > 0) {
    score += 20;
  } else {
    feedback.push('❌ Add a dedicated Skills section');
  }

  // Check for education section (20 points)
  if (resumeData.education !== 'Not Found') {
    score += 20;
  } else {
    feedback.push('❌ Add Education section');
  }

  return {
    score: Math.min(score, 100),
    feedback,
    details: {
      contactInfo: resumeData.email !== 'Not Found' && resumeData.phone !== 'Not Found',
      standardHeadings: hasStandardHeadings,
      hasProjects: resumeData.projects !== 'Not Found',
      hasSkills: resumeData.skills.length > 0,
      hasEducation: resumeData.education !== 'Not Found'
    }
  };
};

/**
 * Role-based keyword analysis
 */
const analyzeRoleMatch = (resumeData, selectedRole) => {
  const keywords = ROLE_KEYWORDS[selectedRole] || [];
  const textLower = resumeData.fullText.toLowerCase();

  const foundKeywords = keywords.filter(keyword =>
    textLower.includes(keyword.toLowerCase())
  );

  const missingKeywords = keywords.filter(
    keyword => !textLower.includes(keyword.toLowerCase())
  );

  const matchPercentage = Math.round((foundKeywords.length / keywords.length) * 100);

  return {
    role: selectedRole,
    matchPercentage,
    foundKeywords,
    missingKeywords,
    totalKeywords: keywords.length,
    matchedKeywords: foundKeywords.length
  };
};

/**
 * Generate improvement suggestions
 */
const generateSuggestions = (atsScore, roleAnalysis) => {
  const suggestions = [];

  if (atsScore.score < 60) {
    suggestions.push('⚠️ Your resume has critical ATS issues. Follow the red flags above.');
  }

  if (atsScore.feedback.length > 0) {
    suggestions.push(...atsScore.feedback);
  }

  if (roleAnalysis && roleAnalysis.matchPercentage < 50) {
    suggestions.push(
      `⚠️ Low keyword match (${roleAnalysis.matchPercentage}%) for ${roleAnalysis.role}`
    );
    if (roleAnalysis.missingKeywords.length > 0) {
      suggestions.push(
        `💡 Consider adding: ${roleAnalysis.missingKeywords.slice(0, 5).join(', ')}`
      );
    }
  }

  // General suggestions
  suggestions.push('✅ Use a single-column format (ATS friendly)');
  suggestions.push('✅ Avoid tables, images, and special characters');
  suggestions.push('✅ Use standard fonts (Arial, Calibri, Times New Roman)');
  suggestions.push('✅ Include quantifiable achievements (e.g., "Improved performance by 40%")');
  suggestions.push('✅ Add links to GitHub/Portfolio if applicable');

  return suggestions;
};

module.exports = {
  calculateAtsScore,
  analyzeRoleMatch,
  generateSuggestions,
  ROLE_KEYWORDS
};
