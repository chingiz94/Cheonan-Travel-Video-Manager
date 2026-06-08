import React, { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FileInput from './components/FileInput';
import VideoEditor from './components/VideoEditor';
import VideoGallery from './components/VideoGallery';
import PreviewPlayer from './components/PreviewPlayer';
import { useVideoManager } from './hooks/useVideoManager';
import './App.css';

export default function App() {
  const {
    videos,
    currentIndex,
    setCurrentIndex,
    currentVideo,
    snapshotCount,
    setSnapshotCount,
    addVideos,
    removeVideo,
    updateVideoMeta,
    setInPoint,
    setOutPoint,
    clearPoints,
    setThumbnail,
    reorderVideos,
  } = useVideoManager();

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (!currentVideo) return;

      switch (e.key) {
        case 'r':
        case 'R':
          clearPoints(currentIndex);
          break;
        case 'd':
        case 'D':
          removeVideo(currentIndex);
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex, currentVideo, clearPoints, removeVideo]);

  return (
    <div className="app-root">
      <Header />
      <FileInput onFiles={addVideos} />

      <main className="app-main">
        <div className="main-layout">
          <section className="editor-section">
            <VideoEditor
              video={currentVideo}
              videoIndex={currentIndex}
              totalVideos={videos.length}
              snapshotCount={snapshotCount}
              onSnapshotCountChange={setSnapshotCount}
              onPrev={() => setCurrentIndex(i => Math.max(0, i - 1))}
              onNext={() => setCurrentIndex(i => Math.min(videos.length - 1, i + 1))}
              onSetIn={(time) => setInPoint(currentIndex, time)}
              onSetOut={(time) => setOutPoint(currentIndex, time)}
              onClearPoints={() => clearPoints(currentIndex)}
              onDurationLoaded={(dur) => updateVideoMeta(currentIndex, { duration: dur })}
              onThumbnailReady={(url) => setThumbnail(currentIndex, url)}
            />
          </section>
          <aside className="gallery-section">
            <VideoGallery
              videos={videos}
              currentIndex={currentIndex}
              onSelect={setCurrentIndex}
              onReorder={reorderVideos}
            />
          </aside>
        </div>
        <section className="preview-section">
          <PreviewPlayer videos={videos} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
