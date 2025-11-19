import React, { useEffect, useState } from 'react';
import './Header.css';

function Header({ backendStatus }) {
  const [version, setVersion] = useState('1.0.0');

  useEffect(() => {
    window.electron.getAppVersion().then(setVersion);
  }, []);

  const getStatusText = () => {
    switch (backendStatus) {
      case 'connected':
        return 'AI Ready';
      case 'disconnected':
        return 'AI Offline';
      case 'loading':
        return 'AI Loading...';
      default:
        return 'Checking...';
    }
  };

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="app-icon">🔍</div>
        <div className="app-title">
          <h1>AI Product Defect Inspector</h1>
          <span className="app-version">v{version}</span>
        </div>
      </div>
      <div className="header-right">
        <div className="status-indicator">
          <span className={`status-dot status-${backendStatus}`}></span>
          <span className="status-text">{getStatusText()}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
