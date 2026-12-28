import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navItems, profile } from '../data/portfolio.js';
import { useTheme } from '../hooks/useTheme.js';
import Logo from './Logo.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import SparkStar from './SparkStar.jsx';
import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
} from './BrandIcons.jsx';

const EASE = [0.22, 1, 0.36, 1];

const socialLinks = [
  { label: 'GitHub', href: profile.socials.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: profile.socials.linkedin, Icon: LinkedinIcon },
  { label: 'Facebook', href: profile.socials.facebook, Icon: FacebookIcon },
  { label: 'WhatsApp', href: profile.whatsapp, Icon: WhatsappIcon },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  // Store the pathname the menu was opened on: any route change closes it automatically.
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const menuOpen = menuOpenPath === location.pathname;

  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const closeRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 961px)');
    const onChange = (event) => {
      if (event.matches) setMenuOpenPath(null);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const closeMenu = useCallback((returnFocus = false) => {
    setMenuOpenPath(null);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== 'Tab') return;

      const root = menuRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll('a[href], button:not([disabled])'),
      ).filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, closeMenu]);

  const menuMotion = reduceMotion
    ? {
        initial: false,
        animate: { opacity: 1 },
        exit: { opacity: 0, transition: { duration: 0 } },
        transition: { duration: 0 },
      }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.24, ease: 'easeOut' } },
        exit: { opacity: 0, transition: { duration: 0.18, ease: 'easeIn' } },
      };

  const listMotion = reduceMotion
    ? {}
    : {
        initial: 'hidden',
        animate: 'show',
        variants: {
          hidden: {},
          show: { transition: { staggerChildren: 0.055, delayChildren: 0.08 } },
        },
      };

  const itemVariants = reduceMotion
    ? undefined
    : {
        hidden: { opacity: 0, y: 22 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
      };

  const mobileMenu = (
    <motion.div
      id="mobile-menu"
      ref={menuRef}
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      {...menuMotion}
    >
      <div className="mobile-menu-top wrap">
        <Logo onClick={() => closeMenu(false)} />
        <div className="mobile-menu-top-actions">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            ref={closeRef}
            type="button"
            className="menu-toggle"
            aria-label="Close menu"
            onClick={() => closeMenu(true)}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      <motion.nav className="mobile-nav wrap" aria-label="Mobile" {...listMotion}>
        {navItems.map((item, index) => (
          <motion.div key={item.to} variants={itemVariants}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) => `mobile-nav-link${isActive ? ' is-active' : ''}`}
              onClick={() => closeMenu(false)}
            >
              <span className="mobile-nav-index" aria-hidden="true">
                0{index + 1}
              </span>
              <span className="mobile-nav-label">{item.label}</span>
              <ArrowUpRight size={26} aria-hidden="true" />
            </NavLink>
          </motion.div>
        ))}
      </motion.nav>

      <motion.div className="mobile-menu-footer wrap" {...listMotion}>
        <motion.div variants={itemVariants}>
          <Link
            to="/contact"
            className="btn btn-primary btn-lg mobile-menu-cta"
            onClick={() => closeMenu(false)}
          >
            Let&apos;s work together
            <ArrowUpRight size={18} aria-hidden="true" className="btn-arrow" />
          </Link>
        </motion.div>
        <motion.div className="mobile-menu-contact" variants={itemVariants}>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.phoneHref}>{profile.phone}</a>
        </motion.div>
        <motion.div className="mobile-socials" variants={itemVariants}>
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`}
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          ))}
        </motion.div>
      </motion.div>

      <SparkStar className="mobile-menu-decor" size={240} aria-hidden="true" />
    </motion.div>
  );

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="wrap header-inner">
          <Logo />

          <nav className="desktop-nav" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <Link to="/contact" className="btn btn-primary btn-sm header-cta">
              Let&apos;s talk
              <ArrowUpRight size={16} aria-hidden="true" className="btn-arrow" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpenPath(location.pathname)}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>

        <motion.div
          className="scroll-progress"
          style={{ scaleX: progress }}
          aria-hidden="true"
        />
      </header>

      {createPortal(
        <AnimatePresence>{menuOpen ? mobileMenu : null}</AnimatePresence>,
        document.body,
      )}
    </>
  );
}
