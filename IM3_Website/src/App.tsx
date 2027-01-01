import { useEffect, useState, useRef } from 'react';
import HowItWorks, { type Step } from '@/components/ui/how-it-works';
import FlexCarousel, { type FlexCarouselRef, EIGHT_DOMAINS_ITEMS } from '@/components/ui/FlexCarousel';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import QrCodeFrame from '@/components/QrCodeFrame';
import SubmissionGuidelinesPage from '@/pages/SubmissionGuidelinesPage';

// Subpage components
import AboutPage from '@/pages/AboutPage';
import DatesPage from '@/pages/DatesPage';
import RegistrationPage from '@/pages/RegistrationPage';
import CommitteesPage, { CommitteeMemberCard, LEADERSHIP_MEMBERS } from '@/pages/CommitteesPage';
import AdvisoryCommitteePage from '@/components/AdvisoryCommitteePage';

export type PageRoute = '/' | '/about' | '/dates' | '/submission-guidelines' | '/registration' | '/committees' | '/advisory-committee';
const conferenceDates: Step[] = [
  {
    title: 'Call for Papers',
    description: 'Official announcement and paper submission portal opened for all eight multidisciplinary technical tracks.',
    dateBadge: '15 JAN',
    year: '2027',
    colorTheme: 'crimson',
  },
  {
    title: 'Initial Paper Submission Deadline',
    description: 'Last date for authors to submit full-length original research papers for double-blind peer review.',
    dateBadge: '20 FEB',
    year: '2027',
    colorTheme: 'blue',
  },
  {
    title: 'Notification of Acceptance',
    description: 'Double-blind peer review outcomes and reviewer feedback communicated to corresponding authors.',
    dateBadge: '15 MAR',
    year: '2027',
    colorTheme: 'purple',
  },
  {
    title: 'Camera-Ready Paper',
    description: 'Submission of final revised manuscript adhering to formatting and publication compliance standards.',
    dateBadge: '25 MAR',
    year: '2027',
    colorTheme: 'orange',
  },
  {
    title: 'Author Registration with Payment',
    description: 'Mandatory registration with fee payment for at least one author per paper for conference proceedings.',
    dateBadge: '31 MAR',
    year: '2027',
    colorTheme: 'crimson',
  },
  {
    title: 'Final Programme Agenda',
    description: 'Announcement of the complete conference schedule, track session allocations, and keynote speakers.',
    dateBadge: '20 APR',
    year: '2027',
    colorTheme: 'blue',
  },
  {
    title: 'IEEE IM3-2027 Conference',
    description: 'Three days of groundbreaking multidisciplinary paper presentations, workshops, and industry networking at PCU Pune.',
    dateBadge: '06–08 MAY',
    year: '2027',
    colorTheme: 'crimson',
  },
];

const fees = [
  ['Indian Student Author', '₹8,000', '₹9,000'],
  ['Indian Faculty Member', '₹9,000', '₹10,000'],
  ['Indian Industry Author', '₹10,000', '₹12,000'],
  ['International Author', 'USD 250', 'USD 300'],
  ['Indian Student Delegate', '₹2,500', '₹3,000'],
  ['Faculty / Research Delegate', '₹3,500', '₹4,500'],
  ['Industry Delegate', '₹5,000', '₹6,000'],
  ['International Delegate', 'USD 100', 'USD 125'],
];

const collaborators = [
  { name: 'Mahatma Phule Krishi Vidyapeeth', src: '/Collaborators/Mahatma_Phule_Krishi_Vidyapeeth_logo.webp' },
  { name: 'MAS', src: '/Collaborators/mas_logo.webp' },
  { name: 'MRSI', src: '/Collaborators/mrsi_logo.webp' },
];

const sponsors = [
  { name: 'Astute', src: '/Sponsors/Astute_logo.webp' },
  { name: 'Digitech', src: '/Sponsors/digitech_logo.webp' },
  { name: 'IR Tech', src: '/Sponsors/IR_Tech_logo.webp' },
  { name: 'NIBE', src: '/Sponsors/NIBE_logo.webp' },
  { name: 'Shimadzu', src: '/Sponsors/shimadzu_logo.webp' },
];

const galleryImages = [
  { alt: 'IM3 Conference main stage highlight', src: '/Gallery_Images/im3-main.webp' },
  { alt: 'Formal conference seating scene', src: '/Gallery_Images/Formal%20Conference%20Seating%20Scene.webp' },
  { alt: 'Conference keynote and session moment', src: '/Gallery_Images/images%20(1).webp' },
  { alt: 'Conference panel and audience gathering', src: '/Gallery_Images/images%20(2).webp' },
  { alt: 'Conference event highlight', src: '/Gallery_Images/Screenshot%202026-12-04%20214701.webp' },
];

// Clean inline SVG arrow - never renders as missing font glyph [x]
function Arrow({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M17 7H7M17 7V17" />
    </svg>
  );
}

function ConvergenceGraphic() {
  const nodes = [
    ['Artificial Intelligence', 'node-1'],
    ['Materials Science', 'node-2'],
    ['Healthcare Innovation', 'node-3'],
    ['Sustainable Systems', 'node-4'],
    ['Advanced Engineering', 'node-5'],
    ['Science & Society', 'node-6'],
  ];

  return (
    <div className="convergence" aria-hidden="true">
      <div className="orbit orbit-one">
        {nodes.slice(0, 2).map(([label, position]) => (
          <span className={`planet ${position}`} key={label}>
            <b>{label}</b>
          </span>
        ))}
      </div>
      <div className="orbit orbit-two">
        {nodes.slice(2, 4).map(([label, position]) => (
          <span className={`planet ${position}`} key={label}>
            <b>{label}</b>
          </span>
        ))}
      </div>
      <div className="orbit orbit-three">
        {nodes.slice(4).map(([label, position]) => (
          <span className={`planet ${position}`} key={label}>
            <b>{label}</b>
          </span>
        ))}
      </div>
      <div className="axis axis-x" />
      <div className="axis axis-y" />
      <h1 className="core-title" id="hero-title">
        <span className="core-logos">
          <img
            src="/ieee-im3-logo.webp"
            alt="IEEE IM3-2027"
            className="core-logo-im3"
          />
          <img
            src="/ieee-maharashtra.webp"
            alt="IEEE Maharashtra Section"
            className="core-logo-maharashtra"
          />
        </span>
        <span>IEEE</span>
        <span>International</span>
        <strong>Master-Mind</strong>
        <em>Meet 2027</em>
      </h1>
    </div>
  );
}

function SectionHead({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <div className="section-head" data-aos="fade-up">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': 'IEEE IM3-2027 | International Master-Mind Meet | PCU Pune',
  '/about': 'About | IEEE IM3-2027',
  '/dates': 'Important Dates | IEEE IM3-2027',
  '/submission-guidelines': 'Submission Guidelines | IEEE IM3-2027',
  '/registration': 'Registration | IEEE IM3-2027',
  '/committees': 'Leadership & Committee | IEEE IM3-2027',
  '/advisory-committee': 'Advisory Committee | IEEE IM3-2027',
};

function resolveRouteFromString(rawPath: string): PageRoute | null {
  const clean = rawPath.toLowerCase().split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';

  switch (clean) {
    case '/':
      return '/';
    case '/about':
      return '/about';
    case '/dates':
      return '/dates';
    case '/submission-guidelines':
      return '/submission-guidelines';
    case '/registration':
      return '/registration';
    case '/committees':
    case '/committee':
    case '/leadership':
      return '/committees';
    case '/advisory-committee':
    case '/advisory':
      return '/advisory-committee';
    default:
      return null;
  }
}

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return '/';

  const { hash, pathname } = window.location;
  if (hash.startsWith('#/')) {
    const legacyRoute = resolveRouteFromString(hash.slice(1));
    if (legacyRoute) return legacyRoute;
  }

  return resolveRouteFromString(pathname) ?? '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(getInitialRoute);
  const [activeDomainIndex, setActiveDomainIndex] = useState(0);
  const carouselRef = useRef<FlexCarouselRef>(null);

  // Keep URL canonical (no # or #/ route prefixes) and sync on browser navigation
  useEffect(() => {
    const syncCanonicalUrl = () => {
      const nextRoute = getInitialRoute();
      if (
        window.location.hash.startsWith('#/') ||
        window.location.pathname !== nextRoute
      ) {
        const preservedHash =
          window.location.hash && !window.location.hash.startsWith('#/')
            ? window.location.hash
            : '';
        window.history.replaceState(null, '', nextRoute + preservedHash);
      }
      setCurrentRoute(nextRoute);
    };

    syncCanonicalUrl();
    window.addEventListener('popstate', syncCanonicalUrl);
    window.addEventListener('hashchange', syncCanonicalUrl);

    return () => {
      window.removeEventListener('popstate', syncCanonicalUrl);
      window.removeEventListener('hashchange', syncCanonicalUrl);
    };
  }, []);

  // Update document title per route
  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

  // AOS (Animate On Scroll) Observer
  useEffect(() => {
    const aosElements = document.querySelectorAll<HTMLElement>('[data-aos]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    aosElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [currentRoute]);

  // Handle direct in-page anchor scroll on first load
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash.startsWith('#/')) return;

    requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }, []);

  const navigateTo = (path: string) => {
    if (path.startsWith('#') || path.startsWith('/#')) {
      const anchor = path.startsWith('/#') ? path.slice(1) : path;
      if (currentRoute === '/') {
        document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      window.history.pushState(null, '', '/');
      setCurrentRoute('/');
      setTimeout(() => {
        document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return;
    }

    const targetRoute = resolveRouteFromString(path) ?? '/';
    if (window.location.pathname !== targetRoute || window.location.hash) {
      window.history.pushState(null, '', targetRoute);
    }
    setCurrentRoute(targetRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDomainSelect = (index: number) => {
    setActiveDomainIndex(index);
    carouselRef.current?.goTo(index);
  };

  const currentDomain = EIGHT_DOMAINS_ITEMS[activeDomainIndex] || EIGHT_DOMAINS_ITEMS[0];
  const chiefPatrons = LEADERSHIP_MEMBERS.filter((member) => member.category === 'chief-patrons');

  return (
    <div id="top" className="min-h-screen flex flex-col justify-between w-full max-w-full overflow-x-clip">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* Global Navigation Header */}
      <Navbar currentRoute={currentRoute} navigateTo={navigateTo} />

      {/* Router View Switcher */}
      {currentRoute === '/about' && <AboutPage navigateTo={navigateTo} />}
      {currentRoute === '/dates' && <DatesPage navigateTo={navigateTo} />}
      {currentRoute === '/submission-guidelines' && <SubmissionGuidelinesPage />}
      {currentRoute === '/registration' && <RegistrationPage navigateTo={navigateTo} />}
      {currentRoute === '/committees' && <CommitteesPage navigateTo={navigateTo} />}
      {currentRoute === '/advisory-committee' && <AdvisoryCommitteePage navigateTo={navigateTo} />}

      {/* Primary Homepage View */}
      {currentRoute === '/' && (
        <main id="main">
          {/* Hero */}
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-grid">
              <div className="hero-art" data-aos="zoom-in" data-aos-duration="1000">
                <ConvergenceGraphic />
              </div>
            </div>
          </section>

          {/* Conference Date & Venue Band */}
          <section className="glance" aria-label="Conference date and venue">
            <div className="glance-inner">
              <div className="glance-item" data-aos="fade-up" data-aos-delay="100">
                <small>When</small>
                <strong>6th—8th May 2027</strong>
              </div>
              <div className="glance-item" data-aos="fade-up" data-aos-delay="200">
                <small>Where</small>
                <strong>Pimpri Chinchwad University, Maharashtra, India</strong>
              </div>
            </div>
          </section>

          {/* 01 / About Section with Learn More Button */}
          <section className="section about" id="about">
            <div className="about-layout">
              <div className="about-left">
                <SectionHead eyebrow="" title="About The Conference" />
                <article className="about-card">
                  <span className="about-card-label">Objectives & Impact</span>
                  <p className="about-paragraph">
                    IM3-2027 seeks to promote high-quality research, encourage emerging technologies and real-world applications, create opportunities for faculty members, scholars and students, and strengthen partnerships among universities, research organizations and industries. The conference is also expected to enhance PCU’s national and international visibility, expand multidisciplinary research networks, increase publication and collaboration opportunities, encourage technology transfer, and contribute to the University’s research, innovation ecosystem and academic excellence, while fostering inclusive dialogue and practical solutions to complex global and societal challenges.
                  </p>
                </article>
              </div>
              <div className="about-blocks">
                {[
                  {
                    label: 'Vision & Scope',
                    text: 'IM3-2027 aims to build upon the foundation established by IM3-2026 and further strengthen Pimpri Chinchwad University’s position as an international platform for multidisciplinary research, innovation and knowledge exchange. The conference will bring together researchers, academicians, scientists, industry professionals and students across science, engineering, technology, healthcare, agriculture, management, law and social sciences. It will emphasize rigorous peer review, high-impact technical sessions, meaningful industry–academia engagement, interdisciplinary problem-solving and sustained international research collaborations.',
                  },
                  {
                    label: 'Global Participation',
                    text: 'The conference expects academic and research engagement from countries including the USA, UK, South Korea, Australia, Germany, South Africa, Ireland, Japan, Sweden and Slovenia, alongside eminent scientists, academicians and industry leaders.',
                  },
                ].map((item) => (
                  <article key={item.label} className="about-card">
                    <span className="about-card-label">{item.label}</span>
                    <p className="about-paragraph">{item.text}</p>
                  </article>
                ))}
              </div>

              {/* Learn More Action Row */}
              <div className="about-actions">
                <button
                  type="button"
                  onClick={() => navigateTo('/about')}
                  className="btn-learn-more"
                >
                  <span>Learn More About IEEE IM3-2027 & PCU</span>
                  <Arrow />
                </button>
                <a
                  className="text-link !mt-0"
                  href="/#tracks"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('#tracks');
                  }}
                >
                  <span>Explore Technical Tracks</span>
                  <Arrow />
                </a>
              </div>
            </div>
          </section>

          {/* 02 / Eight Domains - Visually Stunning Flex Carousel */}
          <section className="section tracks" id="tracks">
            <div className="max-w-[1240px] mx-auto">
              <SectionHead
                eyebrow=""
                title="Technical Tracks"
                note="Explore the eight technical tracks for IEEE IM3-2027. Use the previous / next buttons or click any domain tab below to inspect the track cards."
              />

              {/* Domain Quick-Select Indicator Bar */}
              <div
                className="flex flex-wrap items-center justify-center gap-2 mt-8 mb-4"
                role="tablist"
                aria-label="Select technical domain"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                {EIGHT_DOMAINS_ITEMS.map((item, index) => {
                  const isActive = activeDomainIndex === index;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleDomainSelect(index)}
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-all duration-200 cursor-pointer ${isActive
                        ? 'bg-[#b91c2c] text-white border-[#b91c2c] shadow-md scale-105'
                        : 'bg-white/90 text-neutral-700 border-neutral-300 hover:border-[#b91c2c] hover:text-[#b91c2c]'
                        }`}
                    >
                      <span className="font-mono opacity-80">{String(index + 1).padStart(2, '0')}</span>
                      <span className="hidden md:inline">{item.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Luminous, Visually Appealing Carousel Stage */}
              <div
                className="tracks-stage"
                data-aos="zoom-in"
                data-aos-duration="850"
              >
                <FlexCarousel
                  ref={carouselRef}
                  items={EIGHT_DOMAINS_ITEMS}
                  preset="ribbon"
                  intro="rise"
                  cardHeight={0.65}
                  gap={22}
                  radius={24}
                  fit="portrait"
                  autoplay={false}
                  captureWheel={false}
                  showNavButtons={true}
                  focusOnClick={true}
                  captions={true}
                  onChange={(index) => setActiveDomainIndex(index)}
                />
              </div>

              {/* Active Domain Spotlight Showcase Card */}
              <div
                className="mt-6 p-6 md:p-8 rounded-2xl bg-white border border-neutral-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                data-aos="fade-up"
                data-aos-delay="150"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#fdf2f2] text-[#b91c2c] border border-[#f5d0d0]">
                      Track {String(activeDomainIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                      Domain Spotlight · {activeDomainIndex + 1} of 08
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-neutral-900 tracking-tight">
                    {currentDomain.title}
                  </h3>
                  <p className="text-sm md:text-base text-neutral-600 max-w-3xl leading-relaxed">
                    {currentDomain.description}
                  </p>
                  {currentDomain.tags && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {currentDomain.tags.map((tag) => (
                        <span key={tag} className="text-xs px-2.5 py-1 rounded-md bg-neutral-100 text-neutral-600 font-medium">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => carouselRef.current?.prev()}
                    className="px-4 py-2.5 text-xs font-semibold rounded-lg border border-neutral-300 text-neutral-700 hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    ← Prev Track
                  </button>
                  <button
                    type="button"
                    onClick={() => carouselRef.current?.next()}
                    className="px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#b91c2c] text-white hover:bg-[#7f1420] transition-colors cursor-pointer"
                  >
                    Next Track →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 03 / Call for Papers */}
          <section className="papers" id="papers">
            <div className="papers-grid">
              <div data-aos="fade-right">
                <p className="eyebrow light">03 / Call for papers</p>
                <h2>
                  Bring Your Research
                  <br />
                  into the Conversation
                </h2>
              </div>
              <div className="papers-copy" data-aos="fade-left" data-aos-delay="150">
                <p>
                  Original, unpublished research aligned with the conference tracks and interdisciplinary applications is invited. Submissions should demonstrate technical rigour, clear methodology, evidence and attention to reproducibility and practical or societal relevance.
                </p>
                <p>
                  The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for software development and support.
                </p>
                <ul>
                  <li>Proposed double-blind peer review</li>
                  <li>Oral and poster presentation formats</li>
                  <li>At least three independent reviewers proposed per paper</li>
                </ul>
                <div className="flex flex-wrap items-center gap-6">
                  <a
                    className="paper-submission-link"
                    href="https://cmt3.research.microsoft.com/IMMM2027"
                    target="_blank"
                    rel="noreferrer"
                  >
                  <button className="btn btn-light rounded-full cursor-pointer" type="button" title="Official submission destination ">
                    Paper Submission Link
                  </button>
                  </a>
                  <div className="flex flex-col items-center gap-2">
                    <QrCodeFrame
                      variant="dark"
                      className="w-[148px] sm:w-[160px]"
                    />
                    <span className="text-xs font-medium text-white/95 text-center leading-snug">
                      Scan QR for Paper Submission
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 04 / Important Dates with Learn More Button */}
          <section className="section dates" id="dates">
            <SectionHead
              eyebrow=""
              title="A clear path to May 2027."
              note="Official milestone timeline for paper submission, peer review, and conference proceedings. All dates are fixed as scheduled."
            />
            <div className="mt-12" data-aos="fade-up" data-aos-delay="100">
              <HowItWorks features={conferenceDates} />
            </div>

            {/* Learn More Button for Dates */}
            <div className="flex justify-center mt-12" data-aos="fade-up">
              <button
                type="button"
                onClick={() => navigateTo('/dates')}
                className="btn-learn-more"
              >
                <span>Learn More & Detailed Milestone Schedule</span>
                <Arrow />
              </button>
            </div>
          </section>

          {/* 05 / Registration Fees (on dark strip) */}
          <section className="registration" id="registration">
            <div className="registration-inner">
              <SectionHead
                eyebrow=""
                title="Registration fees."
                note="Fees are subject to revision. Taxes, bank charges and applicable additional-page charges will be announced separately."
              />
              <div className="fee-table" role="table" aria-label="Proposed registration fees" data-aos="fade-up" data-aos-delay="150">
                <div className="fee-row fee-head" role="row">
                  <span role="columnheader">Category</span>
                  <span role="columnheader">IEEE member</span>
                  <span role="columnheader">Non-IEEE</span>
                </div>
                {fees.map(([category, member, nonMember], idx) => (
                  <div
                    className="fee-row"
                    role="row"
                    key={category}
                    data-aos="fade-up"
                    data-aos-delay={String(50 * idx)}
                  >
                    <strong role="cell">{category}</strong>
                    <span role="cell" data-label="IEEE member">
                      {member}
                    </span>
                    <span role="cell" data-label="Non-IEEE">
                      {nonMember}
                    </span>
                  </div>
                ))}
              </div>

              {/* Learn More Action Box for Registration */}
              <div
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-8 p-6 rounded-2xl bg-white/[0.04] border border-[#3f3f46]"
                data-aos="fade-up"
              >
                <div>
                  <h4 className="font-bold text-white text-base">Want complete registration and policy details?</h4>
                  <p className="text-xs md:text-sm text-[#a1a1aa] mt-0.5">
                    Explore author privileges, presentation policies, IEEE member discount verification, and terms.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('/registration')}
                  className="btn-learn-more whitespace-nowrap shrink-0"
                >
                  <span>Learn More & Registration Guide</span>
                  <Arrow />
                </button>
              </div>
            </div>
          </section>

          {/* 06 / Leaderships & Committee */}
          <section className="leadership-showcase" id="committees">
            <div className="leadership-showcase-inner">
              <SectionHead eyebrow="" title="Leaderships & Committee" />
              <div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-12"
                data-aos="fade-up"
                data-aos-delay="150"
              >
                {chiefPatrons.map((person) => (
                  <CommitteeMemberCard key={person.name} person={person} />
                ))}
              </div>
              <div className="flex justify-center mt-12" data-aos="fade-up">
                <button
                  type="button"
                  onClick={() => navigateTo('/committees')}
                  className="btn-learn-more"
                >
                  <span>View All</span>
                  <Arrow />
                </button>
              </div>
            </div>
          </section>

          {/* Collaborators & Sponsors */}
          <section className="partners-showcase" aria-label="Collaborators and Sponsors">
            <div className="partners-showcase-inner">
              <div
                className="bg-white rounded-2xl border border-neutral-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-10 md:p-[50px] space-y-10"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <div className="space-y-6 text-center">
                  <h3 className="font-display text-sm md:text-base font-bold uppercase tracking-[0.16em] text-[#b91c2c]">
                    Collaborators
                  </h3>
                  <div className="flex flex-wrap items-center justify-center gap-10 md:gap-[70px]">
                    {collaborators.map((item) => (
                      <div key={item.src} className="flex items-center justify-center px-3 py-2">
                        <img
                          src={item.src}
                          alt={item.name}
                          loading="lazy"
                          className="h-[70px] sm:h-20 md:h-[100px] w-auto max-w-[225px] object-contain transition-transform duration-200 hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-neutral-200/80" />

                <div className="space-y-6 text-center">
                  <h3 className="font-display text-sm md:text-base font-bold uppercase tracking-[0.16em] text-[#b91c2c]">
                    Sponsors
                  </h3>
                  <div className="flex flex-wrap items-center justify-center gap-10 md:gap-[60px]">
                    {sponsors.map((item) => (
                      <div key={item.src} className="flex items-center justify-center px-3 py-2">
                        <img
                          src={item.src}
                          alt={item.name}
                          loading="lazy"
                          className="h-[60px] sm:h-[70px] md:h-20 w-auto max-w-[215px] object-contain transition-transform duration-200 hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery */}
          <section className="section gallery" id="gallery">
            <SectionHead eyebrow="" title="Gallery IM3-2026" />
            <div className="gallery-bento" data-aos="fade-up" data-aos-delay="150">
              {galleryImages.map((image, index) => (
                <div
                  key={image.src}
                  className={`gallery-bento-item ${index === 0 ? 'gallery-bento-item--featured' : ''}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* 09 / Venue */}
          <section className="venue" id="contact">
            <div className="venue-inner editorial-grid">
              <div className="section-head" data-aos="fade-up">
                <p className="eyebrow">09 / Host & venue</p>
                <h2>
                  Meet in Pune.
                  <br />
                  Think globally.
                </h2>
              </div>
              <div className="venue-copy" data-aos="fade-left" data-aos-delay="200">
                <p>
                  Hosted by PCET’s Pimpri Chinchwad University, a university environment shaped for interdisciplinary learning, research and industry connection.
                </p>
                <address>
                  Pimpri Chinchwad University
                  <br />
                  Sate, Taluka Maval, District Pune
                  <br />
                  Maharashtra 412206, India
                </address>
                <a
                  className="text-link"
                  href="https://www.google.com/maps/search/?api=1&query=Pimpri+Chinchwad+University+Sate+Maval+Pune+Maharashtra+412206"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Get directions</span>
                  <Arrow />
                </a>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* Global Footer with PCU Conference Logo & Specular Buttons */}
      <Footer currentRoute={currentRoute} navigateTo={navigateTo} />
    </div>
  );
}
