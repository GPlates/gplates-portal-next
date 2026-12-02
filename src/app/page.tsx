'use client';

import { Open_Sans, Poppins, Source_Serif_4 } from 'next/font/google';
import { useMemo, useState, type ReactNode } from 'react';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { appCategories, apps, people, sponsors, type AppCategory } from './landingData';
import './landing.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--lp-font-heading' });
const openSans = Open_Sans({ subsets: ['latin'], variable: '--lp-font-body' });
const sourceSerif = Source_Serif_4({ subsets: ['latin'], weight: ['600'], variable: '--lp-font-display' });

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
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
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

/* ---------- content ---------- */

const capabilities = [
  {
    icon: 'globe',
    title: '3D visualisation',
    text: (
      <>
        Explore geophysical and geological grids on an interactive{' '}
        <a href="https://cesium.com/" target="_blank" rel="noreferrer">
          Cesium
        </a>{' '}
        globe, right in the browser.
      </>
    ),
  },
  {
    icon: 'layers',
    title: 'Plate reconstructions',
    text: (
      <>
        Rewind gravity, magnetics, geology and age grids through geological time with{' '}
        <a href="https://www.gplates.org/" target="_blank" rel="noreferrer">
          GPlates
        </a>
        .
      </>
    ),
  },
  { icon: 'mountain', title: 'Dynamic topography', text: 'Inspect surface dynamic topography from mantle convection models.' },
  {
    icon: 'code',
    title: 'Reconstruction services',
    text: (
      <>
        Reconstruct your own points and files with{' '}
        <a href="https://gplates.github.io/GPlates/pygplates/stable/" target="_blank" rel="noreferrer">
          pyGPlates
        </a>
        -powered web services.
      </>
    ),
  },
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

/* A few twinkling stars, kept to the dark edges of the hero (away from the globe). */
const stars = [
  { top: 14, left: 6, size: 2, delay: 0, duration: 3.2 },
  { top: 24, left: 19, size: 1.5, delay: 1.4, duration: 4.1 },
  { top: 38, left: 4, size: 2.5, delay: 2.2, duration: 3.6 },
  { top: 52, left: 14, size: 1.5, delay: 0.6, duration: 4.6 },
  { top: 66, left: 7, size: 2, delay: 3.1, duration: 3.9 },
  { top: 78, left: 21, size: 1.5, delay: 1.9, duration: 5.2 },
  { top: 88, left: 10, size: 2.5, delay: 0.3, duration: 4.4 },
  { top: 18, left: 30, size: 1.5, delay: 2.7, duration: 3.4 },
  { top: 12, left: 93, size: 2, delay: 1.1, duration: 4.8 },
  { top: 30, left: 97, size: 1.5, delay: 3.6, duration: 3.7 },
  { top: 86, left: 95, size: 2, delay: 2.4, duration: 4.2 },
  { top: 94, left: 33, size: 1.5, delay: 0.9, duration: 5 },
];

const resourceLinks = [
  { title: 'GPlates', text: 'Desktop software for interactive plate tectonic reconstructions.', href: 'https://www.gplates.org/' },
  { title: 'GPlately', text: 'Python tools for plate reconstructions and plotting, built on pyGPlates.', href: 'https://github.com/GPlates/gplately' },
  { title: 'pyGPlates', text: 'The Python library for GPlates functionality, with full documentation.', href: 'https://gplates.github.io/GPlates/pygplates/stable/' },
  { title: 'GPlates Web Service', text: 'REST API for reconstructing points, polygons and rasters with published plate models.', href: 'https://gwsdoc.gplates.org/' },
  { title: 'EarthByte', text: 'The research group behind GPlates and the GPlates Portal.', href: 'https://www.earthbyte.org/' },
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

  const [query, setQuery] = useState('');

  const visibleApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return apps.filter((app) => (filter === 'all' || app.category === filter) && (!q || app.name.toLowerCase().includes(q)));
  }, [filter, query]);

  return (
    <main className={`landing ${poppins.variable} ${openSans.variable} ${sourceSerif.variable}`}>
      <SiteHeader variant="overlay" />

      {/* ---------- Hero ---------- */}
      <section className="lp-hero" aria-labelledby="lp-hero-title">
        <div className="lp-stars" aria-hidden="true">
          {stars.map((star, i) => (
            <span
              key={i}
              className="lp-star"
              style={{
                top: `${star.top}%`,
                left: `${star.left}%`,
                width: star.size,
                height: star.size,
                animationDelay: `${star.delay}s`,
                animationDuration: `${star.duration}s`,
              }}
            />
          ))}
        </div>
        <div className="lp-hero-inner">
          <h1 id="lp-hero-title">Gateway to an Interactive Virtual Earth</h1>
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
            <h2 className="lp-about-title">The Earth Through Time</h2>
            <p>
              The <strong>GPlates Portal</strong> is a gateway to web applications for the interactive visualisation of cutting-edge
              geoscience datasets. It is built by the{' '}
              <a href="https://www.earthbyte.org/" target="_blank" rel="noreferrer">
                EarthByte Group
              </a>{' '}
              at the{' '}
              <a href="https://www.sydney.edu.au/" target="_blank" rel="noreferrer">
                University of Sydney
              </a>
              , developers of the open-source plate reconstruction software{' '}
              <a href="https://www.gplates.org/" target="_blank" rel="noreferrer">
                GPlates
              </a>
              .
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
            <div className="lp-about-video">
              <iframe
                src="https://www.youtube.com/embed/y17KXFA0LAM?autoplay=1&mute=1&playsinline=1&loop=1&playlist=y17KXFA0LAM&rel=0&modestbranding=1"
                title="GPlates and Prof Dietmar Muller at 10 Year Celebration of AuScope"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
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
          <SectionHeader title="Applications" description="Explore the Earth, past and present, in your browser." />

          <div className="lp-app-search">
            <Icon name="search" size={18} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search apps"
              aria-label="Search applications"
            />
          </div>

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
          {visibleApps.length === 0 ? (
            <p className="lp-app-empty">
              No apps match &ldquo;{query.trim()}&rdquo;
              {filter === 'all' ? '' : ' in this category'}.
            </p>
          ) : null}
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
            {[true, false].map((featured) => (
              <div key={String(featured)} className="lp-sponsor-row">
                {sponsors
                  .filter((sponsor) => Boolean(sponsor.featured) === featured)
                  .map((sponsor) => (
                    <a key={sponsor.name} href={sponsor.url} target="_blank" rel="noreferrer" title={sponsor.name}>
                      <img src={sponsor.logoUrl} alt={`${sponsor.name} logo`} loading="lazy" />
                    </a>
                  ))}
              </div>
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

      {/* ---------- Links ---------- */}
      <section id="links" className="lp-section lp-links">
        <div className="container">
          <SectionHeader title="Links" description="Software, libraries and research behind the portal." />
          <ul className="lp-link-grid">
            {resourceLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="lp-link-card" target="_blank" rel="noreferrer">
                  <span className="lp-link-title">
                    {link.title}
                    <Icon name="launch" size={16} />
                  </span>
                  <span className="lp-link-text">{link.text}</span>
                  <span className="lp-link-url">{link.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter variant="static" />
    </main>
  );
}
