'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const LINKS = [
  { href: '/gallery', label: 'Gallery' },
  { href: '/commission', label: 'Commission' },
  { href: '/contact', label: 'Contact' },
] as const;

type NavbarProps = {
  /**
   * Site-wide commission status from Sanity. `undefined` means not known yet
   * (the streaming fallback), so no status is shown rather than a guess.
   */
  commissionsOpen?: boolean;
};

function isCurrent(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar({ commissionsOpen }: NavbarProps) {
  const pathname = usePathname();
  const menuId = useId();
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lastScrollY = useRef(0);
  const [isTucked, setIsTucked] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = useCallback((returnFocus: boolean) => {
    setIsMenuOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  }, []);

  // Tuck the bar away while scrolling down, bring it back on any scroll up.
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsTucked(y >= 10 && y > lastScrollY.current);
      lastScrollY.current = y;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // While the mobile menu is open: Esc and any press outside the bar close it.
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu(true);
    };
    const handlePointerDown = (event: PointerEvent) => {
      const nav = navRef.current;
      if (!nav || nav.contains(event.target as Node)) return;
      // Only pull focus back if it was inside the menu that is disappearing.
      closeMenu(nav.contains(document.activeElement));
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isMenuOpen, closeMenu]);

  // Hide Navbar on the studio route
  if (pathname?.startsWith('/studio')) {
    return null;
  }

  const navClassName = [
    styles.nav,
    isTucked && !isMenuOpen ? styles.tucked : '',
    isMenuOpen ? styles.menuOpen : '',
  ].filter(Boolean).join(' ');

  return (
    <nav ref={navRef} className={navClassName}>
      <Link
        href="/"
        className={styles.wordmark}
        aria-current={isCurrent(pathname, '/') ? 'page' : undefined}
        onClick={() => setIsMenuOpen(false)}
      >
        chilovesyuu
      </Link>

      <button
        ref={menuButtonRef}
        type="button"
        className={styles.menuButton}
        aria-label="Menu"
        aria-expanded={isMenuOpen}
        aria-controls={menuId}
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span className={styles.menuIcon} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <ul id={menuId} className={styles.links}>
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={isCurrent(pathname, href) ? 'page' : undefined}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className={styles.label}>{label}</span>
              {href === '/commission' && commissionsOpen === false && (
                <>
                  {/* The space keeps the accessible name "Commission Closed". */}
                  {' '}
                  <span className={styles.status}>Closed</span>
                </>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
