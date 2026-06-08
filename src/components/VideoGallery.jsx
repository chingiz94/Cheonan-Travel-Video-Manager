import React, { useRef } from 'react';
import './VideoGallery.css';

export default function VideoGallery({ videos, currentIndex, onSelect, onReorder }) {
  const dragItem = useRef(null);
  const dragOver = useRef(null);

  const handleDragStart = (i) => {
    dragItem.current = i;
  };

  const handleDragEnter = (i) => {
    dragOver.current = i;
  };

  const handleDragEnd = () => {
    if (dragItem.current !== null && dragOver.current !== null && dragItem.current !== dragOver.current) {
      onReorder(dragItem.current, dragOver.current);
    }
    dragItem.current = null;
    dragOver.current = null;
  };

  if (videos.length === 0) {
    return (
      <div className="video-gallery empty">
        <p>No videos loaded</p>
        <p className="hint">Press <kbd>F</kbd> to add files</p>
      </div>
    );
  }

  return (
    <div className="video-gallery">
      <div className="gallery-header">
        <span>Videos</span>
        <span className="gallery-count">{videos.length}</span>
      </div>
      <div className="gallery-list">
        {videos.map((video, i) => (
          <div
            key={video.id}
            className={`gallery-item ${i === currentIndex ? 'selected' : ''}`}
            draggable
            onDragStart={() => handleDragStart(i)}
            onDragEnter={() => handleDragEnter(i)}
            onDragEnd={handleDragEnd}
            onDragOver={e => e.preventDefault()}
            onClick={() => onSelect(i)}
          >
            <div className="gallery-thumb">
              {video.thumbnailUrl ? (
                <img src={video.thumbnailUrl} alt={video.name} />
              ) : (
                <div className="gallery-thumb-placeholder">▶</div>
              )}
              {video.inPoint !== null && video.outPoint !== null && (
                <div className="gallery-segment-badge">✂</div>
              )}
            </div>
            <div className="gallery-info">
              <span className="gallery-name">{video.name}</span>
              {video.inPoint !== null && video.outPoint !== null && (
                <span className="gallery-segment-hint">
                  Segment set
                </span>
              )}
            </div>
            <span className="gallery-number">{i + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
