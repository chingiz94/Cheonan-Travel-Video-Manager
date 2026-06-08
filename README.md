# Cheonan Travel Video Manager

A client-side video editing and preview application built with **React + Vite** for promoting tourist attractions in Cheonan City.

## Features

- **Video Registration** — Press `F` to open file picker; select one or multiple `.mp4` files
- **Multi-video navigation** — `< >` buttons (or keyboard) to switch; counter shows `1 / 3`
- **Timeline scrubber** — Click or drag to seek; shows current time `HH:MM:SS / HH:MM:SS`
- **Frame snapshots** — Auto-captures 10 evenly-spaced frames; dropdown to display 5 / 10 / 15
- **In/Out point editing**
  - Press `I` — set In Point at current position
  - Press `O` — set Out Point at current position
  - Press `R` — reset both points
  - Selected region is highlighted; outside regions are dimmed
- **Delete video** — Press `D` to remove current video from list
- **Video Gallery** — Sidebar with thumbnail (frame #2 of 10), filename, drag-and-drop reorder
- **Preview Player** — Bottom section plays compiled segments in order; play/pause control
- **Persistence** — Video list and In/Out segments saved to `localStorage`; survive browser restart

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `F` | Open file picker |
| `I` | Set In Point |
| `O` | Set Out Point |
| `R` | Reset In/Out points |
| `D` | Delete current video |

## Project Structure

```
src/
├── components/
│   ├── Header.jsx / .css       # Top navigation bar
│   ├── Footer.jsx / .css       # Bottom keyboard hint bar
│   ├── FileInput.jsx           # Hidden <input> triggered by F key
│   ├── VideoEditor.jsx / .css  # Main editor with video element
│   ├── TimelineBar.jsx / .css  # Scrubber with In/Out visualization
│   ├── SnapshotStrip.jsx / .css # Frame thumbnail row
│   ├── VideoGallery.jsx / .css # Sidebar thumbnail list
│   └── PreviewPlayer.jsx / .css # Compiled segment player
├── hooks/
│   └── useVideoManager.js      # Central state management hook
├── store/
│   └── videoStore.js           # localStorage persistence helpers
└── utils/
    └── videoUtils.js           # captureFrame / formatTime utilities
```

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173 and press **F** to load your video files.

## Building for production

```bash
npm run build
```

## Pushing to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/cheonan-travel-video-manager.git
git push -u origin main
```
