import { marqueeItems } from '../data/portfolio.js';
import SparkStar from './SparkStar.jsx';

export default function Marquee() {
  return (
    <section className="marquee" aria-label="Technologies I work with">
      <div className="marquee-track">
        {marqueeItems.map((item) => (
          <span className="marquee-item" key={item}>
            {item}
            <SparkStar size={15} className="marquee-star" />
          </span>
        ))}
        {marqueeItems.map((item) => (
          <span className="marquee-item" key={`duplicate-${item}`} aria-hidden="true">
            {item}
            <SparkStar size={15} className="marquee-star" />
          </span>
        ))}
      </div>
    </section>
  );
}
