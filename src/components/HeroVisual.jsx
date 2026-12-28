import { Code2 } from 'lucide-react';
import { profile } from '../data/portfolio.js';
import SparkStar from './SparkStar.jsx';

export default function HeroVisual() {
  return (
    <div className="hero-stage">
      <div className="hero-sun" aria-hidden="true" />
      <div className="hero-panel" aria-hidden="true" />

      <figure className="hero-photo">
        <img
          src={profile.photo}
          alt="Mohammad Sanvi wearing a light blue suit"
          width="590"
          height="635"
          fetchPriority="high"
        />
      </figure>

      <div className="hero-float">
        <span className="hero-float-icon" aria-hidden="true">
          <Code2 size={18} />
        </span>
        <span className="hero-float-text">
          <strong>Frontend-focused</strong>
          <small>React · Tailwind CSS</small>
        </span>
      </div>

      <div className="hero-badge" aria-hidden="true">
        <svg className="hero-badge-ring" viewBox="0 0 140 140">
          <defs>
            <path
              id="hero-badge-path"
              d="M 70,70 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
            />
          </defs>
          <text>
            <textPath href="#hero-badge-path" startOffset="0">
              FRONTEND FOCUSED • MERN STACK • REACT • NODE.JS •
            </textPath>
          </text>
        </svg>
        <span className="hero-badge-core">
          <SparkStar size={22} />
        </span>
      </div>

      <SparkStar className="hero-spark hero-spark--one" size={36} aria-hidden="true" />
      <SparkStar className="hero-spark hero-spark--two" size={20} aria-hidden="true" />
      <span className="hero-dots" aria-hidden="true" />
    </div>
  );
}
