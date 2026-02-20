import React from 'react';
import { Lightbulb, ArrowRight, Check } from 'lucide-react';
import './Suggestions.css';

function Suggestions({ suggestions }) {
  return (
    <div className="suggestions glass-card">
      <div className="suggestions-header">
        <div className="suggestions-title-wrapper">
          <Lightbulb className="header-icon-lucide" size={24} />
          <h2>Expert Recommendations</h2>
        </div>
        <p>Specific actions to make your resume more ATS-friendly.</p>
      </div>

      <div className="suggestions-list">
        {suggestions.map((suggestion, idx) => (
          <div key={idx} className="suggestion-item">
            <Check size={16} className="item-check-icon" />
            <p>{suggestion}</p>
          </div>
        ))}
      </div>

      <div className="action-block glass-card">
        <h3>Master Your Next Steps</h3>
        <div className="next-steps-list">
          <div className="step-item">
            <div className="step-number">01</div>
            <div className="step-content">
              <strong>Refine</strong>
              <p>Implement changes based on the suggestions above.</p>
            </div>
          </div>
          <div className="step-item">
            <div className="step-number">02</div>
            <div className="step-content">
              <strong>Retest</strong>
              <p>Re-analyze your refined document to see your new score.</p>
            </div>
          </div>
          <div className="step-item">
            <div className="step-number">03</div>
            <div className="step-content">
              <strong>Apply</strong>
              <p>Apply to top roles with a globally optimized profile.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Suggestions;
