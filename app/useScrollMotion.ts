'use client';
import { useEffect } from 'react';

// Scroll animation for the homepage: headings rise, and cards start as a pile in
// the middle of their row and spread out into place. Each plays once. The looks
// live in globals.css ("Scroll motion").
const CARDS = '.ch-card, #pricing [data-reveal-delay]';

export default function useScrollMotion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = [...document.querySelectorAll<HTMLElement>(`[data-reveal], ${CARDS}, .hl-clip`)];
    const inView = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      (target as HTMLElement).dataset.in = '';
      inView.unobserve(target);
    }), { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    for (const el of els) {
      el.dataset.anim = el.matches(CARDS) ? 'card' : el.matches('.hl-clip') ? 'row' : 'text';
      el.style.setProperty('--d', `${el.dataset.revealDelay ?? 0}s`);
      if (el.dataset.anim === 'card') {
        const row = el.parentElement!.getBoundingClientRect(), box = el.getBoundingClientRect();
        const dx = row.left + row.width / 2 - (box.left + box.width / 2);
        el.style.setProperty('--dx', `${Math.round(dx)}px`);
        el.style.setProperty('--rot', `${Math.abs(dx) < 20 ? 0 : dx > 0 ? -7 : 7}deg`);
      }
      inView.observe(el);
    }
    return () => {
      inView.disconnect();
      for (const el of els) { delete el.dataset.in; delete el.dataset.anim; }
    };
  }, []);
}
