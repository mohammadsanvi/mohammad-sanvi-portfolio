import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import BrowserFrame from './BrowserFrame.jsx';
import Reveal from './Reveal.jsx';
import SkillIcon from './SkillIcon.jsx';
import { skillIconKeys } from '../data/skillIcons.js';
import { GithubIcon } from './BrandIcons.jsx';

export default function ProjectCard({ project, featured = false, delay = 0 }) {
  const titleId = `project-${project.slug}-title`;

  return (
    <Reveal
      as="article"
      delay={delay}
      className={`project-card project-card--${project.accent}${featured ? ' project-card--featured' : ''}`}
      aria-labelledby={titleId}
    >
      <Link
        to={`/work/${project.slug}`}
        className="project-media"
        tabIndex={-1}
        aria-hidden="true"
      >
        <span className="project-media-dots" />
        <span className="project-media-glow" />
        <div className="project-media-stage">
          <BrowserFrame src={project.image} alt="" url={project.browserUrl} />
        </div>
      </Link>

      <div className="project-body">
        <div className="project-meta">
          <span className="project-index">{project.index}</span>
          <span className="project-category">{project.category}</span>
        </div>

        <h3 className="project-title" id={titleId}>
          <Link to={`/work/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="project-summary">{project.summary}</p>

        <ul className="chip-list" aria-label={`${project.title} tech stack`}>
          {project.stack.map((name) => (
            <li className="chip" key={name}>
              <SkillIcon icon={skillIconKeys[name]} size={14} />
              {name}
            </li>
          ))}
        </ul>

        <div className="project-actions">
          <Link to={`/work/${project.slug}`} className="text-link project-link">
            Read case study
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <div className="project-external">
            <a
              className="icon-btn"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live site (opens in a new tab)`}
              title="Visit live site"
            >
              <ExternalLink size={17} aria-hidden="true" />
            </a>
            <a
              className="icon-btn"
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
              title="View code"
            >
              <GithubIcon size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
