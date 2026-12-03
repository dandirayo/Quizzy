import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getAllUsers, getUserQuizResults, getRecentChatRooms } from '../services/db';
import { ensureCommunityPopulated } from '../utils/demoGenerator';
import { findPersonaByMbti } from '../data/communityPersonas';
import styles from './ChatLobbyPage.module.css';

export default function ChatLobbyPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isSearching, setIsSearching] = useState(false);
  const [targetMbti, setTargetMbti] = useState('ANY');
  const [searchTime, setSearchTime] = useState(0);
  const [communityCount, setCommunityCount] = useState(16);
  const [recentRooms] = useState(() => getRecentChatRooms());

  // Pastikan daftar anggota komunitas siap saat membuka Blind Chat
  useEffect(() => {
    ensureCommunityPopulated().then(({ totalDemo }) => {
      if (totalDemo > 0) setCommunityCount(totalDemo);
    });
  }, []);

  // Matchmaking dengan anggota komunitas sesuai target MBTI
  useEffect(() => {
    let timer;
    let matchTimer;

    if (isSearching) {
      timer = setInterval(() => {
        setSearchTime(prev => prev + 1);
      }, 1000);

      const randomMatchTime = Math.floor(Math.random() * 1400) + 1100;
      matchTimer = setTimeout(async () => {
        await ensureCommunityPopulated();
        const localUsers = await getAllUsers(user?.id);
        let matchedProfile = null;
        let matchedMbti = null;

        if (localUsers.length > 0) {
          const candidates = [];
          for (const u of localUsers) {
            const res = await getUserQuizResults(u.id);
            const mbtiRes = res.find(r => r.quiz_id === 'mbti');
            const mbtiCode = mbtiRes?.dominant_result || 'INTJ';
            candidates.push({ user: u, mbti: mbtiCode });
          }
          const exact = targetMbti === 'ANY'
            ? candidates
            : candidates.filter(c => c.mbti === targetMbti);
          const pool = exact.length > 0 ? exact : candidates;
          const pick = pool[Math.floor(Math.random() * pool.length)];
          if (pick) {
            matchedProfile = pick.user;
            matchedMbti = pick.mbti;
          }
        }

        // Fallback ke persona manusia yang cocok (bukan bot)
        const fallbackPersona = findPersonaByMbti(targetMbti);
        const roomId = 'chat-' + Math.random().toString(36).substring(2, 9);
        const partnerMbti = matchedMbti || fallbackPersona.mbti;
        const revealedName = matchedProfile ? matchedProfile.display_name : fallbackPersona.display_name;
        const revealedUsername = matchedProfile ? matchedProfile.username : fallbackPersona.username;
        const revealedAvatar = matchedProfile
          ? (matchedProfile.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${matchedProfile.username}`)
          : `https://api.dicebear.com/7.x/avataaars/svg?seed=${fallbackPersona.username}`;

        navigate(`/chat/${roomId}`, {
          state: {
            partnerMbti,
            partnerName: `Anonim (${partnerMbti})`,
            revealedName,
            revealedUsername,
            revealedAvatar,
            hasLocalProfile: true
          }
        });
      }, randomMatchTime);
    }

    return () => {
      clearInterval(timer);
      clearTimeout(matchTimer);
    };
  }, [isSearching, targetMbti, navigate, user?.id]);

  const handleStartSearch = () => {
    setIsSearching(true);
    setSearchTime(0);
  };

  const handleCancelSearch = () => {
    setIsSearching(false);
    setSearchTime(0);
  };

  return (
    <div className={styles.container}>
      <div className={styles.lobbyCard}>
        <div className={styles.header}>
          <h1>Blind Chat</h1>
          <p>Ngobrol anonim dulu, buka kartu profil kalau sudah nyambung.</p>
        </div>

        {!isSearching ? (
          <div className={`${styles.searchSetup} fade-up`}>
            <div className={styles.formGroup}>
              <label htmlFor="targetMbti">Pilih tipe kepribadian lawan bicara</label>
              <select
                id="targetMbti"
                value={targetMbti}
                onChange={(e) => setTargetMbti(e.target.value)}
                className={styles.selectInput}
              >
                <option value="ANY">Siapa saja (Acak)</option>
                <optgroup label="Analysts">
                  <option value="INTJ">INTJ - Architect</option>
                  <option value="INTP">INTP - Logician</option>
                  <option value="ENTJ">ENTJ - Commander</option>
                  <option value="ENTP">ENTP - Debater</option>
                </optgroup>
                <optgroup label="Diplomats">
                  <option value="INFJ">INFJ - Advocate</option>
                  <option value="INFP">INFP - Mediator</option>
                  <option value="ENFJ">ENFJ - Protagonist</option>
                  <option value="ENFP">ENFP - Campaigner</option>
                </optgroup>
                <optgroup label="Sentinels">
                  <option value="ISTJ">ISTJ - Logistician</option>
                  <option value="ISFJ">ISFJ - Defender</option>
                  <option value="ESTJ">ESTJ - Executive</option>
                  <option value="ESFJ">ESFJ - Consul</option>
                </optgroup>
                <optgroup label="Explorers">
                  <option value="ISTP">ISTP - Virtuoso</option>
                  <option value="ISFP">ISFP - Adventurer</option>
                  <option value="ESTP">ESTP - Entrepreneur</option>
                  <option value="ESFP">ESFP - Entertainer</option>
                </optgroup>
              </select>
            </div>

            <button
              type="button"
              className={styles.btnSearch}
              onClick={handleStartSearch}
            >
              Cari lawan bicara
            </button>
            <p className={styles.onlineCount}>
              <span className={styles.onlineDot} aria-hidden="true" />
              {communityCount} anggota komunitas siap ngobrol
            </p>
          </div>
        ) : (
          <div className={`${styles.searchingState} fade-up`}>
            <div className={styles.radar}>
              <div className={styles.radarSweep}></div>
              <div className={styles.radarCenter}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
            </div>
            <h2>Mencari lawan bicara…</h2>
            <p>Target: {targetMbti === 'ANY' ? 'Siapa saja' : targetMbti}</p>
            <p className={styles.timer}>Waktu mencari: {searchTime} detik</p>
            <button
              type="button"
              className={styles.btnCancel}
              onClick={handleCancelSearch}
            >
              Batal
            </button>
          </div>
        )}

        {recentRooms.length > 0 && (
          <div className={styles.recentSection}>
            <h3>Riwayat obrolan terakhir ({recentRooms.length})</h3>
            <div className={styles.recentList}>
              {recentRooms.slice(0, 5).map(room => {
                const lastMsg = room.messages[room.messages.length - 1];
                const title = room.partnerRevealed
                  ? `${room.revealedName} (@${room.revealedUsername})`
                  : (room.partnerName || `Anonim (${room.partnerMbti})`);
                return (
                  <Link key={room.roomId} to={`/chat/${room.roomId}`} className={styles.recentItem}>
                    <div className={styles.recentMeta}>
                      <span className={styles.recentTitle}>{title}</span>
                      <span className={styles.recentPreview}>{lastMsg?.text}</span>
                    </div>
                    <span className={styles.recentBadge}>{room.partnerMbti}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        <div className={styles.rules}>
          <h3>Aturan main Blind Chat</h3>
          <ul>
            <li>Identitasmu dirahasiakan di awal obrolan.</li>
            <li>Hanya tipe MBTI yang terlihat oleh lawan bicara.</li>
            <li>Kalau sudah nyaman, tekan tombol Buka Kartu untuk saling melihat profil dan berteman.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
