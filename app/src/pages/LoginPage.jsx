import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getStorageMode } from '../services/db';
import { ensurePresenterDemoAccount, generateDemoCommunity, countDemoProfiles } from '../utils/demoGenerator';
import styles from './LoginPage.module.css';

const LoginPage = () => {
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [demoLoading, setDemoLoading] = useState(false);
  const { login, loginWithGoogle, loading } = useAuth();
  const storageMode = getStorageMode();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      await login(emailOrUsername, password);
      navigate(from, { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'Login gagal. Periksa username/email dan password.');
    }
  };

  const handleDemoQuickLogin = async () => {
    setErrorMsg('');
    setDemoLoading(true);
    try {
      if (countDemoProfiles() === 0) {
        await generateDemoCommunity();
      }
      const { emailOrUsername: demoUser, password: demoPass } = await ensurePresenterDemoAccount();
      await login(demoUser, demoPass);
      navigate('/friends', { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'Gagal masuk ke akun demo presentasi.');
    } finally {
      setDemoLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      navigate(from, { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'Login dengan Google gagal.');
    }
  };

  return (
    <div className={styles.container}>
      <div className={`card ${styles.loginCard} fade-up`}>
        <div className={styles.header}>
          <h1 className={styles.title}>Masuk ke Quizzy</h1>
          <p className={styles.subtitle}>
            Akses kartu profil, riwayat kuis, dan daftar temanmu.
          </p>
        </div>

        {errorMsg && <div className={styles.errorAlert}>{errorMsg}</div>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email atau Username (@)</label>
            <input
              type="text"
              id="email"
              value={emailOrUsername}
              onChange={(e) => setEmailOrUsername(e.target.value)}
              placeholder="nama@email.com atau username"
              required
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <div className={styles.passwordWrapper}>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password akunmu"
                required
                className={`${styles.input} ${styles.passwordInput}`}
              />
              <button
                type="button"
                className={styles.passwordToggleBtn}
                onClick={() => setShowPassword(prev => !prev)}
                aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                title={showPassword ? 'Sembunyikan password' : 'Lihat password'}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={loading}>
            {loading ? 'Memproses…' : 'Masuk'}
          </button>
        </form>

        <div className={styles.divider}>
          <span>atau</span>
        </div>

        <button type="button" onClick={handleGoogleLogin} className={`btn btn-secondary ${styles.googleBtn}`}>
          <span className={styles.googleIcon}>G</span>
          Masuk dengan Google
        </button>

        {!storageMode.isCloud && (
          <div className={styles.demoSection}>
            <div className={styles.demoHeader}>
              <div>
                <div className={styles.demoTitle}>Coba langsung dengan akun contoh</div>
                <div className={styles.demoSubtitle}>
                  Masuk sebagai @dandi_demo dengan daftar teman dan hasil kuis yang sudah terisi.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleDemoQuickLogin}
              className="btn btn-secondary"
              style={{ width: '100%' }}
              disabled={loading || demoLoading}
            >
              {demoLoading ? 'Menyiapkan akun…' : 'Masuk sebagai @dandi_demo'}
            </button>
          </div>
        )}

        <p className={styles.registerPrompt}>
          Belum punya akun?{' '}
          <Link to="/register" className={styles.registerLink}>
            Daftar akun baru
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
