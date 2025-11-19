import React, { useState } from 'react';
import './Settings.css';

function Settings({ settings, onSettingsChange }) {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleChange = (key, value) => {
    const newSettings = { ...localSettings, [key]: value };
    setLocalSettings(newSettings);
  };

  const handleSave = () => {
    onSettingsChange(localSettings);
    alert('Settings saved successfully!');
  };

  const handleReset = () => {
    const defaultSettings = {
      confidenceThreshold: 0.6,
      autoSave: true,
      theme: 'light'
    };
    setLocalSettings(defaultSettings);
    onSettingsChange(defaultSettings);
    alert('Settings reset to defaults!');
  };

  return (
    <div className="settings">
      <div className="settings-header">
        <h2>Settings</h2>
      </div>

      <div className="settings-content">
        <div className="card">
          <div className="card-header">Detection Settings</div>
          <div className="card-body">
            <div className="setting-item">
              <div className="setting-info">
                <label className="setting-label">Confidence Threshold</label>
                <p className="setting-description">
                  Minimum confidence level for defect detection (0.0 - 1.0)
                </p>
              </div>
              <div className="setting-control">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={localSettings.confidenceThreshold}
                  onChange={(e) => handleChange('confidenceThreshold', parseFloat(e.target.value))}
                  className="slider"
                />
                <span className="setting-value">
                  {localSettings.confidenceThreshold.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">Application Settings</div>
          <div className="card-body">
            <div className="setting-item">
              <div className="setting-info">
                <label className="setting-label">Auto-save Results</label>
                <p className="setting-description">
                  Automatically save analysis results
                </p>
              </div>
              <div className="setting-control">
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={localSettings.autoSave}
                    onChange={(e) => handleChange('autoSave', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <label className="setting-label">Theme</label>
                <p className="setting-description">
                  Choose application theme
                </p>
              </div>
              <div className="setting-control">
                <select
                  value={localSettings.theme}
                  onChange={(e) => handleChange('theme', e.target.value)}
                  className="setting-select"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark (Coming Soon)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">About</div>
          <div className="card-body">
            <div className="about-content">
              <h3>AI Product Defect Inspector</h3>
              <p>Version 1.0.0</p>
              <p className="about-description">
                An AI-powered desktop application for detecting and analyzing product defects
                using advanced machine learning algorithms.
              </p>
              <div className="about-tech">
                <h4>Technology Stack</h4>
                <ul>
                  <li>Electron + React (Frontend)</li>
                  <li>Python + FastAPI (Backend)</li>
                  <li>PyTorch (AI/ML)</li>
                  <li>OpenCV (Image Processing)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="settings-actions">
          <button className="btn btn-primary btn-large" onClick={handleSave}>
            Save Settings
          </button>
          <button className="btn btn-secondary" onClick={handleReset}>
            Reset to Defaults
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
