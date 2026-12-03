import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { isSoundEnabled, setSoundEnabled, playClickSound } from '../../utils/sound';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate('/');
  };

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) {
      playClickSound();
    }
  };

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.container}>
          {/* Brand Logo with Left-to-Right Hover Animation */}
          <div className={styles.left}>
            <Link to={isAuthenticated ? "/dashboard" : "/"} className={styles.logo} onClick={() => setMobileOpen(false)}>
              <span className={styles.logoMark} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v4l2.5 2.5" />
                </svg>
              </span>
              <span className={styles.logoText}>Quizzy</span>
            </Link>
          </div>

          {/* Desktop Center Navigation Links */}
          <div className={styles.center}>
            <NavLink
              to="/dashboard"
              className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
              end
            >
              Beranda
            </NavLink>
            <NavLink
              to="/games"
              className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
            >
              Mini Games
            </NavLink>
            <NavLink
              to="/chat"
              className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
            >
              Blind Chat
            </NavLink>
            <NavLink
              to="/friends"
              className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
            >
              Teman
            </NavLink>
            <NavLink
              to="/profile"
              className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
            >
              Kartu Profil
            </NavLink>
          </div>

          {/* Right Area */}
          <div className={styles.right}>
            <div className={styles.utilityControls}>
              <button
                type="button"
                className={styles.iconBtn}
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
                title={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
              >
                {theme === 'dark' ? (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                ) : (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                className={`${styles.iconBtn} ${!soundOn ? styles.iconBtnMuted : ''}`}
                onClick={handleToggleSound}
                data-silent="true"
                aria-label={soundOn ? 'Matikan suara klik' : 'Nyalakan suara klik'}
                title={soundOn ? 'Suara klik aktif' : 'Suara klik nonaktif'}
              >
                {soundOn ? (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </svg>
                ) : (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                )}
              </button>
            </div>

            {isAuthenticated && user ? (
              <div className={`${styles.userMenu} ${styles.desktopOnly}`}>
                <Link to="/profile" className={styles.userProfileLink}>
                  <img
                    src={user.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
                    alt={user.display_name}
                    className={styles.userAvatar}
                  />
                  <span className={styles.username}>@{user.username}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`btn btn-secondary ${styles.navActionBtn}`}
                >
                  Keluar
                </button>
              </div>
            ) : (
              <div className={`${styles.authActions} ${styles.desktopOnly}`}>
                <Link
                  to="/login"
                  className={`btn btn-secondary ${styles.navActionBtn}`}
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  className={`btn btn-primary ${styles.navActionBtn}`}
                >
                  Daftar
                </Link>
              </div>
            )}

            <button
              type="button"
              className={`${styles.mobileMenuBtn} ${mobileOpen ? styles.menuOpen : ''}`}
              onClick={() => setMobileOpen(prev => !prev)}
              aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            >
              <div className={styles.hamburgerIcon}>
                <span className={styles.hamburgerLine}></span>
                <span className={styles.hamburgerLine}></span>
                <span className={styles.hamburgerLine}></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Backdrop */}
      <div
        className={`${styles.mobileBackdrop} ${mobileOpen ? styles.open : ''}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Drawer */}
      <div className={`${styles.mobileDrawer} ${mobileOpen ? styles.open : ''}`}>
        <div className={styles.mobileNavLinks}>
          <NavLink
            to="/dashboard"
            className={({ isActive }) => isActive ? `${styles.mobileNavLink} ${styles.active}` : styles.mobileNavLink}
            end
          >
            Beranda
          </NavLink>
          <NavLink
            to="/games"
            className={({ isActive }) => isActive ? `${styles.mobileNavLink} ${styles.active}` : styles.mobileNavLink}
            onClick={() => setMobileOpen(false)}
          >
            Mini Games
          </NavLink>
          <NavLink
            to="/chat"
            className={({ isActive }) => isActive ? `${styles.mobileNavLink} ${styles.active}` : styles.mobileNavLink}
          >
            Blind Chat
          </NavLink>
          <NavLink
            to="/friends"
            className={({ isActive }) => isActive ? `${styles.mobileNavLink} ${styles.active}` : styles.mobileNavLink}
          >
            Teman dan Komunitas
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) => isActive ? `${styles.mobileNavLink} ${styles.active}` : styles.mobileNavLink}
          >
            Kartu Profil
          </NavLink>
        </div>

        <div className={styles.mobileUserSection}>
          {isAuthenticated && user ? (
            <>
              <div className={styles.mobileUserInfo}>
                <img
                  src={user.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
                  alt={user.display_name}
                  className={styles.mobileAvatar}
                />
                <div>
                  <div className={styles.mobileDisplayName}>{user.display_name}</div>
                  <div className={styles.mobileUsername}>@{user.username}</div>
                </div>
              </div>
              <div className={styles.mobileAuthRow}>
                <Link to="/profile" className="btn btn-secondary" style={{ flex: 1 }}>
                  Lihat profil
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`btn btn-secondary ${styles.logoutDangerBtn}`}
                >
                  Keluar
                </button>
              </div>
            </>
          ) : (
            <div className={styles.mobileAuthRow}>
              <Link to="/login" className="btn btn-secondary" style={{ flex: 1 }}>
                Masuk
              </Link>
              <Link to="/register" className="btn btn-primary" style={{ flex: 1 }}>
                Daftar
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
