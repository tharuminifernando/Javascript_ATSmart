const { parseResumeData } = require('../utils/parser');
const {
  calculateAtsScore,
  analyzeRoleMatch,
  generateSuggestions
} = require('../utils/atsScorer');

exports.analyzeResume = async (req, res) => {
  try {
    const { resumeText, selectedRole } = req.body;

    if (!resumeText) {
      return res.status(400).json({
        success: false,
        message: 'Resume text is required'
      });
    }

    // Parse resume data
    const resumeData = parseResumeData(resumeText);

    // Calculate ATS score
    const atsScore = calculateAtsScore(resumeData);

    // Analyze role match if role is selected
    let roleAnalysis = null;
    if (selectedRole) {
      roleAnalysis = analyzeRoleMatch(resumeData, selectedRole);
    }

    // Generate suggestions
    const suggestions = generateSuggestions(atsScore, roleAnalysis);

    res.json({
      success: true,
      data: {
        atsScore: atsScore.score,
        atsDetails: atsScore.details,
        roleAnalysis,
        suggestions,
        parsedData: resumeData
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
