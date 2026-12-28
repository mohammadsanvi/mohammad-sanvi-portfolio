import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, Mail, Phone } from 'lucide-react';
import { navItems, profile, projects } from '../data/portfolio.js';
import Logo from './Logo.jsx';
import Reveal from './Reveal.jsx';
import SparkStar from './SparkStar.jsx';
import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
} from './BrandIcons.jsx';

const socials = [
  { label: 'GitHub', href: profile.socials.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: profile.socials.linkedin, Icon: LinkedinIcon },
  { label: 'Facebook', href: profile.socials.facebook, Icon: FacebookIcon },
  { label: 'WhatsApp', href: profile.whatsapp, Icon: WhatsappIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const [emailUser, emailDomain] = profile.email.split('@');

  return (
    <footer className="site-footer">
      <SparkStar className="footer-decor" size={460} aria-hidden="true" />

      <div className="wrap footer-inner">
        <div className="footer-cta">
          <div className="footer-cta-copy">
            <Reveal>
              <p className="eyebrow eyebrow--light">
                <SparkStar size={13} className="eyebrow-icon" />
                Have a project in mind?
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2>
                Let&apos;s build something <span className="footer-em">people love.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="footer-cta-side">
            <p>
              From a first idea to a live product — I&apos;d love to hear what you&apos;re
              working on.
            </p>
            <div className="footer-cta-actions">
              <Link to="/contact" className="btn btn-sun">
                Start a conversation
                <ArrowUpRight size={18} aria-hidden="true" className="btn-arrow" />
              </Link>
              <a href={profile.resume} download className="btn btn-outline-light">
                Download resume
                <Download size={17} aria-hidden="true" />
              </a>
            </div>
            <a className="footer-mail" href={`mailto:${profile.email}`}>
              {emailUser}@<wbr />
              {emailDomain}
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>
              Junior MERN stack developer, focused on the frontend. Building seamless and
              engaging digital experiences.
            </p>
            <div className="footer-socials">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  title={label}
                >
                  <Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-col" aria-label="Footer">
            <h3>Explore</h3>
            {navItems.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="footer-col">
            <h3>Projects</h3>
            {projects.map((project) => (
              <Link key={project.slug} to={`/work/${project.slug}`}>
                {project.title}
              </Link>
            ))}
          </div>

          <div className="footer-col footer-col--contact">
            <h3>Get in touch</h3>
            <a href={`mailto:${profile.email}`}>
              <Mail size={15} aria-hidden="true" />
              <span>
                {emailUser}@<wbr />
                {emailDomain}
              </span>
            </a>
            <a href={profile.phoneHref}>
              <Phone size={15} aria-hidden="true" />
              {profile.phone}
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsappIcon size={16} aria-hidden="true" />
              WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Mohammad Sanvi. All rights reserved.</p>
          <p>Designed &amp; built with React, React Router &amp; Motion.</p>
        </div>
      </div>
    </footer>
  );
}
