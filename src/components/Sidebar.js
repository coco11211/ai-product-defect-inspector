import React from 'react';
import './Sidebar.css';

function Sidebar({ currentView, onViewChange, resultsCount }) {
  const menuItems = [
    { id: 'analyze', icon: '🔍', label: 'Analyze' },
    { id: 'results', icon: '📊', label: 'Results', badge: resultsCount },
    { id: 'dashboard', icon: '📈', label: 'Dashboard' },
    { id: 'settings', icon: '⚙️', label: 'Settings' }
  ];

  return (
    <nav className="sidebar">
      <div className="sidebar-menu">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`menu-item ${currentView === item.id ? 'active' : ''}`}
            onClick={() => onViewChange(item.id)}
          >
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-label">{item.label}</span>
            {item.badge > 0 && (
              <span className="menu-badge">{item.badge}</span>
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Sidebar;
