import { useState } from 'react';
import { Link } from 'react-router-dom';
import { QUIZ_META, QUIZ_CATEGORIES } from '../data/quizCatalog';
import styles from './HomePage.module.css';

const MARQUEE_ITEMS = [
  'Tes MBTI paling banyak dikerjakan minggu ini',
  '11 kuis kepribadian dan 4 mini games siap dicoba',
  'Bandingkan kecocokan hasilmu dengan teman di Kartu Profil',
  'Coba Blind Chat untuk ngobrol anonim sesuai tipe MBTI',
  'Semua hasil kuis tersimpan otomatis di browser ini'
];

const HomePage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [tickerPaused, setTickerPaused] = useState(false);

  // Filter quizzes by category
  const filteredQuizzes = activeCategory === 'all'
    ? QUIZ_META
    : QUIZ_META.filter(quiz => {
        const category = QUIZ_CATEGORIES.find(c => c.id === activeCategory);
        return category?.quizIds?.includes(quiz.id);
      });

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroTitleRow}>
          <h1 className={styles.title}>
            Kenali dirimu lewat <span className={styles.gradientText}>kuis psikologi</span>
          </h1>
        </div>

        <p className={styles.subtitle}>
          Pilih kuis kepribadian yang ingin kamu kerjakan, lihat rincian skor tiap dimensi, dan simpan ke kartu profilmu.
        </p>
      </section>

      {/* Running Text / Marquee Ticker with Hover Pause & Accessible Pause Button */}
      <div className={styles.marqueeWrap} role="region" aria-label="Sorotan Quizzy">
        <div className={styles.marqueeViewport}>
          <div className={`${styles.marqueeTrack} ${tickerPaused ? styles.marqueePaused : ''}`}>
            {[0, 1].map((dupIndex) => (
              <div key={dupIndex} className={styles.marqueeGroup} aria-hidden={dupIndex === 1}>
                {MARQUEE_ITEMS.map((item, idx) => (
                  <span key={`${dupIndex}-${idx}`} className={styles.marqueeItem}>
                    <span className={styles.marqueeDot} aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          className={styles.marqueeToggle}
          onClick={() => setTickerPaused(prev => !prev)}
          aria-label={tickerPaused ? 'Putar teks berjalan' : 'Jeda teks berjalan'}
          title={tickerPaused ? 'Putar' : 'Jeda'}
        >
          {tickerPaused ? 'Putar' : 'Jeda'}
        </button>
      </div>

      <section className={styles.exploreSection}>
        <div className={styles.sectionHeader}>
          <h2>Jelajahi Quiz</h2>
          <span className={styles.quizCount}>{filteredQuizzes.length} quiz</span>
        </div>

        <div className={styles.tabs}>
          {QUIZ_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              type="button"
              className={`${styles.tab} ${activeCategory === cat.id ? styles.activeTab : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filteredQuizzes.length > 0 ? (
            filteredQuizzes.map(quiz => {
              const isFeatured = quiz.id === 'mbti';
              return (
                <Link
                  to={`/quiz/${quiz.id}`}
                  key={quiz.id}
                  className={`${styles.quizCard} ${isFeatured ? styles.featuredCard : ''}`}
                >
                  <div
                    className={styles.cardGradient}
                    style={{
                      background: isFeatured
                        ? 'linear-gradient(135deg, rgba(15, 118, 110, 0.16), rgba(2, 132, 199, 0.14))'
                        : `linear-gradient(135deg, ${quiz.colors[0]}22, ${quiz.colors[1]}22)`
                    }}
                  />
                  <div className={styles.cardContent}>
                    <div className={styles.cardTopRow}>
                      <div className={styles.emoji}>{quiz.emoji}</div>
                      {isFeatured && (
                        <span className={styles.popularBadge}>Paling Populer</span>
                      )}
                    </div>

                    <h3 className={styles.quizTitle}>{quiz.title}</h3>
                    <p className={styles.quizDesc}>{quiz.subtitle}</p>

                    <div className={styles.cardFooter}>
                      <span className={styles.questionCount}>
                        {quiz.questionCount} pertanyaan{isFeatured ? ' · ~4 menit' : ''}
                      </span>
                      <span className={isFeatured ? styles.featuredCta : styles.cardCta}>
                        {isFeatured ? 'Mulai Tes →' : 'Mulai →'}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })
          ) : (
            <div className={styles.emptyState}>
              <p>Belum ada kuis di kategori ini.</p>
            </div>
          )}
        </div>
      </section>

      <section id="mini-games" className={`${styles.exploreSection} ${styles.miniGamesSection}`}>
        <div className={styles.sectionHeader}>
          <h2>Mini Games & Aktivitas</h2>
          <span className={styles.quizCount}>4 game</span>
        </div>

        <div className={styles.grid}>
          <Link to="/games/dilemma" className={styles.quizCard}>
            <div className={styles.cardGradient} style={{ background: 'linear-gradient(135deg, #ef444422, #f59e0b22)' }} />
            <div className={styles.cardContent}>
              <div className={styles.emoji}>⚖️</div>
              <h3 className={styles.quizTitle}>Dilema Harian</h3>
              <p className={styles.quizDesc}>Pilih salah satu dari dua situasi sulit dan lihat pilihan orang lain.</p>
              <div className={styles.cardFooter}>
                <span className={styles.questionCount}>14 dilema</span>
                <span className={styles.cardCta}>Mainkan →</span>
              </div>
            </div>
          </Link>

          <Link to="/games/swipe" className={styles.quizCard}>
            <div className={styles.cardGradient} style={{ background: 'linear-gradient(135deg, #ec489922, #8b5cf622)' }} />
            <div className={styles.cardContent}>
              <div className={styles.emoji}>🃏</div>
              <h3 className={styles.quizTitle}>Swipe Kartu Karakter</h3>
              <p className={styles.quizDesc}>Geser kartu suka atau lewati untuk temukan karaktermu hari ini.</p>
              <div className={styles.cardFooter}>
                <span className={styles.questionCount}>20 kartu</span>
                <span className={styles.cardCta}>Mainkan →</span>
              </div>
            </div>
          </Link>

          <Link to="/games/would-you-rather" className={styles.quizCard}>
            <div className={styles.cardGradient} style={{ background: 'linear-gradient(135deg, #06b6d422, #22c55e22)' }} />
            <div className={styles.cardContent}>
              <div className={styles.emoji}>🤔</div>
              <h3 className={styles.quizTitle}>Mending Mana?</h3>
              <p className={styles.quizDesc}>Pilihan absurd yang menguji instingmu dan persentase jawaban komunitas.</p>
              <div className={styles.cardFooter}>
                <span className={styles.questionCount}>12 pertanyaan</span>
                <span className={styles.cardCta}>Mainkan →</span>
              </div>
            </div>
          </Link>

          <Link to="/games/guess" className={styles.quizCard}>
            <div className={styles.cardGradient} style={{ background: 'linear-gradient(135deg, #f59e0b22, #a855f722)' }} />
            <div className={styles.cardContent}>
              <div className={styles.emoji}>🔍</div>
              <h3 className={styles.quizTitle}>Tebak Kepribadian</h3>
              <p className={styles.quizDesc}>Baca deskripsi perilaku seseorang lalu tebak tipe MBTI-nya.</p>
              <div className={styles.cardFooter}>
                <span className={styles.questionCount}>6 skenario</span>
                <span className={styles.cardCta}>Mainkan →</span>
              </div>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
