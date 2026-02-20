import React from 'react';
import { Target, Search, FileEdit, Zap, BarChart3, Clock, Sparkles } from 'lucide-react';
import './HomePage.css';

function HomePage({ onStart }) {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-badge">
          <Sparkles size={14} className="badge-icon" />
          Next-Gen Resume Analysis
        </div>
        <h1 className="hero-title">Elevate Your Career with <span className="text-gradient">AI-Powered</span> Insights</h1>
        <p className="hero-subtitle">
          Don't let your resume get lost in the ATS. Get instant, actionable feedback and optimize your path to your dream job.
        </p>
        <div className="hero-cta">
          <button className="btn-primary" onClick={onStart}>
            Start Free Analysis <Zap size={18} className="btn-icon-lucide" />
          </button>
          <p className="cta-note">No credit card required. PDF & DOCX supported.</p>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">Everything you need to succeed</h2>
        <div className="features-grid">
          <div className="feature-card glass-card">
            <div className="feature-icon-wrapper">
              <Target size={32} />
            </div>
            <h3>ATS Score</h3>
            <p>Precise scoring based on industry-standard ATS algorithms and formatting rules.</p>
          </div>

          <div className="feature-card glass-card">
            <div className="feature-icon-wrapper">
              <Search size={32} />
            </div>
            <h3>Keyword Analysis</h3>
            <p>Find missing industry-specific keywords and phrases for your target role.</p>
          </div>

          <div className="feature-card glass-card">
            <div className="feature-icon-wrapper">
              <FileEdit size={32} />
            </div>
            <h3>Smart Suggestions</h3>
            <p>Get actionable tips on layout, contact info, and section improvements.</p>
          </div>

          <div className="feature-card glass-card">
            <div className="feature-icon-wrapper">
              <BarChart3 size={32} />
            </div>
            <h3>Role Match</h3>
            <p>See how well you align with specific career paths and seniority levels.</p>
          </div>
        </div>
      </section>

      <section className="info-section glass-card">
        <div className="info-content">
          <div className="info-text">
            <h2>Why Resume Intelligence?</h2>
            <p>In today's competitive job market, your resume is your first impression. Let our professional intelligence engine ensure it's a great one.</p>
            <ul className="info-list">
              <li>
                <div className="info-list-icon">
                  <Clock size={18} />
                </div>
                Detailed analysis in seconds.
              </li>
              <li>
                <div className="info-list-icon">
                  <Target size={18} />
                </div>
                Tailored for modern hiring systems.
              </li>
              <li>
                <div className="info-list-icon">
                  <Search size={18} />
                </div>
                Uncover hidden structural issues.
              </li>
            </ul>
          </div>
          <div className="info-visual">
            <div className="stat-pill float-animation">
              <span className="stat-label">System Accuracy</span>
              <span className="stat-value">99.8%</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
