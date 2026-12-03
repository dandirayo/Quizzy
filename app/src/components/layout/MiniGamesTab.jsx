import { Link, useLocation } from 'react-router-dom';
import styles from './MiniGamesTab.module.css';

export default function MiniGamesTab() {
  const location = useLocation();

  if (location.pathname === '/games') {
    return null;
  }

  return (
    <Link
      to="/games"
      className={styles.floatingTab}
      aria-label="Buka Mini Games"
      title="Mini Games"
    >
      <span className={styles.accentBar} aria-hidden="true" />
      <span className={styles.icon} aria-hidden="true">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="6" width="20" height="12" rx="4" />
          <path d="M6 12h4M8 10v4M15 11h.01M18 13h.01" />
        </svg>
      </span>
      <span className={styles.labelWrap}>
        <span className={styles.label}>Mini Games</span>
        <span className={styles.arrow} aria-hidden="true">→</span>
      </span>
    </Link>
  );
}
