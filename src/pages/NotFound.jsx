import { Link } from 'react-router-dom';
import { ArrowRight, Home } from 'lucide-react';
import Page from '../components/Page.jsx';
import Reveal from '../components/Reveal.jsx';
import SparkStar from '../components/SparkStar.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

export default function NotFound() {
  usePageMeta(
    'Page not found | Mohammad Sanvi',
    'The page you were looking for could not be found. Head back to the portfolio home.',
  );

  return (
    <Page>
      <section className="not-found" aria-labelledby="not-found-title">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="wrap not-found-inner">
          <Reveal>
            <div className="not-found-art" aria-hidden="true">
              <span className="not-found-digit">4</span>
              <SparkStar size={104} className="not-found-star" />
              <span className="not-found-digit">4</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow not-found-eyebrow">Off the map</p>
            <h1 id="not-found-title">This page took a creative detour.</h1>
            <p className="page-lead">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
              Let&apos;s get you back to the good stuff.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="hero-actions not-found-actions">
              <Link to="/" className="btn btn-primary btn-lg">
                <Home size={17} aria-hidden="true" />
                Back to home
              </Link>
              <Link to="/work" className="btn btn-outline btn-lg">
                View my work
                <ArrowRight size={17} aria-hidden="true" className="btn-arrow" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Page>
  );
}
