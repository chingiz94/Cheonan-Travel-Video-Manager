import React, { useRef, useEffect, useState, useCallback } from 'react';
import { captureFrames, formatTime } from '../utils/videoUtils';
import TimelineBar from './TimelineBar';
import SnapshotStrip from './SnapshotStrip';
import './VideoEditor.css';

export default function VideoEditor({
  video, videoIndex, totalVideos, snapshotCount,
  onSnapshotCountChange, onPrev, onNext,
  onSetIn, onSetOut, onClearPoints,
  onDurationLoaded, onThumbnailReady,
}) {
  const videoRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [frames, setFrames] = useState([]);
  const [isCapturing, setIsCapturing] = useState(false);

  useEffect(() => {
    if (!video || !videoRef.current) return;
    const el = videoRef.current;
    el.src = video.url;
    el.currentTime = 0;
    setCurrentTime(0);
    setFrames([]);

    const onLoaded = async () => {
      const dur = el.duration;
      setDuration(dur);
      onDurationLoaded(dur);
      setIsCapturing(true);
      const captured = await captureFrames(el, 10);
      setFrames(captured);
      setIsCapturing(false);
      if (captured[1]?.dataUrl) onThumbnailReady(captured[1].dataUrl);
      el.currentTime = 0;
    };
    el.addEventListener('loadedmetadata', onLoaded);
    return () => el.removeEventListener('loadedmetadata', onLoaded);
  }, [video?.url]);

  useEffect(() => {
    const handleKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (!video) return;
      const t = videoRef.current?.currentTime ?? 0;
      if (e.key === 'i' || e.key === 'I') onSetIn(t);
      else if (e.key === 'o' || e.key === 'O') onSetOut(t);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [video, onSetIn, onSetOut]);

  const displayFrames = frames.slice(0, snapshotCount);

  const handleTimeUpdate = () => {
    if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
  };

  const seekTo = useCallback((time) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  }, []);

  return (
    <div className="video-editor">
      <div className="editor-topbar">
        <button className="nav-btn" onClick={onPrev} disabled={videoIndex === 0}>‹</button>
        <div className="editor-info">
          {video ? (
            <>
              <span className="editor-time">{formatTime(currentTime)} / {formatTime(duration)}</span>
              <span className="editor-counter">{videoIndex + 1} / {totalVideos}</span>
              <span className="editor-filename">{video.name}</span>
            </>
          ) : (
            <span className="editor-empty-hint">Press F to load videos</span>
          )}
        </div>
        <button className="nav-btn" onClick={onNext} disabled={videoIndex >= totalVideos - 1}>›</button>
      </div>

      <div className="editor-video-wrap">
        <video ref={videoRef} className="editor-video" onTimeUpdate={handleTimeUpdate} playsInline />
        {!video && (
          <div className="editor-placeholder">
            <div className="placeholder-icon">▶</div>
            <p>No video loaded</p>
            <p className="hint">Press <kbd>F</kbd> to select video files</p>
          </div>
        )}
        {video && (video.inPoint !== null || video.outPoint !== null) && (
          <div className="editor-segment-badge">
            {video.inPoint !== null && <span>IN  {formatTime(video.inPoint)}</span>}
            {video.outPoint !== null && <span>OUT {formatTime(video.outPoint)}</span>}
          </div>
        )}
      </div>

      {video && (
        <TimelineBar
          currentTime={currentTime} duration={duration}
          inPoint={video.inPoint} outPoint={video.outPoint}
          onSeek={seekTo}
        />
      )}

      <div className="snapshot-controls">
        <span className="snapshot-label">Frames</span>
        <select value={snapshotCount} onChange={e => onSnapshotCountChange(Number(e.target.value))} className="snapshot-select">
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={15}>15</option>
        </select>
        {isCapturing && <span className="capturing-hint">Capturing…</span>}
      </div>

      <SnapshotStrip
        frames={displayFrames} snapshotCount={snapshotCount}
        duration={duration} currentTime={currentTime}
        inPoint={video?.inPoint} outPoint={video?.outPoint}
        onFrameClick={seekTo}
      />

      {video && (
        <div className="editor-key-hints">
          <span><kbd>I</kbd> Set In</span>
          <span><kbd>O</kbd> Set Out</span>
          <span><kbd>R</kbd> Reset</span>
          <span><kbd>D</kbd> Delete</span>
        </div>
      )}
    </div>
  );
}
