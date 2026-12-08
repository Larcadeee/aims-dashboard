import React from 'react';

export default function PageHeader({ title, subtitle, onToggleSidebar, children }) {
  return (
    <header className="page-header">
      <div className="page-header-left">
        <button
          type="button"
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation"
        >
          <i className="fa-solid fa-bars" />
        </button>
        <div className="page-title-group">
          <h2 className="page-title">{title}</h2>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
        </div>
      </div>
      {children && <div className="page-header-actions">{children}</div>}
    </header>
  );
}
