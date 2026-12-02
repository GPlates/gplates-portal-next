'use client';

import { Open_Sans, Poppins } from 'next/font/google';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { appCategories, apps, people, sponsors, type AppCategory } from './landingData';
import './landing.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--lp-font-heading' });
const openSans = Open_Sans({ subsets: ['latin'], variable: '--lp-font-body' });

const PORTAL_LAUNCH_YEAR = 2015;

/* ---------- small inline icons (stroke icons, inherit currentColor) ---------- */

const icons: Record<string, ReactNode> = {
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3 2 8l10 5 10-5-10-5Z" />
      <path d="m2 13 10 5 10-5M2 17.5 12 22l10-4.5" />
    </>
  ),
  mountain: (
    <>
      <path d="m3 20 6-10 4 6 2-3 6 7H3Z" />
      <circle cx="17" cy="6" r="2" />
    </>
  ),
  code: (
    <>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
    </>
  ),
  notebook: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 7h6M9 11h6M9 15h3M3 7h2M3 12h2M3 17h2" />
    </>
  ),
  map: (
    <>
      <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z" />
      <path d="M9 4v14M15 6v14" />
    </>
  ),
  launch: (
    <>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7.5v.5" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
};

function Icon({ name, size = 24 }: { name: keyof typeof icons; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

/* ---------- counters ---------- */

function Counter({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  // The server renders the final value; on the client, count up from zero the
  // first time the counter scrolls into view (writes to the DOM, not state).
  useEffect(() => {
    const node = ref.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!node || reduceMotion || !('IntersectionObserver' in window)) return;

    let frame = 0;
    node.textContent = '0';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1400;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          node.textContent = String(Math.round(value * (1 - Math.pow(1 - t, 3))));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = String(value);
    };
  }, [value]);

  return (
    <div className="lp-counter">
      <span className="lp-counter-value" ref={ref} suppressHydrationWarning>
        {value}
      </span>
      <p>{label}</p>
    </div>
  );
}

/* ---------- content ---------- */

const capabilities = [
  { icon: 'globe', title: '3D visualisation', text: 'Explore geophysical and geological grids on an interactive Cesium globe, right in the browser.' },
  { icon: 'layers', title: 'Plate reconstructions', text: 'Rewind gravity, magnetics, geology and age grids through geological time with GPlates.' },
  { icon: 'mountain', title: 'Dynamic topography', text: 'Inspect surface dynamic topography from mantle convection models.' },
  { icon: 'code', title: 'Reconstruction services', text: 'Reconstruct your own points and files with pyGPlates-powered web services.' },
] as const;

const services = [
  {
    icon: 'globe',
    title: 'Virtual Earth',
    text: 'Gravity, magnetic anomalies, topography, seafloor lithology and more, rendered on a 3D globe.',
    href: '#apps',
  },
  {
    icon: 'layers',
    title: 'Deep-time reconstructions',
    text: 'Interactive plate tectonic reconstructions of global datasets, back to the supercontinent Rodinia.',
    href: '/cesium/?view=Rodinia',
  },
  {
    icon: 'mountain',
    title: 'Dynamic topography',
    text: 'Compare published mantle convection models and extract profiles across the surface.',
    href: '/portal/dt/',
  },
  {
    icon: 'map',
    title: 'Paleomap Maker',
    text: 'Draw coastlines, cities and graticules for any reconstruction model and age, in any projection.',
    href: '/map',
  },
  {
    icon: 'code',
    title: 'GPlates Web Service',
    text: 'A REST API for reconstructing points, polygons and rasters with published plate models.',
    href: 'https://gwsdoc.gplates.org/',
  },
  {
    icon: 'notebook',
    title: 'PyGPlates notebooks',
    text: 'Jupyter notebooks that teach plate tectonic analysis with pyGPlates, step by step.',
    href: 'https://github.com/GPlates/pygplates-tutorials#readme',
  },
] as const;

const socialLinks = [
  { href: 'https://twitter.com/earthbytegroup', label: 'Twitter', icon: '/img/twitter-128x128.png' },
  { href: 'https://www.facebook.com/earthbyte', label: 'Facebook', icon: '/img/facebook-128x128.png' },
  { href: 'https://www.youtube.com/channel/UCa41IQEhmmuXmz9J6iMfsnA', label: 'YouTube', icon: '/img/youtube-128x128.png' },
  { href: 'https://www.instagram.com/explore/tags/earthbyte/top/', label: 'Instagram', icon: '/img/instagram-128x128.png' },
];

const isExternal = (href: string) => /^https?:\/\//.test(href);

function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="lp-section-header">
      <h2 className="lp-section-title">{title}</h2>
      <span className="lp-section-rule" aria-hidden="true" />
      <p className="lp-section-description">{description}</p>
    </div>
  );
}

export default function HomePage() {
  const [filter, setFilter] = useState<AppCategory | 'all'>('all');
  const yearsOnline = new Date().getFullYear() - PORTAL_LAUNCH_YEAR;

  const visibleApps = useMemo(() => (filter === 'all' ? apps : apps.filter((app) => app.category === filter)), [filter]);

  return (
    <main className={`landing ${poppins.variable} ${openSans.variable}`}>
      <SiteHeader variant="overlay" showAuthLinks={false} />

      {/* ---------- Hero ---------- */}
      <section className="lp-hero" aria-labelledby="lp-hero-title">
        <div className="lp-hero-inner">
          <img className="lp-hero-logo" src="/img/newlogo.svg" alt="GPlates logo" width={84} height={84} />
          <h1 id="lp-hero-title">Your Gateway to an Interactive Virtual Earth</h1>
          <p className="lp-hero-lead">
            Explore geophysical and geological data in 3D, and reconstruct the planet through deep time, all in your
            browser.
          </p>
          <div className="lp-hero-actions">
            <a href="#apps" className="lp-btn lp-btn-solid">
              Explore the apps
            </a>
            <a href="https://discourse.gplates.org" target="_blank" rel="noreferrer" className="lp-btn">
              Community forum
            </a>
            <a href="/portal/welcome" className="lp-btn">
              Learn more
            </a>
          </div>
          <div className="lp-social">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} aria-label={link.label} target="_blank" rel="noreferrer">
                <img src={link.icon} alt="" width={22} height={22} />
              </a>
            ))}
          </div>
        </div>
        <a href="#about" className="lp-scroll-hint" aria-label="Scroll to content">
          <Icon name="chevron" size={28} />
        </a>
        <p className="lp-hero-credit">
          Relief: NOAA ETOPO1 · Plate boundaries: Bird (2002); subduction zones in orange
        </p>
      </section>

      {/* ---------- About ---------- */}
      <section id="about" className="lp-section lp-about">
        <div className="container lp-about-grid">
          <div className="lp-about-copy">
            <h2 className="lp-about-title">One portal, the whole Earth through time</h2>
            <p>
              The GPlates Portal is a gateway to web applications for the interactive visualisation of cutting-edge
              geoscience datasets. It is built by the{' '}
              <a href="https://www.earthbyte.org/" target="_blank" rel="noreferrer">
                EarthByte Group
              </a>{' '}
              at the University of Sydney, developers of the open-source plate reconstruction software GPlates.
            </p>
            <ul className="lp-icon-boxes">
              {capabilities.map((item) => (
                <li key={item.title} className="lp-icon-box">
                  <span className="lp-icon-ring">
                    <Icon name={item.icon} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lp-about-media">
            <img
              src="/img/agegrid-recon-1-800x470.png"
              alt="Reconstructed seafloor age grid on the GPlates Portal globe"
              width={800}
              height={470}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ---------- Facts ---------- */}
      <section className="lp-section lp-facts">
        <div className="container">
          <SectionHeader title="Facts" description="Free, open and running in any modern web browser." />
          <div className="lp-counters">
            <Counter value={apps.length} label="Interactive apps" />
            <Counter value={people.length} label="Contributors" />
            <Counter value={sponsors.length} label="Partner institutions" />
            <Counter value={yearsOnline} label="Years online" />
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="lp-section lp-services">
        <div className="container">
          <SectionHeader title="What you can do" description="From quick looks at global grids to scripted reconstructions." />
          <div className="lp-service-grid">
            {services.map((service) => (
              <a
                key={service.title}
                href={service.href}
                className="lp-service-box"
                {...(isExternal(service.href) ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <span className="lp-service-icon">
                  <Icon name={service.icon} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Call to action ---------- */}
      <section className="lp-cta">
        <div className="container lp-cta-inner">
          <div>
            <h2>Join the GPlates community</h2>
            <p>
              Ask questions, share reconstructions and get help from GPlates developers and users around the world.
            </p>
          </div>
          <a href="https://discourse.gplates.org" target="_blank" rel="noreferrer" className="lp-btn">
            Visit the forum
          </a>
        </div>
      </section>

      {/* ---------- Apps (portfolio) ---------- */}
      <section id="apps" className="lp-section lp-apps">
        <div className="container">
          <SectionHeader title="Applications" description="Launch any app straight into the globe, or read the details first." />

          <div className="lp-filters" role="group" aria-label="Filter applications">
            {appCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={filter === category.id ? 'lp-filter is-active' : 'lp-filter'}
                aria-pressed={filter === category.id}
                onClick={() => setFilter(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="lp-app-grid">
            {visibleApps.map((app) => (
              <article key={app.name} className="lp-app" id={app.name.toLowerCase().replace(/\s+/g, '-')}>
                <a href={app.url} className="lp-app-media" aria-label={`Launch ${app.name}`}>
                  <img src={app.iconUrl} alt="" loading="lazy" />
                </a>
                <div className="lp-app-overlay">
                  <h3 title={app.name}>{app.name}</h3>
                  <div className="lp-app-actions">
                    <a href={app.url} className="lp-app-action" title={`Launch ${app.name}`}>
                      <Icon name="launch" size={18} />
                      <span>Launch</span>
                    </a>
                    {app.infoUrl ? (
                      <a href={app.infoUrl} className="lp-app-action" title={`About ${app.name}`}>
                        <Icon name="info" size={18} />
                        <span>Details</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- People (team) ---------- */}
      <section id="people" className="lp-section lp-team">
        <div className="container">
          <SectionHeader title="People" description="The researchers and developers behind the portal's data and software." />
          <div className="lp-team-grid">
            {people.map((person) => (
              <a key={person.name} href={person.url} className="lp-member" target="_blank" rel="noreferrer">
                <span className="lp-member-photo">
                  <img src={person.photoUrl} alt="" loading="lazy" width={180} height={180} />
                </span>
                <strong>{person.name}</strong>
                {person.title ? <span className="lp-member-title">{person.title}</span> : null}
                {person.work ? <span className="lp-member-work">{person.work}</span> : null}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Sponsors ---------- */}
      <section id="sponsors" className="lp-section lp-sponsors">
        <div className="container">
          <SectionHeader title="Sponsors & partners" description="The GPlates Portal is supported by these organisations." />
          <div className="lp-sponsor-logos">
            {sponsors.map((sponsor) => (
              <a key={sponsor.name} href={sponsor.url} target="_blank" rel="noreferrer" title={sponsor.name}>
                <img src={sponsor.logoUrl} alt={`${sponsor.name} logo`} loading="lazy" />
              </a>
            ))}
          </div>
          <div className="lp-sponsor-list">
            {sponsors.map((sponsor) => (
              <details key={sponsor.name} className="lp-sponsor">
                <summary>{sponsor.name}</summary>
                <p>
                  <strong>{sponsor.name}</strong>
                  {sponsor.description.startsWith(',') ? sponsor.description : ` ${sponsor.description}`}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter variant="static" />
    </main>
  );
}
