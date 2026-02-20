import React, { useState } from 'react';
import axios from 'axios';
import { UploadCloud, FileText, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';
import './FileUpload.css';

function FileUpload({ onUpload, onAnalysisComplete, selectedRole }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      handleFileSelect(droppedFiles[0]);
    }
  };

  const handleFileSelect = (selectedFile) => {
    const validTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp'
    ];
    const maxSize = 5 * 1024 * 1024; // 5MB

    setError(null);

    if (!validTypes.includes(selectedFile.type)) {
      setError('Invalid file type. Please upload PDF, DOCX, or image (JPG, PNG, GIF)');
      return;
    }

    if (selectedFile.size > maxSize) {
      setError('File size exceeds 5MB limit');
      return;
    }

    setFile(selectedFile);
  };

  const handleInputChange = (e) => {
    if (e.target.files.length > 0) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file first');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('resume', file);

      const uploadResponse = await axios.post('/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (uploadResponse.data.success) {
        const resumeText = uploadResponse.data.data;
        onUpload(resumeText);

        const fullText = Object.values(resumeText).join(' ');
        const analyzeResponse = await axios.post('/api/analyze', {
          resumeText: fullText,
          selectedRole: selectedRole
        });

        if (analyzeResponse.data.success) {
          onAnalysisComplete(analyzeResponse.data.data);
        }
      }
    } catch (err) {
      setError(`Error: ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="file-upload">
      <div
        className={`upload-area ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="upload-icon-wrapper">
          {file ? <FileText size={48} className="file-icon-lucide" /> : <UploadCloud size={48} className="upload-icon-lucide" />}
        </div>
        <h3>{file ? 'Ready to Analyze' : 'Drag & Drop Your Resume'}</h3>
        <p>{file ? file.name : 'or click to browse from your computer'}</p>
        {!file && (
          <label className="file-input-label">
            <input
              type="file"
              accept=".pdf,.docx,.jpg,.jpeg,.png,.gif,.webp"
              onChange={handleInputChange}
              style={{ display: 'none' }}
            />
            Browse Files
          </label>
        )}
      </div>

      {file && (
        <div className="file-info-bar glass-card">
          <CheckCircle size={20} className="success-icon" />
          <div className="file-details">
            <span className="file-name">{file.name}</span>
            <span className="file-size">{(file.size / 1024).toFixed(1)} KB</span>
          </div>
        </div>
      )}

      {error && (
        <div className="error-message-bar glass-card">
          <AlertTriangle size={20} className="error-icon" />
          {error}
        </div>
      )}

      <div className="analyze-btn-container">
        <button
          className="btn-primary analyze-btn"
          onClick={handleUpload}
          disabled={!file || loading}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              Analyzing...
            </>
          ) : (
            <>🚀 Analyze Resume</>
          )}
        </button>
      </div>
    </div>
  );
}

export default FileUpload;
