import { Link } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  CircleAlert,
  ExternalLink,
  Rocket,
} from 'lucide-react';
import BrowserFrame from '../components/BrowserFrame.jsx';
import Page from '../components/Page.jsx';
import Reveal from '../components/Reveal.jsx';
import SkillIcon from '../components/SkillIcon.jsx';
import { skillIconKeys } from '../data/skillIcons.js';
import { GithubIcon } from '../components/BrandIcons.jsx';
import { projects } from '../data/portfolio.js';
import usePageMeta from '../hooks/usePageMeta.js';

export default function Work() {
  const reduceMotion = useReducedMotion();

  usePageMeta(
    'Work | Mohammad Sanvi',
    'Selected work by Mohammad Sanvi — EventVista, RoomsyNest and WanderNest: full-stack MERN projects built end to end.',
  );

  const scrollToProject = (slug) => {
    const target = document.getElementById(`project-${slug}`);
    target?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <Page>
      <section className="page-hero work-hero" aria-labelledby="work-title">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Selected work · 03 projects</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 id="work-title" className="page-title">
              Built end to end.
              <br />
              <span className="text-accent">Polished front to back.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="page-lead">
              A closer look at three MERN projects I&apos;ve built and shipped — from
              discovering local events and finding the right roommate to booking the next
              getaway.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="work-quick-links" aria-label="Jump to a project">
              {projects.map((project) => (
                <button
                  key={project.slug}
                  type="button"
                  className={`work-quick-link work-quick-link--${project.accent}`}
                  onClick={() => scrollToProject(project.slug)}
                >
                  <span className="work-quick-index" aria-hidden="true">
                    {project.index}
                  </span>
                  {project.title}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="work-list-section" aria-label="Project list">
        <div className="wrap work-list">
          {projects.map((project) => {
            const titleId = `showcase-${project.slug}-title`;

            return (
              <article
                key={project.slug}
                id={`project-${project.slug}`}
                className={`work-showcase work-showcase--${project.accent}`}
                aria-labelledby={titleId}
              >
                <Reveal className="work-showcase-media" y={28}>
                  <div className="work-showcase-stage">
                    <span className="work-showcase-dots" aria-hidden="true" />
                    <BrowserFrame
                      src={project.image}
                      alt={project.imageAlt}
                      url={project.browserUrl}
                    />
                  </div>
                </Reveal>

                <div className="work-showcase-body">
                  <Reveal>
                    <div className="work-showcase-meta">
                      <span className="work-showcase-number" aria-hidden="true">
                        {project.index}
                      </span>
                      <span className="tone-tag">{project.category}</span>
                    </div>
                    <h2 id={titleId}>{project.title}</h2>
                    <p className="work-showcase-summary">{project.summary}</p>
                  </Reveal>

                  <Reveal delay={0.06}>
                    <ul
                      className="chip-list"
                      aria-label={`${project.title} tech stack`}
                    >
                      {project.stack.map((name) => (
                        <li className="chip" key={name}>
                          <SkillIcon icon={skillIconKeys[name]} size={14} />
                          {name}
                        </li>
                      ))}
                    </ul>
                  </Reveal>

                  <Reveal delay={0.1}>
                    <dl className="work-notes">
                      <div className="work-note">
                        <dt>
                          <span className="work-note-icon" aria-hidden="true">
                            <CircleAlert size={16} />
                          </span>
                          Challenges
                        </dt>
                        <dd>{project.challenges}</dd>
                      </div>
                      <div className="work-note">
                        <dt>
                          <span className="work-note-icon" aria-hidden="true">
                            <Rocket size={16} />
                          </span>
                          Next steps
                        </dt>
                        <dd>{project.nextSteps}</dd>
                      </div>
                    </dl>
                  </Reveal>

                  <Reveal delay={0.14}>
                    <div className="work-actions">
                      <Link to={`/work/${project.slug}`} className="btn btn-primary">
                        Read case study
                        <ArrowUpRight size={17} aria-hidden="true" className="btn-arrow" />
                      </Link>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                      >
                        Live site
                        <ExternalLink size={16} aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                      >
                        View code
                        <GithubIcon size={16} aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </Page>
  );
}
