/**
 * Capture a frame from a video element at a given time (seconds).
 * Returns a data URL (or null on failure).
 */
export function captureFrame(videoEl, time, width = 160, height = 90) {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    const onSeeked = () => {
      try {
        ctx.drawImage(videoEl, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      } catch {
        resolve(null);
      }
      videoEl.removeEventListener('seeked', onSeeked);
    };

    videoEl.addEventListener('seeked', onSeeked);
    videoEl.currentTime = time;
  });
}

/**
 * Capture N evenly-spaced frames from a video element.
 * Returns array of { time, dataUrl }.
 */
export async function captureFrames(videoEl, count) {
  const duration = videoEl.duration;
  if (!duration || isNaN(duration)) return [];

  const frames = [];
  for (let i = 0; i < count; i++) {
    const t = (duration / count) * (i + 0.5);
    const dataUrl = await captureFrame(videoEl, t);
    frames.push({ time: t, dataUrl });
  }
  return frames;
}

/**
 * Format seconds to HH:MM:SS
 */
export function formatTime(secs) {
  if (isNaN(secs) || secs == null) return '00:00:00';
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = Math.floor(secs % 60);
  return [h, m, s].map(n => String(n).padStart(2, '0')).join(':');
}
