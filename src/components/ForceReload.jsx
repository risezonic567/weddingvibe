'use client';
import { useEffect } from 'react';

export default function ForceReload() {
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return; // tel:, WhatsApp, bahar ke links
      if (url.hash && url.pathname === window.location.pathname) return; // same page #section
      e.preventDefault();
      e.stopPropagation();
      window.location.assign(url.href);
    };
    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, []);

  return null;
}