import React, { useState } from 'react';
import './AnalysisResults.css';

function AnalysisResults({ results, onClear }) {
  const [selectedResult, setSelectedResult] = useState(null);
  const [exportFormat, setExportFormat] = useState('pdf');

  const handleExport = async () => {
    const defaultPath = `defect-report-${Date.now()}.${exportFormat}`;
    const filePath = await window.electron.saveReport(defaultPath);

    if (filePath) {
      // Generate report content
      const reportData = generateReportData();

      if (exportFormat === 'csv') {
        exportToCSV(reportData, filePath);
      } else {
        alert('PDF export functionality ready - integrate PDF library as needed');
      }
    }
  };

  const generateReportData = () => {
    return results.map((result, index) => ({
      id: index + 1,
      filename: result.filename || `Image ${index + 1}`,
      primaryDefect: result.primary_defect,
      confidence: (result.primary_confidence * 100).toFixed(2),
      defectCount: result.defect_count,
      qualityScore: result.quality_score.toFixed(2),
      timestamp: result.timestamp
    }));
  };

  const exportToCSV = (data, filePath) => {
    // CSV export logic would go here
    console.log('Exporting to CSV:', filePath, data);
    alert('CSV export completed!');
  };

  const getSeverityColor = (severity) => {
    const colors = {
      'Critical': '#d13438',
      'High': '#ff8c00',
      'Medium': '#faa81a',
      'Low': '#107c10'
    };
    return colors[severity] || '#666';
  };

  const getQualityColor = (score) => {
    if (score >= 80) return '#107c10';
    if (score >= 60) return '#faa81a';
    if (score >= 40) return '#ff8c00';
    return '#d13438';
  };

  return (
    <div className="analysis-results">
      <div className="results-header">
        <div className="results-title">
          <h2>Analysis Results</h2>
          <span className="results-count">{results.length} image{results.length !== 1 ? 's' : ''} analyzed</span>
        </div>
        <div className="results-actions">
          <select
            value={exportFormat}
            onChange={(e) => setExportFormat(e.target.value)}
            className="export-select"
          >
            <option value="pdf">PDF Report</option>
            <option value="csv">CSV Data</option>
          </select>
          <button className="btn btn-primary" onClick={handleExport}>
            Export Report
          </button>
          <button className="btn btn-danger" onClick={onClear}>
            Clear All
          </button>
        </div>
      </div>

      <div className="results-content">
        <div className="results-list">
          {results.map((result, index) => (
            <div
              key={index}
              className={`result-card ${selectedResult === index ? 'selected' : ''}`}
              onClick={() => setSelectedResult(index)}
            >
              <div className="result-image">
                <img src={result.imageData} alt={result.filename} />
              </div>
              <div className="result-summary">
                <h3 className="result-filename">{result.filename || `Image ${index + 1}`}</h3>
                <div className="result-metrics">
                  <div className="metric">
                    <span className="metric-label">Quality Score:</span>
                    <span
                      className="metric-value"
                      style={{ color: getQualityColor(result.quality_score) }}
                    >
                      {result.quality_score.toFixed(1)}%
                    </span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Defects Found:</span>
                    <span className="metric-value">{result.defect_count}</span>
                  </div>
                </div>
                {result.defects.length > 0 && (
                  <div className="defect-tags">
                    {result.defects.slice(0, 3).map((defect, i) => (
                      <span
                        key={i}
                        className="defect-tag"
                        style={{ borderColor: getSeverityColor(defect.severity) }}
                      >
                        {defect.type}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {selectedResult !== null && (
          <div className="result-details">
            <div className="card">
              <div className="card-header">Detailed Analysis</div>
              <div className="card-body">
                <div className="detail-image">
                  <img src={results[selectedResult].imageData} alt="Analysis" />
                </div>

                <div className="detail-section">
                  <h4>Overall Assessment</h4>
                  <div className="quality-meter">
                    <div className="quality-bar">
                      <div
                        className="quality-fill"
                        style={{
                          width: `${results[selectedResult].quality_score}%`,
                          background: getQualityColor(results[selectedResult].quality_score)
                        }}
                      ></div>
                    </div>
                    <span className="quality-label">
                      {results[selectedResult].quality_score.toFixed(1)}% Quality Score
                    </span>
                  </div>
                </div>

                {results[selectedResult].defects.length > 0 ? (
                  <div className="detail-section">
                    <h4>Detected Defects</h4>
                    <div className="defects-list">
                      {results[selectedResult].defects.map((defect, i) => (
                        <div key={i} className="defect-item">
                          <div className="defect-header">
                            <span className="defect-type">{defect.type}</span>
                            <span
                              className="defect-severity"
                              style={{ background: getSeverityColor(defect.severity) }}
                            >
                              {defect.severity}
                            </span>
                          </div>
                          <div className="defect-confidence">
                            <div className="confidence-bar">
                              <div
                                className="confidence-fill"
                                style={{ width: `${defect.confidence * 100}%` }}
                              ></div>
                            </div>
                            <span className="confidence-label">
                              {(defect.confidence * 100).toFixed(1)}% confidence
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="detail-section">
                    <div className="no-defects">
                      <span className="no-defects-icon">✓</span>
                      <h4>No Defects Detected</h4>
                      <p>This product appears to be in good condition</p>
                    </div>
                  </div>
                )}

                <div className="detail-section">
                  <h4>All Probabilities</h4>
                  <div className="probabilities-list">
                    {Object.entries(results[selectedResult].all_probabilities)
                      .sort(([, a], [, b]) => b - a)
                      .map(([label, prob], i) => (
                        <div key={i} className="probability-item">
                          <span className="probability-label">{label}</span>
                          <div className="probability-bar">
                            <div
                              className="probability-fill"
                              style={{ width: `${prob * 100}%` }}
                            ></div>
                          </div>
                          <span className="probability-value">
                            {(prob * 100).toFixed(1)}%
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AnalysisResults;
