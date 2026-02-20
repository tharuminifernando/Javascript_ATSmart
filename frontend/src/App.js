import React, { useState } from 'react';
import { FileSearch } from 'lucide-react';
import './App.css';
import HomePage from './pages/HomePage';
import UploadPage from './pages/UploadPage';
import ResultsPage from './pages/ResultsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [analysisResults, setAnalysisResults] = useState(null);

  const handleStartAnalysis = () => {
    setCurrentPage('upload');
  };

  const handleAnalysisComplete = (results) => {
    setAnalysisResults(results);
    setCurrentPage('results');
  };

  const handleBackHome = () => {
    setCurrentPage('home');
    setAnalysisResults(null);
  };

  return (
    <div className="app-wrapper">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo" onClick={handleBackHome}>
            <div className="logo-icon-wrapper">
              <FileSearch className="logo-icon-lucide" size={24} />
            </div>
            <span className="logo-text">AYSmart</span>
          </div>
          <div className="nav-links">
            <button className={`nav-link ${currentPage === 'home' ? 'active' : ''}`} onClick={handleBackHome}>Home</button>
            <button className={`nav-link ${currentPage === 'upload' ? 'active' : ''}`} onClick={handleStartAnalysis}>Analyze</button>
          </div>
        </div>
      </nav>

      <main className="main-content">
        {currentPage === 'home' && <HomePage onStart={handleStartAnalysis} />}
        {currentPage === 'upload' && <UploadPage onComplete={handleAnalysisComplete} />}
        {currentPage === 'results' && (
          <ResultsPage results={analysisResults} onBack={handleBackHome} />
        )}
      </main>

      <footer className="footer">
        <p>© 2026 AYSmart. Optimized for ATS success. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
