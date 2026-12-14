'use client';

import { useEffect } from 'react';

// Marks the header once the page scrolls and highlights the landing link of the section in view.
export default function HeaderState() {
  useEffect(() => {
    const header = document.querySelector('header.site-header');
    if (!header) return;
    const onScroll = () => header.toggleAttribute('data-scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const links = [...header.querySelectorAll('.landing-shortcuts a[href^="#"]')];
    const targets = links.map(link => [link, ...link.dataset.sections.split(' ').map(id => document.getElementById(id)).filter(Boolean)]);
    const visible = new Map();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => visible.set(entry.target, entry.isIntersecting));
      const active = targets.find(([, ...sections]) => sections.some(section => visible.get(section)));
      links.forEach(link => link.toggleAttribute('data-active', active?.[0] === link));
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(([, ...sections]) => sections.forEach(section => observer.observe(section)));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);
  return null;
}
