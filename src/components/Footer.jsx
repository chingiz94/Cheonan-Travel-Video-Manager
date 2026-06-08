import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-inner">
        <span>Cheonan City Tourism — Video Manager</span>
        <span className="footer-keys">
          <kbd>I</kbd> In point &nbsp;
          <kbd>O</kbd> Out point &nbsp;
          <kbd>R</kbd> Reset &nbsp;
          <kbd>D</kbd> Delete video &nbsp;
          <kbd>F</kbd> Add files
        </span>
      </div>
    </footer>
  );
}
