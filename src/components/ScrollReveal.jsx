'use client';

import { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({ children, className = '' }) {
  const ref = useRef(null);
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      return;
    }

    const targets = root.querySelectorAll('.reveal-item, .hiw-timeline');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });

    targets.forEach((target) => observer.observe(target));
    setEnhanced(true);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${className}${enhanced ? ' scroll-reveal-enhanced' : ''}`}>
      {children}
    </div>
  );
}
