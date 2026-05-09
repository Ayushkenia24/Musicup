import { FiMusic } from 'react-icons/fi';
import './BrandLogo.scss';

export default function BrandLogo({ compact = false, label = 'Musicup' }) {
  return (
    <span className={`brand-logo ${compact ? 'brand-logo--compact' : ''}`} aria-label={label}>
      <span className="brand-logo__mark" aria-hidden="true">
        <FiMusic />
      </span>
      {!compact && <span className="brand-logo__text">{label}</span>}
    </span>
  );
}
