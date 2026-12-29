import React from 'react';

/**
 * Clean, lightweight background canvas.
 * Preserves a crisp white editorial surface in light mode and a deep
 * forest-charcoal surface in dark mode with zero blur or GPU overhead.
 */
export const AmbientBackground = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none -z-30 bg-white dark:bg-[#0b110e] transition-colors duration-200"
      aria-hidden="true"
    />
  );
};

export default AmbientBackground;
