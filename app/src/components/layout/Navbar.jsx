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

  // Close mobile drawer on route change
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
              <span className={styles.logoIcon} aria-hidden="true">🧠</span>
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
              Mini Games 🎮
            </NavLink>
            <NavLink
              to="/chat"
              className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
            >
              Blind Chat 💬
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

          {/* Right Area (Theme & Sound Toggles, Desktop Auth, Mobile Menu) */}
          <div className={styles.right}>
            <div className={styles.utilityControls}>
              <button
                type="button"
                className={styles.iconBtn}
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Beralih ke Light Mode' : 'Beralih ke Dark Mode'}
                title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              >
                <span className={styles.iconSymbol} aria-hidden="true">
                  {theme === 'dark' ? '☀️' : '🌙'}
                </span>
              </button>

              <button
                type="button"
                className={`${styles.iconBtn} ${!soundOn ? styles.iconBtnMuted : ''}`}
                onClick={handleToggleSound}
                data-silent="true"
                aria-label={soundOn ? 'Matikan suara klik' : 'Nyalakan suara klik'}
                title={soundOn ? 'Suara Klik: Aktif' : 'Suara Klik: Mati'}
              >
                <span className={styles.iconSymbol} aria-hidden="true">
                  {soundOn ? '🔊' : '🔇'}
                </span>
              </button>
            </div>

            {isAuthenticated && user ? (
              <div className={`${styles.userMenu} ${styles.desktopOnly}`}>
                <Link to="/profile" className={styles.userProfileLink}>
                  <img
                    src={user.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.username}`}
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
                  Daftar ✨
                </Link>
              </div>
            )}

            {/* Mobile Toggle Button with Animated Lines */}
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

      {/* Mobile Backdrop Overlay */}
      <div
        className={`${styles.mobileBackdrop} ${mobileOpen ? styles.open : ''}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Slide-down Drawer */}
      <div className={`${styles.mobileDrawer} ${mobileOpen ? styles.open : ''}`}>
        <div className={styles.mobileNavLinks}>
          <NavLink
            to="/dashboard"
            className={({ isActive }) => isActive ? `${styles.mobileNavLink} ${styles.active}` : styles.mobileNavLink}
            end
          >
            <span>🧩</span> Beranda
          </NavLink>
          <NavLink
            to="/games"
            className={({ isActive }) => isActive ? `${styles.mobileNavLink} ${styles.active}` : styles.mobileNavLink}
            onClick={() => setMobileOpen(false)}
          >
            <span>🎮</span> Mini Games
          </NavLink>
          <NavLink
            to="/chat"
            className={({ isActive }) => isActive ? `${styles.mobileNavLink} ${styles.active}` : styles.mobileNavLink}
          >
            <span>💬</span> Blind Chat
          </NavLink>
          <NavLink
            to="/friends"
            className={({ isActive }) => isActive ? `${styles.mobileNavLink} ${styles.active}` : styles.mobileNavLink}
          >
            <span>🤝</span> Teman & Komunitas
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) => isActive ? `${styles.mobileNavLink} ${styles.active}` : styles.mobileNavLink}
          >
            <span>📇</span> Kartu Identitas Psikologis
          </NavLink>
        </div>

        {/* Mobile User Profile or Auth Buttons */}
        <div className={styles.mobileUserSection}>
          {isAuthenticated && user ? (
            <>
              <div className={styles.mobileUserInfo}>
                <img
                  src={user.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.username}`}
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
                  Lihat Profil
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
                Daftar ✨
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
