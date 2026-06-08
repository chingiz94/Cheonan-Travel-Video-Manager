import { useState, useCallback, useEffect } from 'react';
import { saveState, loadSegments } from '../store/videoStore';

export function useVideoManager() {
  const [videos, setVideos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [snapshotCount, setSnapshotCount] = useState(10);

  // Load persisted segments on mount
  const savedSegments = loadSegments();

  // Persist state whenever it changes
  useEffect(() => {
    if (videos.length > 0) {
      saveState({ videos, snapshotCount, currentIndex });
    }
  }, [videos, snapshotCount, currentIndex]);

  const addVideos = useCallback((files) => {
    const newVideos = Array.from(files).map(file => ({
      id: `${file.name}_${Date.now()}_${Math.random()}`,
      name: file.name,
      url: URL.createObjectURL(file),
      file,
      duration: 0,
      inPoint: savedSegments[file.name]?.inPoint ?? null,
      outPoint: savedSegments[file.name]?.outPoint ?? null,
      thumbnailUrl: null,
    }));

    setVideos(prev => {
      const existing = new Set(prev.map(v => v.name));
      const filtered = newVideos.filter(v => !existing.has(v.name));
      return [...prev, ...filtered];
    });
  }, []);

  const removeVideo = useCallback((index) => {
    setVideos(prev => {
      const next = [...prev];
      URL.revokeObjectURL(next[index]?.url);
      next.splice(index, 1);
      return next;
    });
    setCurrentIndex(prev => {
      if (index < prev) return prev - 1;
      if (index === prev) return Math.max(0, prev - 1);
      return prev;
    });
  }, []);

  const updateVideoMeta = useCallback((index, meta) => {
    setVideos(prev => {
      const next = [...prev];
      next[index] = { ...next[index], ...meta };
      return next;
    });
  }, []);

  const setInPoint = useCallback((index, time) => {
    setVideos(prev => {
      const next = [...prev];
      const v = next[index];
      // inPoint cannot be after outPoint
      if (v.outPoint !== null && time > v.outPoint) return prev;
      next[index] = { ...v, inPoint: time };
      return next;
    });
  }, []);

  const setOutPoint = useCallback((index, time) => {
    setVideos(prev => {
      const next = [...prev];
      const v = next[index];
      // outPoint cannot be before inPoint
      if (v.inPoint !== null && time < v.inPoint) return prev;
      next[index] = { ...v, outPoint: time };
      return next;
    });
  }, []);

  const clearPoints = useCallback((index) => {
    setVideos(prev => {
      const next = [...prev];
      next[index] = { ...next[index], inPoint: null, outPoint: null };
      return next;
    });
  }, []);

  const setThumbnail = useCallback((index, url) => {
    setVideos(prev => {
      const next = [...prev];
      next[index] = { ...next[index], thumbnailUrl: url };
      return next;
    });
  }, []);

  const reorderVideos = useCallback((fromIndex, toIndex) => {
    setVideos(prev => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
    setCurrentIndex(toIndex);
  }, []);

  const currentVideo = videos[currentIndex] || null;

  return {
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
  };
}
