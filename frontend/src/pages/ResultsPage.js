import React from 'react';
import { ArrowLeft, LayoutDashboard, FileText, Share2 } from 'lucide-react';
import AtsScore from '../components/AtsScore';
import RoleAnalysis from '../components/RoleAnalysis';
import Suggestions from '../components/Suggestions';
import './ResultsPage.css';

function ResultsPage({ results, onBack }) {
  return (
    <div className="results-page">
      <div className="results-header-actions">
        <button className="btn-back" onClick={onBack}>
          <ArrowLeft size={18} /> Back to Upload
        </button>
        <div className="header-meta">
          <LayoutDashboard size={20} className="header-meta-icon" />
          <span>Analysis Dashboard</span>
        </div>
      </div>

      <div className="results-grid">
        {/* Quick Stats Banner */}
        <div className="stats-banner glass-card full-width">
          <div className="stat-item">
            <div className="stat-icon-wrapper">
              <FileText size={20} />
            </div>
            <div className="stat-details">
              <strong>Parsed Content</strong>
              <p>Full resume structure identified</p>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon-wrapper">
              <Share2 size={20} />
            </div>
            <div className="stat-details">
              <strong>Industry Match</strong>
              <p>Comparing against {results.roleAnalysis?.role || 'Selected Role'}</p>
            </div>
          </div>
        </div>

        {/* Main Analysis Area */}
        <div className="analysis-main grid-row">
          <AtsScore score={results.atsScore} details={results.atsDetails} />
          <RoleAnalysis analysis={results.roleAnalysis} />
        </div>

        {/* Suggestions Area */}
        <div className="analysis-secondary full-width">
          <Suggestions suggestions={results.suggestions} />
        </div>
      </div>

      <section className="parsed-data-section glass-card">
        <h2><span className="section-icon">📑</span> Document Intelligence</h2>
        <div className="data-cards">
          <div className="data-card">
            <span className="data-label">Candidate Name</span>
            <div className="data-value">{results.parsedData.name || 'Not detected'}</div>
          </div>
          <div className="data-card">
            <span className="data-label">Contact Email</span>
            <div className="data-value">{results.parsedData.email || 'Not detected'}</div>
          </div>
          <div className="data-card">
            <span className="data-label">Contact Phone</span>
            <div className="data-value">{results.parsedData.phone || 'Not detected'}</div>
          </div>
          <div className="data-card full-width">
            <span className="data-label">Key Skills Detected</span>
            <div className="skills-tags">
              {results.parsedData.skills.length > 0 ? (
                results.parsedData.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))
              ) : (
                <p className="no-data">No specific skills were extracted.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ResultsPage;
