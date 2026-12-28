import Reveal from './Reveal.jsx';
import SparkStar from './SparkStar.jsx';

export default function SectionHeader({
  eyebrow,
  title,
  lead,
  action,
  align = 'left',
  headingId,
  className = '',
}) {
  return (
    <div
      className={`section-head${align === 'center' ? ' section-head--center' : ''} ${className}`.trim()}
    >
      <div className="section-head-copy">
        {eyebrow ? (
          <Reveal>
            <p className="eyebrow">
              <SparkStar size={13} className="eyebrow-icon" />
              {eyebrow}
            </p>
          </Reveal>
        ) : null}
        <Reveal delay={0.06}>
          <h2 id={headingId}>{title}</h2>
        </Reveal>
        {lead ? (
          <Reveal delay={0.12}>
            <p className="section-lead">{lead}</p>
          </Reveal>
        ) : null}
      </div>
      {action ? (
        <Reveal delay={0.16} className="section-head-action">
          {action}
        </Reveal>
      ) : null}
    </div>
  );
}
