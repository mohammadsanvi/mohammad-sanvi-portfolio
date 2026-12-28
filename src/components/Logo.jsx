import { Link } from 'react-router-dom';
import SparkStar from './SparkStar.jsx';

export default function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" aria-label="Mohammad Sanvi — home" onClick={onClick}>
      <span className="logo-mark" aria-hidden="true">
        <SparkStar size={17} />
      </span>
      <span className="logo-word" aria-hidden="true">
        sanvi<span className="logo-dot">.</span>
      </span>
    </Link>
  );
}
