'use client';

import { useEffect, useState } from 'react';

export default function MotionControl({ labels }) {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      const stopped = reduce.matches || localStorage.getItem('rootforce-motion') === 'off';
      document.documentElement.toggleAttribute('data-motion-paused', stopped);
      setPaused(stopped);
    };
    sync();
    reduce.addEventListener('change', sync);
    return () => reduce.removeEventListener('change', sync);
  }, []);
  function toggle() {
    localStorage.setItem('rootforce-motion', paused ? 'on' : 'off');
    document.documentElement.toggleAttribute('data-motion-paused', !paused);
    setPaused(!paused);
  }
  return <button className="motion-toggle" type="button" aria-pressed={!paused} onClick={toggle}>{paused ? labels.enable : labels.active}</button>;
}
