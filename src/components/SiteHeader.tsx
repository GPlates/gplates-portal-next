'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type SiteHeaderProps = {
  /**
   * 'default' hides the bar on scroll-down (all portal pages).
   * 'overlay' starts transparent over a full-screen hero and turns solid once
   * the page scrolls (landing page).
   */
  variant?: 'default' | 'overlay';
  /** Show the Log In / Sign Up links. The landing page hides them. */
  showAuthLinks?: boolean;
};

export function SiteHeader({ variant = 'default', showAuthLinks = true }: SiteHeaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 60);

      if (variant === 'overlay') {
        return;
      }

      if (currentScrollY <= 40) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [variant]);

  const classes = ['legacy-header', isVisible ? 'header-visible' : 'header-hidden'];
  if (variant === 'overlay') {
    classes.push('header-overlay', isScrolled ? 'header-solid' : 'header-transparent');
  }

  return (
    <header className={classes.join(' ')}>
      <nav className="legacy-navbar" aria-label="Main navigation">
        <div className="container legacy-nav-inner">
          <div className="brand-wrap">
            <Link href="/" className="brand-link" aria-label="GPlates Portal home">
              <img src="/img/gplates-portal-banner.png" alt="GPlates Portal" />
            </Link>
          </div>

          <div className="nav-menu-wrap">
            <div className="nav-menu-group">
              <div className="nav-dropdown">
                <button type="button" className="nav-toggle">Resources</button>
                <div className="nav-panel">
                  <a href="https://www.earthbyte.org/category/resources/">EarthByte Resources</a>
                  <a href="https://www.earthbyte.org/category/gplates/">GPlates Resources</a>
                  <a href="https://www.earthbyte.org/gplates-2-2-software-and-data-sets/">GPlates Sample Data</a>
                </div>
              </div>

              <div className="nav-dropdown">
                <button type="button" className="nav-toggle">Goto</button>
                <div className="nav-panel">
                  <a href="https://www.gplates.org">www.GPlates.org</a>
                  <a href="https://www.earthbyte.org">www.EarthByte.org</a>
                  <a href="https://discourse.gplates.org">Community Forum</a>
                  <Link href="/#apps">Applications</Link>
                  <Link href="/#people">People</Link>
                  <Link href="/#sponsors">Sponsors</Link>
                </div>
              </div>

              <div className="nav-dropdown">
                <button type="button" className="nav-toggle">About Us</button>
                <div className="nav-panel">
                  <a href="https://www.earthbyte.org/people/">Our Team</a>
                  <a href="https://www.earthbyte.org/contact-us-3/">Contact</a>
                  <a href="/portal/faq">FAQ</a>
                </div>
              </div>
            </div>
          </div>

          {showAuthLinks && (
            <div className="nav-auth">
              <a href="/ac/login" className="auth-link">
                <span className="glyphicon">&#x2709;</span> Log In
              </a>
              <a href="/ac/signup" className="auth-link signup-link">
                <span className="glyphicon">&#x1F464;</span> Sign Up
              </a>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}