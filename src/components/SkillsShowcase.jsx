import { skillGroups } from '../data/portfolio.js';
import ConceptIcon from './ConceptIcon.jsx';
import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';
import SkillIcon from './SkillIcon.jsx';

const DEFAULT_TITLE = (
  <>
    The stack behind <span className="text-accent">the work.</span>
  </>
);

const DEFAULT_LEAD =
  'The tools I use to turn ideas into responsive, reliable web experiences — from the first component to the final deploy.';

export default function SkillsShowcase({
  band = false,
  eyebrow = '02 — My toolbox',
  title = DEFAULT_TITLE,
  lead = DEFAULT_LEAD,
  headingId = 'skills-heading',
}) {
  return (
    <section
      className={`section skills-section${band ? ' section--band' : ''}`}
      aria-labelledby={headingId}
    >
      <div className="wrap">
        <SectionHeader headingId={headingId} eyebrow={eyebrow} title={title} lead={lead} />

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <Reveal
              as="article"
              key={group.id}
              delay={index * 0.08}
              className={`skill-card skill-card--${group.accent}`}
              aria-labelledby={`skill-${group.id}-title`}
            >
              <div className="skill-card-top">
                <span className="skill-card-icon">
                  <ConceptIcon name={group.icon} size={22} />
                </span>
                <span className="skill-card-count">{group.countLabel}</span>
              </div>

              <div className="skill-card-heading">
                <h3 id={`skill-${group.id}-title`}>{group.title}</h3>
                <span className="skill-card-number">
                  {String(group.skills.length).padStart(2, '0')} <small>skills</small>
                </span>
              </div>
              <p className="skill-card-blurb">{group.blurb}</p>

              <ul className={`skill-list skill-list--${group.layout}`}>
                {group.skills.map((skill) => (
                  <li
                    className="skill-tile"
                    key={skill.name}
                    style={{ '--icon-color': skill.color }}
                  >
                    <span className="skill-tile-icon">
                      <SkillIcon icon={skill.icon} size={18} />
                    </span>
                    <span className="skill-tile-label">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
