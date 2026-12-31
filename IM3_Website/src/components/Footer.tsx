import React from 'react';
import SpecularButton from '@/components/ui/SpecularButton';

interface FooterProps {
  currentRoute: string;
  navigateTo: (path: string) => void;
}

export default function Footer({ currentRoute, navigateTo }: FooterProps) {
  const handleNavClick = (path: string) => {
    navigateTo(path);
  };

  return (
    <footer className="footer-container">
      <div className="footer-inner">
        <div className="footer-main-grid">
          {/* Left side: PCU conference logo & branding */}
          <div className="footer-left">
            <a
              className="footer-logo-card cursor-pointer"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              aria-label="IEEE IM3-2027 home"
            >
              <img
                src="/pcu-conference-logo.png"
                alt="PCU Conference Logo - Pimpri Chinchwad University"
                className="footer-logo-image"
              />
            </a>
            <h3 className="footer-tagline">
              Where disciplines converge.
              <br />
              Where ideas become innovation.
            </h3>
            <p className="footer-host-info">
              Hosted by PCET’s Pimpri Chinchwad University
              <br />
              Sate, Taluka Maval, Pune, Maharashtra 412206, India
              <br />
              <strong>Conference Dates: 6—8 May 2027</strong>
            </p>
          </div>

          {/* Right side: Specular Buttons for hyperlinking */}
          <div className="footer-right">
            <div className="footer-cta-wrapper">
              <p className="footer-cta-label">Featured Destination</p>
              <SpecularButton
                href="https://pcu.edu.in/"
                target="_blank"
                variant="featured"
                size="lg"
                radius={16}
                followMouse
                autoAnimate
              >
                <span>Official University Website</span>
                <svg
                  className="w-3.5 h-3.5 inline-block ml-1"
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
              </SpecularButton>
            </div>

            <div className="footer-specular-nav">
              <p className="footer-nav-label">Conference Navigation</p>
              <div className="footer-buttons-group">
                <SpecularButton
                  href="/#tracks"
                  size="sm"
                  radius={12}
                  followMouse
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(currentRoute === '/' ? '#tracks' : '/#tracks');
                  }}
                >
                  Call for Papers
                </SpecularButton>

                <SpecularButton
                  href="/about"
                  size="sm"
                  radius={12}
                  followMouse
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('/about');
                  }}
                >
                  About
                </SpecularButton>

                <SpecularButton
                  href="/dates"
                  size="sm"
                  radius={12}
                  followMouse
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('/dates');
                  }}
                >
                  Dates
                </SpecularButton>

                <SpecularButton
                  href="/submission-guidelines"
                  size="sm"
                  radius={12}
                  followMouse
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('/submission-guidelines');
                  }}
                >
                  Submission Guidelines
                </SpecularButton>

                <SpecularButton
                  href="/registration"
                  size="sm"
                  radius={12}
                  followMouse
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('/registration');
                  }}
                >
                  Registration
                </SpecularButton>

                <SpecularButton
                  href="/committees"
                  size="sm"
                  radius={12}
                  followMouse
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('/committees');
                  }}
                >
                  Leadership & Committee
                </SpecularButton>

                <SpecularButton
                  href="/advisory-committee"
                  size="sm"
                  radius={12}
                  followMouse
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('/advisory-committee');
                  }}
                >
                  Advisory Committee
                </SpecularButton>

                <SpecularButton
                  href="https://www.google.com/maps/search/?api=1&query=Pimpri+Chinchwad+University+Sate+Maval+Pune+Maharashtra+412206"
                  target="_blank"
                  size="sm"
                  radius={12}
                  followMouse
                >
                  <span>Directions</span>
                  <svg
                    className="w-3 h-3 inline-block ml-0.5"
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
                </SpecularButton>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p>© 2027 IEEE International Master-Mind Meet (IEEE IM3-2027). All rights reserved.</p>
          <p>
            PCET’s Pimpri Chinchwad University (PCU), Pune, India · Technical Co-Sponsorship Requested with IEEE Maharashtra Section
          </p>
        </div>
      </div>
    </footer>
  );
}
