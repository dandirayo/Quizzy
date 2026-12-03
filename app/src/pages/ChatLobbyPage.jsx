import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getAllUsers, getUserQuizResults, getRecentChatRooms } from '../services/db';
import styles from './ChatLobbyPage.module.css';

export default function ChatLobbyPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isSearching, setIsSearching] = useState(false);
  const [targetMbti, setTargetMbti] = useState('ANY');
  const [searchTime, setSearchTime] = useState(0);
  const [recentRooms] = useState(() => getRecentChatRooms());

  // Simulasi Matchmaking dengan profil demo lokal (jika ada) atau AI Bot interaktif
  useEffect(() => {
    let timer;
    let matchTimer;

    if (isSearching) {
      timer = setInterval(() => {
        setSearchTime(prev => prev + 1);
      }, 1000);

      const randomMatchTime = Math.floor(Math.random() * 1400) + 1000;
      matchTimer = setTimeout(async () => {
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

        const fakeRoomId = 'sim-' + Math.random().toString(36).substring(2, 9);
        const randomMbti = ['INTJ', 'ENFP', 'INFJ', 'ENTP', 'INFP', 'ISFJ'][Math.floor(Math.random() * 6)];
        const partnerMbti = matchedMbti || (targetMbti === 'ANY' ? randomMbti : targetMbti);

        navigate(`/chat/${fakeRoomId}`, {
          state: {
            partnerMbti,
            partnerName: 'Anonim (' + partnerMbti + ')',
            revealedName: matchedProfile ? matchedProfile.display_name : `Quizzy Bot ${partnerMbti}`,
            revealedUsername: matchedProfile ? matchedProfile.username : `quizzy_bot_${partnerMbti.toLowerCase()}`,
            revealedAvatar: matchedProfile ? (matchedProfile.avatar_url || '🤖') : '🤖',
            hasLocalProfile: Boolean(matchedProfile),
            isSimulation: true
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
          <h1>Blind Chat 💬</h1>
          <p>Temukan teman ngobrol baru berdasarkan kecocokan kepribadian!</p>
        </div>

        {/* Notice of Experimental / Simulation Mode */}
        <div className={styles.simNotice}>
          💡 <strong>Mode Simulasi AI Bot:</strong> Fitur obrolan saat ini menjalankan simulasi interaktif untuk menguji alur percakapan sebelum server real-time multiplayer diluncurkan.
        </div>

        {!isSearching ? (
          <div className={`${styles.searchSetup} fade-up`}>
            <div className={styles.formGroup}>
              <label htmlFor="targetMbti">Pilih target kepribadian:</label>
              <select 
                id="targetMbti"
                value={targetMbti} 
                onChange={(e) => setTargetMbti(e.target.value)}
                className={styles.selectInput}
              >
                <option value="ANY">🎲 Siapa Saja (Acak)</option>
                <optgroup label="Analysts (Purple)">
                  <option value="INTJ">INTJ - Architect</option>
                  <option value="INTP">INTP - Logician</option>
                  <option value="ENTJ">ENTJ - Commander</option>
                  <option value="ENTP">ENTP - Debater</option>
                </optgroup>
                <optgroup label="Diplomats (Green)">
                  <option value="INFJ">INFJ - Advocate</option>
                  <option value="INFP">INFP - Mediator</option>
                  <option value="ENFJ">ENFJ - Protagonist</option>
                  <option value="ENFP">ENFP - Campaigner</option>
                </optgroup>
                <optgroup label="Sentinels (Blue)">
                  <option value="ISTJ">ISTJ - Logistician</option>
                  <option value="ISFJ">ISFJ - Defender</option>
                  <option value="ESTJ">ESTJ - Executive</option>
                  <option value="ESFJ">ESFJ - Consul</option>
                </optgroup>
                <optgroup label="Explorers (Yellow)">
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
              🔍 Mulai Pencarian
            </button>
            <p className={styles.onlineCount}>🤖 AI Bot Simulator Aktif</p>
          </div>
        ) : (
          <div className={`${styles.searchingState} fade-up`}>
            <div className={styles.radar}>
              <div className={styles.radarSweep}></div>
              <div className={styles.radarCenter}>📡</div>
            </div>
            <h2>Mencari Kecocokan...</h2>
            <p>Target: {targetMbti === 'ANY' ? 'Siapa Saja' : targetMbti}</p>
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
            <h3>💬 Riwayat Obrolan di Browser ({recentRooms.length})</h3>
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
          <h3>Aturan Main Blind Chat 🎭</h3>
          <ul>
            <li>Identitasmu dirahasiakan di awal obrolan.</li>
            <li>Hanya tipe MBTI yang terlihat oleh lawan bicara.</li>
            <li>Setelah nyaman mengobrol, klik tombol "Buka Kartu" untuk saling mengungkap profil!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
