import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './Dashboard.css';

function Dashboard({ results }) {
  // Calculate statistics
  const stats = {
    totalAnalyzed: results.length,
    totalDefects: results.reduce((sum, r) => sum + r.defect_count, 0),
    averageQuality: results.length > 0
      ? results.reduce((sum, r) => sum + r.quality_score, 0) / results.length
      : 0,
    defectRate: results.length > 0
      ? (results.filter(r => r.defect_count > 0).length / results.length) * 100
      : 0
  };

  // Defect type distribution
  const defectTypes = {};
  results.forEach(result => {
    result.defects.forEach(defect => {
      defectTypes[defect.type] = (defectTypes[defect.type] || 0) + 1;
    });
  });

  const defectTypeData = Object.entries(defectTypes).map(([name, value]) => ({
    name,
    value
  }));

  // Quality distribution
  const qualityRanges = {
    'Excellent (80-100)': 0,
    'Good (60-80)': 0,
    'Fair (40-60)': 0,
    'Poor (0-40)': 0
  };

  results.forEach(result => {
    const score = result.quality_score;
    if (score >= 80) qualityRanges['Excellent (80-100)']++;
    else if (score >= 60) qualityRanges['Good (60-80)']++;
    else if (score >= 40) qualityRanges['Fair (40-60)']++;
    else qualityRanges['Poor (0-40)']++;
  });

  const qualityData = Object.entries(qualityRanges).map(([name, value]) => ({
    name,
    value
  }));

  const COLORS = ['#107c10', '#faa81a', '#ff8c00', '#d13438'];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Analytics Dashboard</h2>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalAnalyzed}</div>
            <div className="stat-label">Images Analyzed</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🔍</div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalDefects}</div>
            <div className="stat-label">Total Defects</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <div className="stat-value">{stats.averageQuality.toFixed(1)}%</div>
            <div className="stat-label">Avg Quality Score</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📉</div>
          <div className="stat-content">
            <div className="stat-value">{stats.defectRate.toFixed(1)}%</div>
            <div className="stat-label">Defect Rate</div>
          </div>
        </div>
      </div>

      {results.length > 0 ? (
        <div className="charts-grid">
          <div className="card chart-card">
            <div className="card-header">Defect Type Distribution</div>
            <div className="card-body">
              {defectTypeData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={defectTypeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#0078d4" name="Count" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="no-data">No defects detected yet</div>
              )}
            </div>
          </div>

          <div className="card chart-card">
            <div className="card-header">Quality Score Distribution</div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={qualityData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => value > 0 ? `${name}: ${value}` : ''}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {qualityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="card-body">
            <div className="no-data">
              <div className="no-data-icon">📊</div>
              <h3>No Data Available</h3>
              <p>Analyze some images to see statistics and charts here</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
