import React from 'react';
import './SnapshotStrip.css';

export default function SnapshotStrip({ frames, snapshotCount, duration, currentTime, inPoint, outPoint, onFrameClick }) {
  // Fill empty slots if frames aren't ready yet
  const slots = Array.from({ length: snapshotCount }, (_, i) => frames[i] || null);

  return (
    <div className="snapshot-strip">
      {slots.map((frame, i) => {
        const time = frame?.time ?? (duration ? (duration / snapshotCount) * (i + 0.5) : 0);
        const isActive = Math.abs(currentTime - time) < (duration / snapshotCount / 2);
        const isInSegment =
          inPoint !== null && outPoint !== null && time >= inPoint && time <= outPoint;
        const isOutside =
          (inPoint !== null && time < inPoint) || (outPoint !== null && time > outPoint);

        return (
          <div
            key={i}
            className={[
              'snapshot-frame',
              isActive ? 'active' : '',
              isInSegment ? 'in-segment' : '',
              isOutside && (inPoint !== null || outPoint !== null) ? 'outside-segment' : '',
            ].join(' ')}
            onClick={() => onFrameClick(time)}
            title={`${Math.floor(time)}s`}
          >
            {frame?.dataUrl ? (
              <img src={frame.dataUrl} alt={`Frame ${i + 1}`} />
            ) : (
              <div className="snapshot-placeholder" />
            )}
            <span className="snapshot-index">{i + 1}</span>
          </div>
        );
      })}
    </div>
  );
}
