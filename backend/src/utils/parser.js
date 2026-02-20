const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const fs = require('fs');

/**
 * Extract text from PDF file
 */
const extractPdfText = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  } catch (error) {
    throw new Error(`PDF parsing error: ${error.message}`);
  }
};

/**
 * Extract text from DOCX file
 */
const extractDocxText = async (filePath) => {
  try {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
  } catch (error) {
    throw new Error(`DOCX parsing error: ${error.message}`);
  }
};

/**
 * Main function to extract text from resume
 */
const extractResumeText = async (filePath, fileType) => {
  if (fileType === 'application/pdf') {
    return await extractPdfText(filePath);
  } else if (
    fileType ===
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    return await extractDocxText(filePath);
  } else {
    throw new Error('Unsupported file type');
  }
};

/**
 * Parse resume text to extract key information
 */
const parseResumeData = (text) => {
  const data = {
    name: extractName(text),
    email: extractEmail(text),
    phone: extractPhone(text),
    skills: extractSkills(text),
    education: extractEducation(text),
    experience: extractExperience(text),
    projects: extractProjects(text),
    fullText: text
  };
  return data;
};

const extractName = (text) => {
  // Get first meaningful line that looks like a name
  const lines = text.split('\n').filter(line => line.trim().length > 0);
  return lines[0]?.trim() || 'Not Found';
};

const extractEmail = (text) => {
  const emailRegex = /[\w\.-]+@[\w\.-]+\.\w+/g;
  const matches = text.match(emailRegex);
  return matches ? matches[0] : 'Not Found';
};

const extractPhone = (text) => {
  const phoneRegex = /(\+\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
  const matches = text.match(phoneRegex);
  return matches ? matches[0] : 'Not Found';
};

const extractSkills = (text) => {
  const skillsRegex = /(?:skills?|technical skills?)[:\n]+([\s\S]*?)(?=\n\n|\n[A-Z]|$)/i;
  const match = text.match(skillsRegex);
  if (match) {
    return match[1]
      .split(/[,\n]/)
      .map(skill => skill.trim())
      .filter(skill => skill.length > 0);
  }
  return [];
};

const extractEducation = (text) => {
  const educationRegex = /(?:education)[:\n]+([\s\S]*?)(?=\n\n|\n[A-Z]|$)/i;
  const match = text.match(educationRegex);
  return match ? match[1].trim() : 'Not Found';
};

const extractExperience = (text) => {
  const experienceRegex =
    /(?:experience|work experience)[:\n]+([\s\S]*?)(?=\n\n|\n[A-Z]|$)/i;
  const match = text.match(experienceRegex);
  return match ? match[1].trim() : 'Not Found';
};

const extractProjects = (text) => {
  const projectsRegex = /(?:projects?)[:\n]+([\s\S]*?)(?=\n\n|\n[A-Z]|$)/i;
  const match = text.match(projectsRegex);
  return match ? match[1].trim() : 'Not Found';
};

module.exports = {
  extractResumeText,
  parseResumeData
};
