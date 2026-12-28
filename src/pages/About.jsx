import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, Palette } from 'lucide-react';
import AboutPillars from '../components/AboutPillars.jsx';
import Page from '../components/Page.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import SkillsShowcase from '../components/SkillsShowcase.jsx';
import SparkStar from '../components/SparkStar.jsx';
import { profile } from '../data/portfolio.js';
import usePageMeta from '../hooks/usePageMeta.js';

export default function About() {
  usePageMeta(
    'About | Mohammad Sanvi',
    'Get to know Mohammad Sanvi — a junior MERN stack developer focused on frontend, who loves sports, painting and building things for the web.',
  );

  return (
    <Page>
      <section className="page-hero about-hero" aria-labelledby="about-title">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="wrap about-hero-grid">
          <div className="about-hero-copy">
            <Reveal>
              <p className="eyebrow">About me</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 id="about-title" className="page-title">
                Curious mind.
                <br />
                <span className="text-accent">Frontend heart.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.11}>
              <p className="page-lead">
                I&apos;m Mohammad Sanvi — a junior MERN stack developer focused on the
                frontend. I build seamless and engaging digital experiences, with code that
                is scalable, maintainable and good-looking.
              </p>
            </Reveal>

            <Reveal delay={0.17}>
              <dl className="about-facts">
                <div>
                  <dt>Role</dt>
                  <dd>Junior MERN stack developer</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Frontend experiences</dd>
                </div>
                <div>
                  <dt>Away from code</dt>
                  <dd>Sports &amp; painting</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.23}>
              <div className="hero-actions">
                <Link to="/contact" className="btn btn-primary btn-lg">
                  Let&apos;s work together
                  <ArrowUpRight size={18} aria-hidden="true" className="btn-arrow" />
                </Link>
                <a href={profile.resume} download className="btn btn-outline btn-lg">
                  Download resume
                  <Download size={17} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.16} y={28} className="about-portrait-wrap">
            <div className="about-portrait">
              <span className="about-portrait-blob" aria-hidden="true" />
              <span className="about-portrait-dots" aria-hidden="true" />
              <figure className="about-portrait-photo">
                <img
                  src={profile.photo}
                  alt="Portrait of Mohammad Sanvi in a light blue suit"
                  width="590"
                  height="635"
                  loading="eager"
                />
              </figure>
              <span className="about-portrait-tag about-portrait-tag--top">
                <Palette size={15} aria-hidden="true" />
                Sports &amp; painting
              </span>
              <span className="about-portrait-tag about-portrait-tag--bottom">
                <SparkStar size={14} aria-hidden="true" />
                That&apos;s me
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section about-story" aria-labelledby="story-heading">
        <div className="wrap">
          <SectionHeader
            headingId="story-heading"
            eyebrow="My story"
            title={
              <>
                The person behind <span className="text-accent">the pixels.</span>
              </>
            }
            lead="Four quick things that shape how I learn, build and work with people."
          />
          <AboutPillars />
        </div>
      </section>

      <SkillsShowcase
        band
        eyebrow="What I work with"
        title={
          <>
            My everyday <span className="text-accent">toolbox.</span>
          </>
        }
        lead="From front-end interfaces to back-end logic and data — here is the stack I use to bring ideas to life."
        headingId="about-skills-heading"
      />
    </Page>
  );
}
