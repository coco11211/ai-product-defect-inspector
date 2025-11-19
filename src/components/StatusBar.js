import React from 'react';
import './StatusBar.css';

function StatusBar({ selectedCount, resultsCount, isAnalyzing }) {
  return (
    <footer className="status-bar">
      <div className="status-item">
        <span className="status-label">Selected:</span>
        <span className="status-value">{selectedCount} image{selectedCount !== 1 ? 's' : ''}</span>
      </div>
      <div className="status-divider"></div>
      <div className="status-item">
        <span className="status-label">Analyzed:</span>
        <span className="status-value">{resultsCount} total</span>
      </div>
      <div className="status-divider"></div>
      <div className="status-item">
        <span className="status-label">Status:</span>
        <span className={`status-value ${isAnalyzing ? 'analyzing' : ''}`}>
          {isAnalyzing ? 'Analyzing...' : 'Ready'}
        </span>
      </div>
    </footer>
  );
}

export default StatusBar;
