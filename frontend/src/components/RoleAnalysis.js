import React from 'react';
import { CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';
import './RoleAnalysis.css';

function RoleAnalysis({ analysis }) {
  if (!analysis) return null;

  return (
    <div className="role-analysis glass-card">
      <div className="role-header">
        <div className="role-title-group">
          <TrendingUp className="role-header-icon" size={24} />
          <h2>Role Analysis</h2>
        </div>
        <div className="role-name-badge">{analysis.role}</div>
      </div>

      <div className="match-percentage-container">
        <div className="match-bar-info">
          <span>Match Score</span>
          <span className="percentage-text">{analysis.matchPercentage}%</span>
        </div>
        <div className="percentage-bar">
          <div
            className="percentage-fill"
            style={{ width: `${analysis.matchPercentage}%` }}
          ></div>
        </div>
      </div>

      <div className="keywords-grid">
        <div className="keywords-block">
          <h3>
            <CheckCircle className="status-icon-found" size={18} />
            Found Keywords
          </h3>
          <div className="keyword-list">
            {analysis.foundKeywords.length > 0 ? (
              analysis.foundKeywords.map((keyword, idx) => (
                <span key={idx} className="keyword-tag found">
                  {keyword}
                </span>
              ))
            ) : (
              <p className="no-keywords">No matching keywords found</p>
            )}
          </div>
        </div>

        <div className="keywords-block">
          <h3>
            <AlertCircle className="status-icon-missing" size={18} />
            Missing Keywords
          </h3>
          <div className="keyword-list">
            {analysis.missingKeywords.length > 0 ? (
              analysis.missingKeywords.map((keyword, idx) => (
                <span key={idx} className="keyword-tag missing">
                  {keyword}
                </span>
              ))
            ) : (
              <p className="no-keywords">Great! You have all keywords</p>
            )}
          </div>
        </div>
      </div>

      <div className="match-stats-banner glass-card">
        <p>
          You matched <strong>{analysis.matchedKeywords}</strong> out of{' '}
          <strong>{analysis.totalKeywords}</strong> industry keywords for this role.
        </p>
      </div>
    </div>
  );
}

export default RoleAnalysis;
