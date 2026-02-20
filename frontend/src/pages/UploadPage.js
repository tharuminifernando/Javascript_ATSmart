import React, { useState } from 'react';
import { Briefcase, Info, FileText, CheckCircle } from 'lucide-react';
import FileUpload from '../components/FileUpload';
import './UploadPage.css';

const ROLE_CATEGORIES = {
  'Quality Assurance': ['QA Intern', 'QA Engineer', 'Senior QA', 'QA Lead'],
  'Software Engineering': ['Junior Software Engineer', 'Software Engineer', 'Senior Software Engineer', 'Tech Lead'],
  'Development': ['Frontend Developer', 'Backend Developer', 'Full Stack Developer'],
  'Security': ['Cyber Security Intern', 'Security Analyst', 'Security Engineer']
};

function UploadPage({ onComplete }) {
  const [selectedRole, setSelectedRole] = useState('Software Engineer');

  return (
    <div className="upload-page">
      <div className="upload-header">
        <h1 className="hero-title">Analyze Your <span className="text-gradient">Resume</span></h1>
        <p className="hero-subtitle">Optimize your profile for ATS success in minutes.</p>
      </div>

      <div className="upload-layout">
        <div className="upload-main glass-card">
          <FileUpload onUpload={() => { }} onAnalysisComplete={onComplete} selectedRole={selectedRole} />
        </div>

        <div className="upload-sidebar">
          <section className="role-section glass-card">
            <div className="section-title-wrapper">
              <Briefcase className="section-icon-lucide" size={20} />
              <h2>Target Role</h2>
            </div>
            <p>Select the role you're applying for to get tailored keyword insights.</p>

            <div className="role-categories-wrapper">
              {Object.entries(ROLE_CATEGORIES).map(([category, roles]) => (
                <div key={category} className="role-category-group">
                  <h3>{category}</h3>
                  <div className="role-grid">
                    {roles.map(role => (
                      <button
                        key={role}
                        className={`role-tag ${selectedRole === role ? 'active' : ''}`}
                        onClick={() => setSelectedRole(role)}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="requirements-section glass-card">
            <div className="section-title-wrapper">
              <Info className="section-icon-lucide" size={20} />
              <h3>File Guidelines</h3>
            </div>
            <ul className="guide-list">
              <li>
                <div className="guide-icon-wrapper">
                  <FileText size={18} />
                </div>
                <div className="guide-text">
                  <strong>Standard Formats</strong>
                  <p>PDF, DOCX, JPG, PNG supported.</p>
                </div>
              </li>
              <li>
                <div className="guide-icon-wrapper">
                  <CheckCircle size={18} />
                </div>
                <div className="guide-text">
                  <strong>Max Size 5MB</strong>
                  <p>Keeps processing fast and efficient.</p>
                </div>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default UploadPage;
