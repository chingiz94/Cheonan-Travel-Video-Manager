// Persistent video store using localStorage
const STORAGE_KEY = 'cheonan_video_manager';

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveState(state) {
  try {
    // Only persist metadata, not blob URLs (they don't survive page reload)
    const toSave = {
      videoMeta: state.videos.map(v => ({
        name: v.name,
        inPoint: v.inPoint,
        outPoint: v.outPoint,
        duration: v.duration,
      })),
      snapshotCount: state.snapshotCount,
      currentIndex: state.currentIndex,
      videoOrder: state.videos.map(v => v.name),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // ignore quota errors
  }
}

export function loadSegments() {
  const saved = loadState();
  if (!saved) return {};
  const map = {};
  (saved.videoMeta || []).forEach(v => {
    map[v.name] = { inPoint: v.inPoint, outPoint: v.outPoint };
  });
  return map;
}
