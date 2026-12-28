import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download, Hand } from 'lucide-react';
import AboutPillars from '../components/AboutPillars.jsx';
import HeroVisual from '../components/HeroVisual.jsx';
import Marquee from '../components/Marquee.jsx';
import Page from '../components/Page.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import SkillsShowcase from '../components/SkillsShowcase.jsx';
import { profile, projects } from '../data/portfolio.js';
import usePageMeta from '../hooks/usePageMeta.js';

export default function Home() {
  usePageMeta(
    'Mohammad Sanvi | MERN Stack Developer',
    'Portfolio of Mohammad Sanvi — a junior MERN stack developer focused on the frontend, building seamless and engaging digital experiences.',
  );

  return (
    <Page>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-bg-grid" />
        </div>

        <div className="wrap hero-grid">
          <div className="hero-copy">
            <Reveal>
              <p className="hero-eyebrow">
                <span className="hero-eyebrow-icon" aria-hidden="true">
                  <Hand size={15} />
                </span>
                Hi, I&apos;m Mohammad Sanvi
              </p>
            </Reveal>

            <Reveal delay={0.07}>
              <h1 id="hero-heading" className="hero-title">
                <span className="hero-line">Junior MERN</span>
                <span className="hero-line">stack developer,</span>
                <span className="hero-line">focused on the</span>
                <span className="hero-line">
                  <span className="hero-em">
                    frontend.
                    <svg
                      className="hero-underline"
                      viewBox="0 0 220 18"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 12.5C46 5.5 132 3.5 216 8.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="hero-lead">
                I build <strong>seamless and engaging digital experiences</strong> — pairing
                clean, thoughtful interfaces with dependable full-stack foundations.
              </p>
            </Reveal>

            <Reveal delay={0.21}>
              <div className="hero-actions">
                <Link to="/work" className="btn btn-primary btn-lg">
                  Explore my work
                  <ArrowRight size={18} aria-hidden="true" className="btn-arrow" />
                </Link>
                <a href={profile.resume} download className="btn btn-outline btn-lg">
                  Download resume
                  <Download size={17} aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <dl className="hero-stats">
                <div className="hero-stat">
                  <dt>Projects shipped</dt>
                  <dd>03</dd>
                </div>
                <div className="hero-stat">
                  <dt>Tools in the stack</dt>
                  <dd>11</dd>
                </div>
                <div className="hero-stat">
                  <dt>Core stack</dt>
                  <dd>MERN</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.16} y={28} className="hero-visual-wrap">
            <HeroVisual />
          </Reveal>
        </div>
      </section>

      <Marquee />

      <section className="section work-preview" aria-labelledby="work-heading">
        <div className="wrap">
          <SectionHeader
            headingId="work-heading"
            eyebrow="01 — Selected work"
            title={
              <>
                Work I&apos;m <span className="text-accent">proud of.</span>
              </>
            }
            lead="Three full-stack projects, built from the ground up — from discovering local events and finding a roommate to booking the next getaway."
            action={
              <Link to="/work" className="btn btn-outline btn-sm">
                View all projects
                <ArrowRight size={16} aria-hidden="true" className="btn-arrow" />
              </Link>
            }
          />

          <div className="work-preview-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                featured={index === 0}
                delay={index * 0.06}
              />
            ))}
          </div>
        </div>
      </section>

      <SkillsShowcase />

      <section className="section about-preview" aria-labelledby="about-heading">
        <div className="wrap about-preview-grid">
          <div className="about-preview-copy">
            <SectionHeader
              headingId="about-heading"
              eyebrow="03 — About me"
              title={
                <>
                  More than just <span className="text-accent">a stack.</span>
                </>
              }
              lead="Curiosity and passion got me into programming. Today I work across the full stack, with a focus on frontend experiences."
            />
            <Reveal delay={0.14}>
              <p className="about-preview-note">
                I care about building things that are scalable, maintainable and genuinely
                nice to use — and I&apos;m always looking for the next thing to learn.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="about-preview-cta">
              <Link to="/about" className="btn btn-primary">
                More about me
                <ArrowUpRight size={18} aria-hidden="true" className="btn-arrow" />
              </Link>
            </Reveal>
          </div>

          <AboutPillars compact />
        </div>
      </section>
    </Page>
  );
}
