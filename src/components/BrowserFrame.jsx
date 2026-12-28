import { Lock } from 'lucide-react';

export default function BrowserFrame({ src, alt, url, loading = 'lazy', className = '' }) {
  return (
    <div className={`browser-frame ${className}`.trim()}>
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dots">
          <span />
          <span />
          <span />
        </span>
        <span className="browser-url">
          <Lock size={10} strokeWidth={2.5} aria-hidden="true" />
          {url}
        </span>
        <span className="browser-bar-spacer" />
      </div>
      <div className="browser-screen">
        <img src={src} alt={alt} loading={loading} decoding="async" draggable="false" />
      </div>
    </div>
  );
}
