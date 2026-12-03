import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import styles from './LandingPage.module.css';

export default function LandingPage() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className={styles.container} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>Memuat Quizzy…</div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`${styles.heroContent} fade-up`}>
          <div className={styles.eyebrow}>Kuis Psikologi dan Refleksi Diri</div>
          <h1 className={styles.title}>
            Kenali pola pikirmu lewat <span className={styles.italicAccent}>tes kepribadian</span> yang ringkas.
          </h1>
          <p className={styles.subtitle}>
            Kerjakan tes MBTI, Attachment Style, Big Five, dan RIASEC dalam beberapa menit. Simpan hasilnya di kartu profil, bandingkan kecocokan dengan teman, atau mulai obrolan di Blind Chat.
          </p>
          <div className={styles.ctaGroup}>
            <Link to="/register" className={`btn btn-primary ${styles.ctaBtn}`}>
              Buat akun
            </Link>
            <Link to="/login" className={`btn btn-secondary ${styles.ctaBtn}`}>
              Masuk
            </Link>
            <Link to="/dashboard" className={`btn btn-secondary ${styles.ctaBtn}`}>
              Coba tanpa akun
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <h2 className={`${styles.sectionTitle} fade-up`}>Yang bisa kamu lakukan di Quizzy</h2>
        <div className={styles.grid}>
          <div className={`${styles.featureCard} fade-up`} style={{ animationDelay: '0.08s' }}>
            <div className={styles.featureNum}>01</div>
            <h3 className={styles.featureTitle}>11 kuis kepribadian</h3>
            <p className={styles.featureDesc}>
              Mencakup MBTI, Attachment Style, Big Five, hingga kesiapan menikah. Tiap hasil dilengkapi rincian skor per dimensi dan catatan praktis.
            </p>
          </div>

          <div className={`${styles.featureCard} fade-up`} style={{ animationDelay: '0.16s' }}>
            <div className={styles.featureNum}>02</div>
            <h3 className={styles.featureTitle}>Bandingkan hasil dengan teman</h3>
            <p className={styles.featureDesc}>
              Lihat kartu profil temanmu dan cek seberapa selaras cara kalian mengambil keputusan, berkomunikasi, serta mengelola energi harian.
            </p>
          </div>

          <div className={`${styles.featureCard} fade-up`} style={{ animationDelay: '0.24s' }}>
            <div className={styles.featureNum}>03</div>
            <h3 className={styles.featureTitle}>Mini games dan Blind Chat</h3>
            <p className={styles.featureDesc}>
              Mainkan Dilema Harian, Swipe Kartu Karakter, atau ngobrol anonim berdasarkan tipe MBTI sebelum saling membuka kartu profil.
            </p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} Quizzy. Ruang refleksi diri dan tes kepribadian berbahasa Indonesia.</p>
      </footer>
    </div>
  );
}
