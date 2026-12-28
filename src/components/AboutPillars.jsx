import { aboutPillars } from '../data/portfolio.js';
import ConceptIcon from './ConceptIcon.jsx';
import Reveal from './Reveal.jsx';

export default function AboutPillars({ compact = false }) {
  return (
    <div className={`pillar-grid${compact ? ' pillar-grid--compact' : ''}`}>
      {aboutPillars.map((pillar, index) => (
        <Reveal
          as="article"
          key={pillar.id}
          delay={index * 0.07}
          className={`pillar-card pillar-card--${pillar.accent}`}
        >
          <div className="pillar-top">
            <span className="pillar-icon">
              <ConceptIcon name={pillar.icon} size={compact ? 18 : 21} />
            </span>
            <span className="pillar-index" aria-hidden="true">
              {pillar.index}
            </span>
          </div>
          <h3>{pillar.title}</h3>
          <p>{pillar.text}</p>
        </Reveal>
      ))}
    </div>
  );
}
