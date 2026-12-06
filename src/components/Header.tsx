import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import './header.css';

export interface NavLinkItem {
  label: string;
  to: string;
}

interface HeaderProps {
  navItems?: NavLinkItem[];
  onToggleDarkMode?: (isDark: boolean) => void;
}

const DEFAULT_NAV_ITEMS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Our studio', to: '/#our-studio' },
  { label: 'Contact', to: '/contact' },
];

export const Header: React.FC<HeaderProps> = ({
  navItems = DEFAULT_NAV_ITEMS,
  onToggleDarkMode,
}) => {
  const location = useLocation();
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Close mobile drawer whenever the route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Handle scrolling to hash targets (like /#our-studio) across routes
  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname, location.hash]);

  const handleThemeToggle = () => {
    const nextMode = !isDarkMode;
    setIsDarkMode(nextMode);
    onToggleDarkMode?.(nextMode);
  };

  const isLinkActive = (to: string): boolean => {
    // Hash links (e.g. "/#our-studio")
    if (to.includes('#')) {
      const [path, hash] = to.split('#');
      return (
        location.pathname === (path || '/') && location.hash === `#${hash}`
      );
    }

    // Home route ("/") should only be active when there is no hash like #our-studio
    if (to === '/') {
      return location.pathname === '/' && !location.hash;
    }

    // Standard page routes ("/products", "/contact")
    return (
      location.pathname === to || location.pathname.startsWith(`${to}/`)
    );
  };

  return (
    <header className={`fp-header ${isDarkMode ? 'fp-header--dark' : ''}`}>
      <div className="fp-header-container">
        {/* Brand Logo & Tagline */}
        <div className="fp-header-brand">
          <Link to="/" className="fp-header-logo">
            FINE PIECE
          </Link>
          <span className="fp-header-tagline">FURNITURE STUDIO</span>
        </div>

        {/* Desktop Nav & Actions */}
        <div className="fp-header-right">
          <nav className="fp-header-nav" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const active = isLinkActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`fp-header-nav-item ${
                    active ? 'fp-header-nav-item--active' : ''
                  }`}
                >
                  {item.label}
                  {active && <span className="fp-header-nav-indicator" />}
                </Link>
              );
            })}
          </nav>

          <div className="fp-header-actions">
            <button
              type="button"
              onClick={handleThemeToggle}
              className="fp-header-theme-btn"
            >
              {isDarkMode ? 'Light mode' : 'Dark mode'}
            </button>

            <Link to="/contact" className="fp-header-cta-btn">
              <span>Let&apos;s talk</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="fp-header-cta-icon"
              >
                <path
                  d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="square"
                />
              </svg>
            </Link>

            {/* Mobile Hamburger Trigger */}
            <button
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="fp-header-menu-btn"
            >
              <span
                className={`fp-header-hamburger ${
                  isMobileMenuOpen ? 'fp-header-hamburger--open' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {isMobileMenuOpen && (
        <div className="fp-header-mobile-drawer">
          <nav className="fp-header-mobile-nav">
            {navItems.map((item) => {
              const active = isLinkActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`fp-header-mobile-nav-item ${
                    active ? 'fp-header-mobile-nav-item--active' : ''
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="fp-header-mobile-actions">
            <button
              type="button"
              onClick={handleThemeToggle}
              className="fp-header-theme-btn fp-header-theme-btn--mobile"
            >
              {isDarkMode ? 'Light mode' : 'Dark mode'}
            </button>
            <Link
              to="/contact"
              className="fp-header-cta-btn fp-header-cta-btn--mobile"
            >
              <span>Let&apos;s talk</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="square"
                />
              </svg>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;