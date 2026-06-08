import React, { useRef, useCallback } from 'react';
import './TimelineBar.css';

export default function TimelineBar({ currentTime, duration, inPoint, outPoint, onSeek }) {
  const barRef = useRef(null);
  const dragging = useRef(false);

  const getTimeFromEvent = (e) => {
    const rect = barRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    return ratio * duration;
  };

  const handleMouseDown = (e) => {
    dragging.current = true;
    onSeek(getTimeFromEvent(e));

    const onMove = (e) => {
      if (dragging.current) onSeek(getTimeFromEvent(e));
    };
    const onUp = () => {
      dragging.current = false;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const handleClick = (e) => {
    if (!dragging.current) onSeek(getTimeFromEvent(e));
  };

  const currentPct = duration ? (currentTime / duration) * 100 : 0;
  const inPct = (inPoint !== null && duration) ? (inPoint / duration) * 100 : null;
  const outPct = (outPoint !== null && duration) ? (outPoint / duration) * 100 : null;

  return (
    <div className="timeline-wrap">
      <div
        className="timeline-bar"
        ref={barRef}
        onMouseDown={handleMouseDown}
        onClick={handleClick}
      >
        {/* Background track */}
        <div className="timeline-track" />

        {/* Darkened region before inPoint */}
        {inPct !== null && (
          <div
            className="timeline-dim"
            style={{ left: 0, width: `${inPct}%` }}
          />
        )}

        {/* Highlighted selected region */}
        {inPct !== null && outPct !== null && (
          <div
            className="timeline-selected"
            style={{ left: `${inPct}%`, width: `${outPct - inPct}%` }}
          />
        )}

        {/* Darkened region after outPoint */}
        {outPct !== null && (
          <div
            className="timeline-dim"
            style={{ left: `${outPct}%`, right: 0 }}
          />
        )}

        {/* In point marker */}
        {inPct !== null && (
          <div className="timeline-marker in-marker" style={{ left: `${inPct}%` }}>
            <span className="marker-label">IN</span>
          </div>
        )}

        {/* Out point marker */}
        {outPct !== null && (
          <div className="timeline-marker out-marker" style={{ left: `${outPct}%` }}>
            <span className="marker-label">OUT</span>
          </div>
        )}

        {/* Current position bar */}
        <div className="timeline-current-bar" style={{ left: `${currentPct}%` }} />

        {/* Scrubber handle */}
        <div className="timeline-handle" style={{ left: `${currentPct}%` }} />
      </div>
    </div>
  );
}
