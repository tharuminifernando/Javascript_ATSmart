import React from 'react';
import { CheckCircle2, XCircle, Info } from 'lucide-react';
import './AtsScore.css';

function AtsScore({ score, details }) {
  const getScoreColor = (score) => {
    if (score >= 80) return '#4ade80'; // Emerald 400
    if (score >= 50) return '#fbbf24'; // Amber 400
    return '#fb7185'; // Rose 400 
  };

  const getScoreStatus = (score) => {
    if (score >= 80) return 'Excellent match';
    if (score >= 50) return 'Good potential';
    return 'Action required';
  };

  // SVG Circle properties
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="ats-score glass-card">
      <div className="section-header-compact">
        <h2>ATS Score</h2>
      </div>
      <div className="score-display">
        <div className="score-circle-wrapper">
          <svg className="score-circle-svg" width="180" height="180">
            <circle
              className="score-circle-bg"
              cx="90"
              cy="90"
              r={radius}
            />
            <circle
              className="score-circle-fill"
              cx="90"
              cy="90"
              r={radius}
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: offset,
                stroke: getScoreColor(score)
              }}
            />
          </svg>
          <div className="score-content">
            <span className="score-number" style={{ color: getScoreColor(score) }}>{score}</span>
            <span className="score-label">OVERALL</span>
          </div>
        </div>
        <div className="score-status" style={{ color: getScoreColor(score) }}>
          {getScoreStatus(score)}
        </div>
      </div>

      <div className="criteria-section">
        <h3>Compliance Checklist</h3>
        <ul className="criteria-list">
          <li className={`criteria-item ${details.contactInfo ? 'passed' : 'failed'}`}>
            <span className="criteria-icon-lucide">
              {details.contactInfo ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
            </span>
            Contact Info Present
          </li>
          <li className={`criteria-item ${details.standardHeadings ? 'passed' : 'failed'}`}>
            <span className="criteria-icon-lucide">
              {details.standardHeadings ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
            </span>
            Standard Headings
          </li>
          <li className={`criteria-item ${details.hasSkills ? 'passed' : 'failed'}`}>
            <span className="criteria-icon-lucide">
              {details.hasSkills ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
            </span>
            Skills Section
          </li>
          <li className={`criteria-item ${details.hasEducation ? 'passed' : 'failed'}`}>
            <span className="criteria-icon-lucide">
              {details.hasEducation ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
            </span>
            Education Section
          </li>
          <li className={`criteria-item ${details.hasProjects ? 'passed' : 'failed'}`}>
            <span className="criteria-icon-lucide">
              {details.hasProjects ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
            </span>
            Projects Section
          </li>
        </ul>
      </div>

      <div className="ats-tip-box glass-card">
        <Info size={18} className="tip-icon" />
        <p>
          <strong>Expert Tip:</strong> ATS systems favor clean layouts without tables or images. Your current format is being analyzed for these key structural elements.
        </p>
      </div>
    </div>
  );
}

export default AtsScore;
