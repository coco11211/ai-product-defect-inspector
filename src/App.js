import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ImageUploader from './components/ImageUploader';
import AnalysisResults from './components/AnalysisResults';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import StatusBar from './components/StatusBar';

function App() {
  const [currentView, setCurrentView] = useState('analyze');
  const [selectedImages, setSelectedImages] = useState([]);
  const [analysisResults, setAnalysisResults] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [settings, setSettings] = useState({
    confidenceThreshold: 0.6,
    autoSave: true,
    theme: 'light'
  });
  const [backendStatus, setBackendStatus] = useState('checking');

  // Check backend status on mount
  useEffect(() => {
    checkBackendStatus();
    const interval = setInterval(checkBackendStatus, 10000);
    return () => clearInterval(interval);
  }, []);

  const checkBackendStatus = async () => {
    try {
      const port = await window.electron.getPythonPort();
      const response = await fetch(`http://127.0.0.1:${port}/health`);
      const data = await response.json();
      setBackendStatus(data.ready ? 'connected' : 'loading');
    } catch (error) {
      setBackendStatus('disconnected');
    }
  };

  const handleImagesSelected = (images) => {
    setSelectedImages(images);
    setCurrentView('analyze');
  };

  const handleAnalyze = async () => {
    if (selectedImages.length === 0 || backendStatus !== 'connected') {
      return;
    }

    setIsAnalyzing(true);
    const results = [];

    try {
      const port = await window.electron.getPythonPort();

      for (const imageData of selectedImages) {
        // Convert base64 to blob
        const blob = await fetch(imageData.preview).then(r => r.blob());

        // Create FormData
        const formData = new FormData();
        formData.append('file', blob, imageData.name);

        // Send to backend
        const response = await fetch(`http://127.0.0.1:${port}/api/analyze`, {
          method: 'POST',
          body: formData
        });

        const result = await response.json();
        results.push({
          ...result,
          imageData: imageData.preview,
          timestamp: new Date().toISOString()
        });
      }

      setAnalysisResults(prevResults => [...prevResults, ...results]);
      setCurrentView('results');

    } catch (error) {
      console.error('Analysis error:', error);
      alert('Error during analysis: ' + error.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClearResults = () => {
    setAnalysisResults([]);
    setSelectedImages([]);
  };

  const handleSettingsChange = async (newSettings) => {
    setSettings(newSettings);

    // Update backend settings
    try {
      const port = await window.electron.getPythonPort();
      await fetch(`http://127.0.0.1:${port}/api/update-settings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings)
      });
    } catch (error) {
      console.error('Failed to update settings:', error);
    }
  };

  const renderMainContent = () => {
    switch (currentView) {
      case 'analyze':
        return (
          <div className="main-content">
            <ImageUploader
              onImagesSelected={handleImagesSelected}
              selectedImages={selectedImages}
            />
            {selectedImages.length > 0 && (
              <div className="action-panel">
                <button
                  className="btn btn-primary btn-large"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || backendStatus !== 'connected'}
                >
                  {isAnalyzing ? 'Analyzing...' : `Analyze ${selectedImages.length} Image${selectedImages.length > 1 ? 's' : ''}`}
                </button>
              </div>
            )}
          </div>
        );

      case 'results':
        return (
          <AnalysisResults
            results={analysisResults}
            onClear={handleClearResults}
          />
        );

      case 'dashboard':
        return (
          <Dashboard results={analysisResults} />
        );

      case 'settings':
        return (
          <Settings
            settings={settings}
            onSettingsChange={handleSettingsChange}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="App">
      <Header backendStatus={backendStatus} />
      <div className="app-body">
        <Sidebar
          currentView={currentView}
          onViewChange={setCurrentView}
          resultsCount={analysisResults.length}
        />
        <main className="main-area">
          {renderMainContent()}
        </main>
      </div>
      <StatusBar
        selectedCount={selectedImages.length}
        resultsCount={analysisResults.length}
        isAnalyzing={isAnalyzing}
      />
    </div>
  );
}

export default App;
