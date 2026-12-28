import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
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
import NotFound from './NotFound.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) {
    return <NotFound />;
  }

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return <ProjectView project={project} nextProject={nextProject} />;
}

function ProjectView({ project, nextProject }) {
  usePageMeta(
    `${project.title} — Case Study | Mohammad Sanvi`,
    `${project.title}: ${project.summary} Built with ${project.stack.join(', ')}.`,
  );

  const total = String(projects.length).padStart(2, '0');

  return (
    <Page>
      <article className="case-study">
        <header className={`case-hero case-hero--${project.accent}`}>
          <div className="page-hero-glow" aria-hidden="true" />
          <div className="wrap">
            <Reveal>
              <Link to="/work" className="back-link">
                <ArrowLeft size={16} aria-hidden="true" />
                All projects
              </Link>
            </Reveal>

            <div className="case-hero-grid">
              <div className="case-hero-copy">
                <Reveal>
                  <p className="eyebrow">
                    Case study · {project.index} / {total}
                  </p>
                </Reveal>
                <Reveal delay={0.05}>
                  <h1 id="case-title" className="page-title">
                    {project.title}
                  </h1>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="page-lead">{project.summary}</p>
                </Reveal>
                <Reveal delay={0.15}>
                  <ul className="chip-list" aria-label={`${project.title} tech stack`}>
                    {project.stack.map((name) => (
                      <li className="chip" key={name}>
                        <SkillIcon icon={skillIconKeys[name]} size={14} />
                        {name}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={0.2}>
                  <div className="case-actions">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-lg"
                    >
                      Visit live site
                      <ExternalLink size={17} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-lg"
                    >
                      View code
                      <GithubIcon size={17} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.18} className="case-facts-card">
                <p className="case-facts-title">At a glance</p>
                <dl className="case-facts">
                  <div>
                    <dt>Category</dt>
                    <dd>{project.category}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>
                      <span className="live-dot" aria-hidden="true" />
                      Live &amp; shipped
                    </dd>
                  </div>
                  <div>
                    <dt>Stack</dt>
                    <dd>{project.stack.length} tools</dd>
                  </div>
                  <div>
                    <dt>Project</dt>
                    <dd>
                      {project.index} / {total}
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>
          </div>
        </header>

        <section className="case-showcase" aria-label={`${project.title} screenshot`}>
          <div className="wrap">
            <Reveal
              className={`case-showcase-stage case-showcase-stage--${project.accent}`}
              y={30}
            >
              <span className="case-showcase-dots" aria-hidden="true" />
              <span className="case-showcase-blob" aria-hidden="true" />
              <BrowserFrame
                src={project.image}
                alt={project.imageAlt}
                url={project.browserUrl}
                loading="eager"
              />
            </Reveal>
          </div>
        </section>

        <section className="section case-content" aria-labelledby="case-about-title">
          <div className="wrap">
            <div className="case-content-grid">
              <div className="case-main">
                <Reveal>
                  <p className="eyebrow">Overview</p>
                  <h2 id="case-about-title">
                    About <span className="text-accent">{project.title}</span>
                  </h2>
                  <p className="case-overview">{project.summary}</p>
                </Reveal>

                <Reveal delay={0.06}>
                  <h3 className="case-subtitle">The stack</h3>
                  <ul className="case-stack" aria-label={`${project.title} tech stack`}>
                    {project.stack.map((name) => (
                      <li className="case-stack-item" key={name}>
                        <span className="case-stack-icon">
                          <SkillIcon icon={skillIconKeys[name]} size={19} />
                        </span>
                        {name}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>

              <div className="case-aside">
                <Reveal className="case-note case-note--challenge">
                  <span className="case-note-icon" aria-hidden="true">
                    <CircleAlert size={20} />
                  </span>
                  <h3>Challenges</h3>
                  <p>{project.challenges}</p>
                </Reveal>
                <Reveal delay={0.08} className="case-note case-note--next">
                  <span className="case-note-icon" aria-hidden="true">
                    <Rocket size={20} />
                  </span>
                  <h3>Next steps</h3>
                  <p>{project.nextSteps}</p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="section case-next" aria-labelledby="next-project-title">
          <div className="wrap">
            <Reveal>
              <Link
                to={`/work/${nextProject.slug}`}
                className={`next-project next-project--${nextProject.accent}`}
              >
                <div className="next-project-copy">
                  <p className="eyebrow">Up next · {nextProject.index}</p>
                  <h2 id="next-project-title">{nextProject.title}</h2>
                  <p>{nextProject.summary}</p>
                  <span className="next-project-cta">
                    View case study
                    <ArrowRight size={17} aria-hidden="true" />
                  </span>
                </div>
                <div className="next-project-media" aria-hidden="true">
                  <img src={nextProject.image} alt="" loading="lazy" />
                </div>
                <span className="next-project-arrow" aria-hidden="true">
                  <ArrowUpRight size={24} />
                </span>
              </Link>
            </Reveal>

            <div className="case-back-row">
              <Link to="/work" className="text-link">
                <ArrowLeft size={16} aria-hidden="true" />
                Back to all projects
              </Link>
            </div>
          </div>
        </section>
      </article>
    </Page>
  );
}
