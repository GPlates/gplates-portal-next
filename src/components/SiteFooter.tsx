'use client';

import { useEffect, useState } from 'react';

type SiteFooterProps = {
  /** 'fixed' slides in at the bottom of the viewport (portal pages); 'static' sits at the end of the page (landing page). */
  variant?: 'fixed' | 'static';
};

export function SiteFooter({ variant = 'fixed' }: SiteFooterProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (variant === 'static') {
      return;
    }

    const handleScroll = () => {
      const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10;
      setIsVisible(nearBottom);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [variant]);

  const className =
    variant === 'static' ? 'legacy-footer footer-static' : `legacy-footer ${isVisible ? 'footer-visible' : 'footer-hidden'}`;

  return (
    <footer className={className}>
      <div className="container legacy-footer-inner">
        <span className="copyright-long" suppressHydrationWarning>
          Copyright &copy; 2015-{new Date().getFullYear()} The University of Sydney. All rights reserved.
        </span>
        <a href="http://sydney.edu.au/disclaimer.html">Disclaimer</a>
        <a href="http://sydney.edu.au/privacy-policy.html">Privacy</a>
      </div>
    </footer>
  );
}