'use client';

import { useEffect, useRef } from 'react';
import { asciiTerrain, renderAscii } from '@/lib/ascii3d';

// Poses over time (seconds).
const MOTIONS = {
  knot: t => ({ spin: t * .32, pitch: .95 }),
  mark: t => ({ spin: -t * .3, yaw: Math.sin(t * .7) * .55, pitch: .18 + Math.sin(t * .5) * .12 }),
  swing: t => ({ yaw: Math.sin(t * 1.1) * .95, pitch: .26 }),
};

// Draw one row per call, keeping decorative glyphs out of the document text.
function paint(canvas, text) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = getComputedStyle(canvas).color;
  ctx.font = '10px monospace';
  text.split('\n').forEach((line, row) => {
    if (line.trim()) ctx.fillText(line, 0, row * 10 + 8, canvas.width);
  });
}

let landscape;
export function Terrain({ className }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    let painted = false;
    const observer = new IntersectionObserver(([entry]) => {
      canvas.toggleAttribute('data-visible', entry.isIntersecting);
      if (!entry.isIntersecting || painted) return;
      landscape ??= asciiTerrain(320, 40);
      paint(canvas, landscape);
      painted = true;
    });
    observer.observe(canvas.parentElement);
    return () => observer.disconnect();
  }, []);
  return <div className={`rf-terrain ${className}`} aria-hidden="true">
    <canvas ref={ref} width={640 * 6} height={40 * 10} />
  </div>;
}

let compact;
const items = new Set();
let frame = 0, last = 0, start = 0, paused = false, watching = false;

function readPaused() {
  paused = document.hidden || document.documentElement.hasAttribute('data-motion-paused')
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function tick(now) {
  frame = 0;
  if (paused) return;
  if (!start) start = now;
  if (now - last >= 1000 / (compact.matches ? 15 : 30) - 1) {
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
  compact = window.matchMedia('(max-width: 700px), (pointer: coarse)');
  const sync = () => {
    readPaused();
    schedule();
  };
  readPaused();
  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion-paused'] });
  document.addEventListener('visibilitychange', sync);
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', sync);
}

export default function AsciiObject({ shape, cols, rows, scale = rows * .37, motion = 'swing', phase = 0, invert = false, follow = false, className = '' }) {
  const ref = useRef(null);
  const pose = MOTIONS[motion] || MOTIONS.swing;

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
        paint(element, renderAscii(shape, {
          cols, rows, scale, invert, ...p,
          yaw: (p.yaw || 0) + pointer.x * .45,
          pitch: (p.pitch || 0) + pointer.y * .3,
        }));
      },
    };
    const onPointer = event => {
      if (paused || !item.visible) return;
      const box = element.getBoundingClientRect();
      pointer.tx = Math.max(-1, Math.min(1, (event.clientX - box.left - box.width / 2) / (box.width / 2)));
      pointer.ty = Math.max(-1, Math.min(1, (event.clientY - box.top - box.height / 2) / (box.height / 2)));
    };
    let painted = false;
    const observer = new IntersectionObserver(([entry]) => {
      item.visible = entry.isIntersecting;
      if (item.visible && !painted) {
        item.draw(0);
        painted = true;
      }
      schedule();
    });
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
    <canvas ref={ref} width={cols * 6} height={rows * 10} />
  </span>;
}
