'use client';

import { useEffect, useMemo, useRef } from 'react';
import { renderAscii } from '@/lib/ascii3d';

// Poses over time (seconds). Every object starts from the same pose on the server and in the browser.
const MOTIONS = {
  knot: t => ({ spin: t * .32, pitch: .95 }),
  mark: t => ({ spin: -t * .3, yaw: Math.sin(t * .7) * .55, pitch: .18 + Math.sin(t * .5) * .12 }),
  swing: t => ({ yaw: Math.sin(t * 1.1) * .95, pitch: .26 }),
};

const FRAME = 1000 / 30;
const items = new Set();
let frame = 0, last = 0, start = 0, paused = false, watching = false;

function readPaused() {
  paused = document.documentElement.hasAttribute('data-motion-paused')
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function tick(now) {
  frame = 0;
  if (paused) return;
  if (!start) start = now;
  if (now - last >= FRAME) {
    last = now;
    const time = (now - start) / 1000;
    for (const item of items) if (item.visible) item.draw(time);
  }
  schedule();
}

function schedule() {
  if (!frame && !paused && [...items].some(item => item.visible)) frame = requestAnimationFrame(tick);
}

function watch() {
  if (watching) return;
  watching = true;
  readPaused();
  new MutationObserver(() => {
    readPaused();
    schedule();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion-paused'] });
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => {
    readPaused();
    schedule();
  });
}

export default function AsciiObject({ shape, cols, rows, scale = rows * .37, motion = 'swing', phase = 0, invert = false, follow = false, className = '' }) {
  const ref = useRef(null);
  const pose = MOTIONS[motion] || MOTIONS.swing;
  const first = useMemo(() => renderAscii(shape, { cols, rows, scale, invert, ...pose(phase) }), [shape, cols, rows, scale, invert, pose, phase]);

  useEffect(() => {
    const element = ref.current;
    watch();
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const item = {
      visible: false,
      draw(time) {
        pointer.x += (pointer.tx - pointer.x) * .08;
        pointer.y += (pointer.ty - pointer.y) * .08;
        const p = pose(time + phase);
        element.textContent = renderAscii(shape, {
          cols, rows, scale, invert, ...p,
          yaw: (p.yaw || 0) + pointer.x * .45,
          pitch: (p.pitch || 0) + pointer.y * .3,
        });
      },
    };
    const onPointer = event => {
      const box = element.getBoundingClientRect();
      pointer.tx = Math.max(-1, Math.min(1, (event.clientX - box.left - box.width / 2) / (box.width / 2)));
      pointer.ty = Math.max(-1, Math.min(1, (event.clientY - box.top - box.height / 2) / (box.height / 2)));
    };
    const observer = new IntersectionObserver(([entry]) => {
      item.visible = entry.isIntersecting;
      schedule();
    }, { rootMargin: '80px' });
    items.add(item);
    observer.observe(element);
    if (follow && matchMedia('(pointer: fine)').matches) window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      items.delete(item);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointer);
    };
  }, [shape, cols, rows, scale, invert, pose, phase, follow]);

  return <span className={`ascii-object ${className}`} style={{ '--cols': cols, '--rows': rows }} aria-hidden="true">
    <pre ref={ref}>{first}</pre>
  </span>;
}
