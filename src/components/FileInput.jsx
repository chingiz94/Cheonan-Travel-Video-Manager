import React, { useRef, useEffect } from 'react';

export default function FileInput({ onFiles }) {
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => {
      // Only trigger if not focused on an input/select/textarea
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.key === 'f' || e.key === 'F') {
        inputRef.current?.click();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleChange = (e) => {
    if (e.target.files?.length) {
      onFiles(e.target.files);
      e.target.value = ''; // reset so same file can be re-selected
    }
  };

  return (
    <input
      ref={inputRef}
      type="file"
      accept="video/*"
      multiple
      style={{ display: 'none' }}
      onChange={handleChange}
    />
  );
}
