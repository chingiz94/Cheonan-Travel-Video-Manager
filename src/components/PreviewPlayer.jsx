import React, { useRef, useState, useEffect, useCallback } from 'react';
import { formatTime } from '../utils/videoUtils';
import './PreviewPlayer.css';

export default function PreviewPlayer({ videos }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [segmentIndex, setSegmentIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  // Only videos with both in and out points
  const segments = videos.filter(v => v.inPoint !== null && v.outPoint !== null);

  const loadSegment = useCallback((index) => {
    const seg = segments[index];
    if (!seg || !videoRef.current) return;
    videoRef.current.src = seg.url;
    videoRef.current.currentTime = seg.inPoint;
  }, [segments]);

  useEffect(() => {
    setSegmentIndex(0);
    setIsPlaying(false);
    if (segments.length > 0) loadSegment(0);
  }, [segments.length]);

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el) return;
    const seg = segments[segmentIndex];
    if (!seg) return;
    setCurrentTime(el.currentTime - seg.inPoint);
    // Auto-advance to next segment at outPoint
    if (el.currentTime >= seg.outPoint) {
      const next = segmentIndex + 1;
      if (next < segments.length) {
        setSegmentIndex(next);
        loadSegment(next);
        el.play();
      } else {
        // End of all segments: stop and reset
        el.pause();
        setIsPlaying(false);
        setSegmentIndex(0);
        loadSegment(0);
      }
    }
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el || segments.length === 0) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      el.play();
      setIsPlaying(true);
    }
  };

  const segDuration = segments[segmentIndex]
    ? segments[segmentIndex].outPoint - segments[segmentIndex].inPoint
    : 0;

  return (
    <div className="preview-player">
      <div className="preview-header">
        <span className="preview-title">Preview — Compiled Segments</span>
        {segments.length === 0 && (
          <span className="preview-empty-hint">Set In/Out points to add segments</span>
        )}
        {segments.length > 0 && (
          <span className="preview-info">
            {segmentIndex + 1}/{segments.length} · {formatTime(currentTime)} / {formatTime(segDuration)}
          </span>
        )}
      </div>

      <div className="preview-video-wrap">
        <video
          ref={videoRef}
          className="preview-video"
          onTimeUpdate={handleTimeUpdate}
          playsInline
        />
        {segments.length === 0 && (
          <div className="preview-placeholder">
            <span>No segments defined</span>
          </div>
        )}
      </div>

      <div className="preview-controls">
        <button
          className="preview-play-btn"
          onClick={togglePlay}
          disabled={segments.length === 0}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>

        <div className="preview-segment-list">
          {segments.map((seg, i) => (
            <div
              key={seg.id}
              className={`preview-seg-chip ${i === segmentIndex ? 'active' : ''}`}
              title={seg.name}
            >
              {seg.name.replace(/\.[^.]+$/, '')}
              <span className="seg-duration">
                {formatTime(seg.outPoint - seg.inPoint)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
