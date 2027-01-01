import { useState } from 'react';

interface NavbarProps {
  currentRoute: string;
  navigateTo: (path: string) => void;
}

export default function Navbar({ currentRoute, navigateTo }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Dates', path: '/dates' },
    { label: 'Submission Guidelines', path: '/submission-guidelines' },
    { label: 'Registration', path: '/registration' },
    { label: 'Leadership & Committee', path: '/committees' },
    { label: 'Advisory Committee', path: '/advisory-committee' },
    { label: 'Contact', path: currentRoute === '/' ? '#contact' : '/#contact' },
  ];

  const handleNavClick = (path: string) => {
    setMenuOpen(false);
    navigateTo(path);
  };

  return (
    <header className="site-header">
      {/* Top Institutional & Conference Logo Bar */}
      <div className="logo-bar" aria-label="Institutional and conference logos">
        <div className="logo-bar-inner">
          <div className="logo-group logo-group-left">
            <img
              className="logo-item logo-pcet"
              src="/pcet-logo.png"
              alt="Pimpri Chinchwad Education Trust"
            />
            <a
              className="logo-link cursor-pointer"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              aria-label="IEEE IM3-2027 home"
            >
              <img
                className="logo-item logo-pcu"
                src="/pcu-conference-logo.png"
                alt="Pimpri Chinchwad University"
              />
            </a>
          </div>

          <div className="logo-group logo-group-right">
            <img
              className="logo-item logo-im3"
              src="/ieee-im3-logo.webp"
              alt="IEEE IM3-2027 Conference"
            />
            <img
              className="logo-item logo-ieee-mh"
              src="/ieee-maharashtra.webp"
              alt="IEEE Maharashtra Section"
            />
          </div>
        </div>
      </div>

      {/* Existing Navigation Bar */}
      <div className="nav-bar">
        <div className="nav-shell">
          {/* Desktop & Mobile Navigation Links */}
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive = currentRoute === item.path;
              return (
                <a
                  key={item.label}
                  href={item.path}
                  className={`cursor-pointer ${isActive ? 'active-nav-link text-[#b91c2c] font-bold' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.path);
                  }}
                >
                  {item.label}
                </a>
              );
            })}

            <a
              className="mobile-nav-cta cursor-pointer"
              href="https://cmt3.research.microsoft.com/IMMM2027"
              target="_blank"
              rel="noreferrer"
            >
              <span>Paper Submission</span>
              <svg
                className="w-3.5 h-3.5"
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
            </a>
          </nav>

          {/* Primary Call to Action Button */}
          <a
            className="nav-cta cursor-pointer"
            title="Tracks & Call for Papers"
            href="https://cmt3.research.microsoft.com/IMMM2027"
            target="_blank"
            rel="noreferrer"
          >
            <span>Paper Submission</span>
            <svg
              className="w-3.5 h-3.5"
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
          </a>

          {/* Mobile Menu Hamburger */}
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
