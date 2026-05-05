'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { categories } from '@/lib/gallery-data';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Kontakt', href: '/kontakt' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setWorkOpen(false);
  }, [pathname]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setWorkOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-700"
        style={{
          background: scrolled
            ? 'rgba(10, 10, 10, 0.88)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(255, 255, 255, 0.06)'
            : 'none',
        }}
      >
        <div className="container-wide flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-xl md:text-2xl tracking-wide text-cream hover:text-gold transition-colors duration-300 no-select"
            style={{ color: 'var(--color-cream)' }}
          >
            Dave<span style={{ color: 'var(--color-gold)' }}>.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10" aria-label="Hauptnavigation">
            {navLinks.map((link) => (
              <NavLink key={link.href} href={link.href} active={pathname === link.href}>
                {link.label}
              </NavLink>
            ))}

            {/* Work Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setWorkOpen((v) => !v)}
                className="flex items-center gap-1.5 text-sm tracking-widest uppercase transition-colors duration-300"
                style={{
                  color: pathname.startsWith('/work')
                    ? 'var(--color-gold)'
                    : 'var(--color-mist)',
                  letterSpacing: '0.12em',
                  fontSize: '0.75rem',
                }}
                aria-expanded={workOpen}
              >
                Work
                <motion.svg
                  width="10"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                  animate={{ rotate: workOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </motion.svg>
              </button>

              <AnimatePresence>
                {workOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                    transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 glass py-3 min-w-48"
                    style={{ borderRadius: '2px' }}
                  >
                    <Link
                      href="/work"
                      className="block px-6 py-2.5 text-xs tracking-widest uppercase transition-colors duration-200"
                      style={{ color: 'var(--color-sand)', letterSpacing: '0.15em' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-sand)')}
                    >
                      Alle Arbeiten
                    </Link>
                    <div className="my-2 mx-6 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/work/${cat.slug}`}
                        className="block px-6 py-2 text-xs tracking-widest uppercase transition-colors duration-200"
                        style={{ color: 'var(--color-mist)', letterSpacing: '0.12em' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-cream)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-mist)')}
                      >
                        {cat.titleShort}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-6">
            <Link href="/kontakt" className="btn-gold hidden md:inline-flex text-xs">
              Anfrage stellen
            </Link>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
              aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
              aria-expanded={menuOpen}
            >
              <motion.span
                className="block h-px w-6"
                style={{ background: 'var(--color-cream)' }}
                animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }}
                transition={{ duration: 0.35 }}
              />
              <motion.span
                className="block h-px w-6"
                style={{ background: 'var(--color-cream)' }}
                animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }}
                transition={{ duration: 0.25 }}
              />
              <motion.span
                className="block h-px w-6"
                style={{ background: 'var(--color-cream)' }}
                animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }}
                transition={{ duration: 0.35 }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 flex flex-col"
            style={{ background: 'rgba(10, 10, 10, 0.97)', backdropFilter: 'blur(20px)' }}
          >
            <nav className="flex flex-col justify-center h-full container-wide gap-2" aria-label="Mobile Navigation">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                >
                  <Link
                    href={link.href}
                    className="block py-3 font-serif text-4xl md:text-5xl"
                    style={{ color: pathname === link.href ? 'var(--color-gold)' : 'var(--color-cream)' }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Work category links */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.37, duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              >
                <Link
                  href="/work"
                  className="block py-3 font-serif text-4xl md:text-5xl"
                  style={{ color: pathname.startsWith('/work') ? 'var(--color-gold)' : 'var(--color-cream)' }}
                >
                  Work
                </Link>
                <div className="flex flex-wrap gap-x-5 gap-y-1 mt-1 ml-0.5">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/work/${cat.slug}`}
                      className="text-xs tracking-widest uppercase py-1 transition-colors duration-200"
                      style={{ color: 'var(--color-fog)', letterSpacing: '0.15em' }}
                    >
                      {cat.titleShort}
                    </Link>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.4 }}
                className="mt-10"
              >
                <Link href="/kontakt" className="btn-gold">
                  Anfrage stellen
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Reusable desktop nav link with animated underline
function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="relative text-xs tracking-widest uppercase transition-colors duration-300 group"
      style={{
        color: active ? 'var(--color-gold)' : 'var(--color-mist)',
        letterSpacing: '0.12em',
      }}
    >
      {children}
      <span
        className="absolute -bottom-0.5 left-0 h-px transition-all duration-500"
        style={{
          background: 'var(--color-gold)',
          width: active ? '100%' : '0%',
        }}
      />
    </Link>
  );
}
