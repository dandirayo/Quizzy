import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import {
  getUserProfile,
  getUserQuizResults,
  getChatHistory,
  saveChatHistory,
  clearChatHistory
} from '../services/db';
import styles from './ChatRoomPage.module.css';

function buildContextualReply(userText, partnerMbti, partnerName) {
  const lower = userText.toLowerCase();

  if (/(halo|hai|hi|hey|pagi|siang|sore|malam|kenalan|assalam)/.test(lower)) {
    return `Hai juga! Senang bisa ngobrol di Quizzy 👋 Aku ${partnerName} (${partnerMbti}). Kamu lagi eksplorasi kuis apa hari ini?`;
  }
  if (/(mbti|tipe|kepribadian|introvert|extrovert)/.test(lower)) {
    return `Sebagai seorang ${partnerMbti}, aku ngerasa tes MBTI di Quizzy lumayan akurat banget menggambarkan cara aku mikir dan bersosialisasi. Kamu tipe apa nih?`;
  }
  if (/(kuis|quiz|tes|big five|riasec|attachment|game|dilema|swipe)/.test(lower)) {
    return `Aku paling suka Tes MBTI sama Mini Games Dilema Harian! Seru banget lihat persentase pilihan orang lain. Kamu sudah coba Bandingkan Hasil di halaman profilku belum?`;
  }
  if (/(banding|compare|cocok|kecocokan)/.test(lower)) {
    return `Yuk bandingin hasil kepribadian kita! Klik aja profilku terus pilih tombol "Bandingkan Hasil", penasaran skor kecocokan kita berapa persen 😄`;
  }
  if (/(hobi|suka|kopi|musik|buku|film|kerja|kuliah)/.test(lower)) {
    return `Menarik banget! Sebagai ${partnerMbti}, aku juga sering butuh ruang buat eksplorasi hobi yang bikin pikiran tetap fresh. Cerita lebih banyak dong!`;
  }

  const genericByTrait = [
    `Setuju banget! Sebagai ${partnerMbti}, sudut pandangmu itu bikin aku mikir lebih dalam.`,
    `Haha iya bener juga ya! Ngobrol kayak gini bikin makin kenal pola pikir orang lain.`,
    `Menarik tuh! Kalau menurutmu, bagian kepribadian mana yang paling menonjol dari dirimu sekarang?`,
    `Wah keren, aku baru kepikiran dari sisi itu. Kapan-kapan kita coba main Mini Games bareng juga yuk!`
  ];
  return genericByTrait[Math.floor(Math.random() * genericByTrait.length)];
}

export default function ChatRoomPage() {
  const { roomId = 'sim-default' } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const isDirectChat = roomId.startsWith('dm-');
  const dmUsername = isDirectChat ? roomId.slice(3) : null;

  const savedRoom = getChatHistory(roomId);

  const [partnerInfo, setPartnerInfo] = useState(() => ({
    mbti: location.state?.partnerMbti || savedRoom?.partnerMbti || 'INTJ',
    anonName: location.state?.partnerName || savedRoom?.partnerName || 'Anonim',
    revealedName: location.state?.revealedName || savedRoom?.revealedName || (dmUsername ? dmUsername : 'Quizzy Bot'),
    revealedUsername: location.state?.revealedUsername || savedRoom?.revealedUsername || dmUsername || 'quizzy_bot',
    revealedAvatar: location.state?.revealedAvatar || savedRoom?.revealedAvatar || '🤖',
    hasLocalProfile: Boolean(isDirectChat || location.state?.hasLocalProfile || savedRoom?.hasLocalProfile)
  }));

  const [hasRevealed, setHasRevealed] = useState(() => Boolean(isDirectChat || savedRoom?.partnerRevealed));
  const [partnerRevealed, setPartnerRevealed] = useState(() => Boolean(isDirectChat || savedRoom?.partnerRevealed));
  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState(() => {
    if (savedRoom?.messages?.length > 0) {
      return savedRoom.messages;
    }
    if (isDirectChat) {
      return [
        {
          id: 1,
          sender: 'system',
          text: `Ruang obrolan langsung dengan @${dmUsername}. Riwayat chat tersimpan otomatis di browser ini 💾`
        }
      ];
    }
    return [
      {
        id: 1,
        sender: 'system',
        text: `Kamu terhubung dengan seorang ${location.state?.partnerMbti || 'INTJ'}! Mulai ngobrol 👋`
      }
    ];
  });

  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  // Resolve real profile & MBTI for Direct Chat (dm-<username>)
  useEffect(() => {
    if (!isDirectChat || !dmUsername) return;
    let active = true;
    (async () => {
      const profile = await getUserProfile(dmUsername);
      if (!profile || !active) return;
      const results = await getUserQuizResults(profile.id);
      const mbtiRes = results.find(r => r.quiz_id === 'mbti');
      const mbtiCode = mbtiRes?.dominant_result || 'MBTI';
      if (!active) return;
      setPartnerInfo({
        mbti: mbtiCode,
        anonName: profile.display_name,
        revealedName: profile.display_name,
        revealedUsername: profile.username,
        revealedAvatar: profile.avatar_url || '🤖',
        hasLocalProfile: true
      });
    })();
    return () => { active = false; };
  }, [isDirectChat, dmUsername]);

  // Persist messages & room metadata to browser localStorage
  useEffect(() => {
    saveChatHistory(roomId, {
      isDirectChat,
      partnerMbti: partnerInfo.mbti,
      partnerName: partnerInfo.anonName,
      revealedName: partnerInfo.revealedName,
      revealedUsername: partnerInfo.revealedUsername,
      revealedAvatar: partnerInfo.revealedAvatar,
      hasLocalProfile: partnerInfo.hasLocalProfile,
      partnerRevealed,
      messages
    });
  }, [roomId, isDirectChat, partnerInfo, partnerRevealed, messages]);

  // Auto scroll ke bawah
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const newMsg = { id: Date.now(), sender: 'me', text: trimmed };
    setMessages(prev => [...prev, newMsg]);
    setInputValue('');
    setIsTyping(true);

    const delay = 900 + Math.random() * 1100;
    setTimeout(() => {
      const replyName = partnerRevealed ? partnerInfo.revealedName : 'partner Blind Chat-mu';
      const replyText = buildContextualReply(trimmed, partnerInfo.mbti, replyName);
      setIsTyping(false);
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'partner', text: replyText }]);
    }, delay);
  };

  const handleReveal = () => {
    if (hasRevealed) return;
    setHasRevealed(true);
    setMessages(prev => [...prev, {
      id: Date.now(),
      sender: 'system',
      text: 'Kamu meminta untuk mengungkap identitas.'
    }]);

    setTimeout(() => {
      setPartnerRevealed(true);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'system',
        text: `🎉 Identitas terungkap! Lawan bicaramu adalah "${partnerInfo.revealedName}" (@${partnerInfo.revealedUsername}) — ${partnerInfo.mbti}.`
      }]);
    }, 1500);
  };

  const handleClearChat = () => {
    if (!window.confirm('Hapus riwayat percakapan di ruang ini?')) return;
    clearChatHistory(roomId);
    setMessages([
      {
        id: Date.now(),
        sender: 'system',
        text: isDirectChat
          ? `Riwayat dibersihkan. Mulai obrolan baru dengan ${partnerInfo.revealedName} 👋`
          : `Riwayat dibersihkan. Lanjutkan obrolan dengan ${partnerInfo.mbti} 👋`
      }
    ]);
  };

  const handleEndChat = () => {
    navigate(isDirectChat ? '/friends' : '/chat');
  };

  const displayPartnerName = partnerRevealed
    ? `${partnerInfo.revealedName} (@${partnerInfo.revealedUsername})`
    : partnerInfo.anonName;

  const isAvatarUrl = partnerRevealed && typeof partnerInfo.revealedAvatar === 'string' && partnerInfo.revealedAvatar.startsWith('http');

  const renderAvatar = (size = 'header') => {
    if (!partnerRevealed) {
      return <div className={size === 'header' ? styles.partnerAvatar : styles.messageAvatar}>👻</div>;
    }
    if (isAvatarUrl) {
      return (
        <img
          src={partnerInfo.revealedAvatar}
          alt={partnerInfo.revealedName}
          className={size === 'header' ? styles.partnerAvatarImg : styles.messageAvatarImg}
        />
      );
    }
    return <div className={size === 'header' ? styles.partnerAvatar : styles.messageAvatar}>{partnerInfo.revealedAvatar}</div>;
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <button type="button" className={styles.btnLeave} onClick={handleEndChat}>
            <span className={styles.icon}>←</span> Kembali
          </button>
        </div>

        <div className={styles.headerCenter}>
          {renderAvatar('header')}
          <div className={styles.partnerInfo}>
            <div className={styles.partnerName}>{displayPartnerName}</div>
            <div className={styles.partnerMbti}>{partnerInfo.mbti}</div>
          </div>
        </div>

        <div className={styles.headerRight}>
          {partnerRevealed && partnerInfo.hasLocalProfile ? (
            <Link to={`/profile/${partnerInfo.revealedUsername}`} className={styles.btnProfileLink}>
              📇 Profil
            </Link>
          ) : (
            <button
              type="button"
              className={`${styles.btnReveal} ${hasRevealed ? styles.revealed : ''}`}
              onClick={handleReveal}
              disabled={hasRevealed}
            >
              {partnerRevealed ? '🎭 Terungkap' : (hasRevealed ? '⏳ Menunggu...' : '🎭 Reveal')}
            </button>
          )}
          <button
            type="button"
            className={styles.btnClear}
            onClick={handleClearChat}
            title="Hapus riwayat chat ini"
            aria-label="Hapus riwayat chat ini"
          >
            🗑️
          </button>
        </div>
      </header>

      {/* Chat Area */}
      <div className={styles.chatArea}>
        {messages.map((msg) => {
          if (msg.sender === 'system') {
            return (
              <div key={msg.id} className={styles.systemMessage}>
                <span>{msg.text}</span>
              </div>
            );
          }

          const isMe = msg.sender === 'me';
          return (
            <div key={msg.id} className={`${styles.messageWrapper} ${isMe ? styles.messageRight : styles.messageLeft}`}>
              {!isMe && renderAvatar('msg')}
              <div className={`${styles.messageBubble} ${isMe ? styles.bubbleMe : styles.bubblePartner}`}>
                {msg.text}
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className={`${styles.messageWrapper} ${styles.messageLeft}`}>
            {renderAvatar('msg')}
            <div className={`${styles.messageBubble} ${styles.bubblePartner} ${styles.typingBubble}`}>
              Sedang mengetik...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form className={styles.inputArea} onSubmit={handleSendMessage}>
        <input
          type="text"
          className={styles.inputField}
          placeholder={`Kirim pesan ke ${partnerRevealed ? partnerInfo.revealedName : 'partner anonim'}...`}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          autoComplete="off"
        />
        <button
          type="submit"
          className={styles.btnSend}
          disabled={!inputValue.trim()}
          aria-label="Kirim pesan"
        >
          ➤
        </button>
      </form>
    </div>
  );
}
