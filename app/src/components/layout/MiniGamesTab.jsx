import { Link, useLocation } from 'react-router-dom';
import styles from './MiniGamesTab.module.css';

export default function MiniGamesTab() {
  const location = useLocation();

  // Hide when already on the Mini Games hub page
  if (location.pathname === '/games') {
    return null;
  }

  return (
    <Link
      to="/games"
      className={styles.floatingTab}
      aria-label="Buka Mini Games Quizzy"
      title="Mini Games Quizzy"
    >
      <span className={styles.accentBar} aria-hidden="true" />
      <span className={styles.icon} aria-hidden="true">🎮</span>
      <span className={styles.labelWrap}>
        <span className={styles.label}>Mini Games</span>
        <span className={styles.arrow} aria-hidden="true">→</span>
      </span>
    </Link>
  );
}
