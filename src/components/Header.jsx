import React from 'react';
import './Header.css';

export default function Header() {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="header-logo">
          <div className="header-logo-icon">▶</div>
          <span className="header-logo-text">Cheonan</span>
          <span className="header-logo-sep">/</span>
          <span className="header-logo-sub">Travel Video Manager</span>
        </div>
        <nav className="header-nav-hint">
          Press <kbd>F</kbd> to add videos
        </nav>
      </div>
    </header>
  );
}
