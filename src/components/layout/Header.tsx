'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { themes } from '@/types/theme';
import styles from './Header.module.scss';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/tours', label: 'Tours' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setThemeDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className={`header ${styles.header}`}>
      <div className={`container header__container ${styles.container}`}>
        <div className={`header__logo ${styles.logoWrapper}`} ref={dropdownRef}>
          <button
            className={styles.logoButton}
            onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
            aria-expanded={themeDropdownOpen}
            aria-haspopup="true"
          >
            <span className={`header__logo-text ${styles.logoText}`}>Taste of Austin Tours</span>
            <svg
              className={`${styles.logoChevron} ${themeDropdownOpen ? styles.logoChevronOpen : ''}`}
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.5 4.5L6 8L9.5 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {themeDropdownOpen && (
            <div className={styles.themeDropdown}>
              <div className={styles.themeDropdownHeader}>Choose Theme</div>
              {themes.map((t) => (
                <button
                  key={t.name}
                  className={`${styles.themeOption} ${theme === t.name ? styles.themeOptionActive : ''}`}
                  onClick={() => {
                    setTheme(t.name);
                    setThemeDropdownOpen(false);
                  }}
                >
                  <span className={styles.themeOptionName}>{t.label}</span>
                  <span className={styles.themeOptionDesc}>{t.description}</span>
                  {theme === t.name && (
                    <svg
                      className={styles.themeOptionCheck}
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M13.5 4.5L6.5 11.5L2.5 7.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <nav className={`header__nav ${styles.nav} ${mobileMenuOpen ? styles.navOpen : ''}`}>
          <ul className={`header__nav-list ${styles.navList}`}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={styles.navLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className={`header__actions ${styles.navActions}`}>
            <Link href="/book" className="btn btn--primary">
              Book a Tour
            </Link>
          </div>
        </nav>

        <button
          className={styles.mobileToggle}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <span className={styles.hamburger} />
        </button>
      </div>
    </header>
  );
}
