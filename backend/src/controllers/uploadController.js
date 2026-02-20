const fs = require('fs');
const { extractResumeText, parseResumeData } = require('../utils/parser');
const { extractImageText } = require('../utils/imageParser');

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const filePath = req.file.path;
    const fileType = req.file.mimetype;

    // Extract text from resume based on file type
    let resumeText;
    if (fileType.startsWith('image/')) {
      // Handle image files with OCR
      resumeText = await extractImageText(filePath);
    } else {
      // Handle PDF and DOCX files
      resumeText = await extractResumeText(filePath, fileType);
    }

    // Parse resume data
    const resumeData = parseResumeData(resumeText);

    // Clean up uploaded file
    fs.unlinkSync(filePath);

    res.json({
      success: true,
      message: 'Resume uploaded and parsed successfully',
      data: {
        name: resumeData.name,
        email: resumeData.email,
        phone: resumeData.phone,
        skills: resumeData.skills,
        education: resumeData.education,
        experience: resumeData.experience,
        projects: resumeData.projects
      }
    });
  } catch (error) {
    // Clean up file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
