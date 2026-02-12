import React from 'react';

const Sidebar = ({ 
  activeView, 
  setActiveView, 
  sidebarCollapsed, 
  setSidebarCollapsed, 
  theme, 
  setTheme 
}) => {
  return (
    <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="logo-icon">💰</span>
          {!sidebarCollapsed && <span className="logo-text">Expense Manager</span>}
        </div>
        <button 
          className="sidebar-toggle"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          title={sidebarCollapsed ? 'Expand' : 'Collapse'}
        >
          {sidebarCollapsed ? '☰' : '☰'}
        </button>
      </div>

      <nav className="sidebar-nav">
        <button 
          className={`nav-item ${activeView === 'tracker' ? 'active' : ''}`}
          onClick={() => setActiveView('tracker')}
        >
          <span className="nav-icon">💳</span>
          {!sidebarCollapsed && <span className="nav-text">Expense Tracker</span>}
        </button>

        <button 
          className={`nav-item ${activeView === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveView('analytics')}
        >
          <span className="nav-icon">📊</span>
          {!sidebarCollapsed && <span className="nav-text">Expense Analytics</span>}
        </button>

        <button 
          className={`nav-item ${activeView === 'login' ? 'active' : ''}`}
          onClick={() => setActiveView('login')}
        >
          <span className="nav-icon">🔐</span>
          {!sidebarCollapsed && <span className="nav-text">Login</span>}
        </button>
      </nav>

      <div className="sidebar-footer">
        <button 
          className="theme-toggle-sidebar"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          title={theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
        >
          <span className="theme-icon">{theme === 'dark' ? '🌙' : '☀️'}</span>
          {!sidebarCollapsed && <span className="theme-text">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
