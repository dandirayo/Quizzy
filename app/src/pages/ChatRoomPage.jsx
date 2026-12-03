import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  getUserProfile,
  getUserQuizResults,
  getChatHistory,
  saveChatHistory,
  clearChatHistory,
  sendFriendRequest
} from '../services/db';
import { ensureCommunityPopulated } from '../utils/demoGenerator';
import {
  resolvePersona,
  getOpeningMessage,
  generateHumanReply,
  getTypingDelayMs
} from '../utils/humanChatEngine';
import styles from './ChatRoomPage.module.css';

export default function ChatRoomPage() {
  const { roomId = 'chat-default' } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const isDirectChat = roomId.startsWith('dm-');
  const dmUsername = isDirectChat ? roomId.slice(3) : null;

  const savedRoom = getChatHistory(roomId);
  const fallbackPersona = resolvePersona(
    location.state?.revealedUsername || savedRoom?.revealedUsername || dmUsername,
    location.state?.partnerMbti || savedRoom?.partnerMbti
  );

  const [partnerInfo, setPartnerInfo] = useState(() => ({
    id: location.state?.partnerId || savedRoom?.partnerId || fallbackPersona.id,
    mbti: location.state?.partnerMbti || savedRoom?.partnerMbti || fallbackPersona.mbti,
    anonName: location.state?.partnerName || savedRoom?.partnerName || `Anonim (${fallbackPersona.mbti})`,
    revealedName: location.state?.revealedName || savedRoom?.revealedName || fallbackPersona.display_name,
    revealedUsername: location.state?.revealedUsername || savedRoom?.revealedUsername || fallbackPersona.username,
    revealedAvatar: location.state?.revealedAvatar || savedRoom?.revealedAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${fallbackPersona.username}`,
    city: fallbackPersona.city || '',
    hasLocalProfile: true
  }));

  const [hasRevealed, setHasRevealed] = useState(() => Boolean(isDirectChat || savedRoom?.partnerRevealed));
  const [partnerRevealed, setPartnerRevealed] = useState(() => Boolean(isDirectChat || savedRoom?.partnerRevealed));
  const [isTyping, setIsTyping] = useState(false);
  const [friendAdded, setFriendAdded] = useState(false);

  const [messages, setMessages] = useState(() => {
    if (savedRoom?.messages?.length > 0) {
      return savedRoom.messages;
    }
    if (isDirectChat) {
      return [
        {
          id: 1,
          sender: 'system',
          text: `Obrolan langsung dengan @${dmUsername}. Riwayat percakapan tersimpan di browser ini.`
        }
      ];
    }
    return [
      {
        id: 1,
        sender: 'system',
        text: `Kamu terhubung dengan seorang ${location.state?.partnerMbti || fallbackPersona.mbti}.`
      }
    ];
  });

  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);
  const openerSentRef = useRef(Boolean(savedRoom?.messages?.length > 1));

  // Resolve real profile & MBTI from local DB
  useEffect(() => {
    let active = true;
    (async () => {
      await ensureCommunityPopulated();
      const lookupUsername = isDirectChat ? dmUsername : partnerInfo.revealedUsername;
      if (!lookupUsername) return;
      const profile = await getUserProfile(lookupUsername);
      if (!profile || !active) return;
      const results = await getUserQuizResults(profile.id);
      const mbtiRes = results.find(r => r.quiz_id === 'mbti');
      const mbtiCode = mbtiRes?.dominant_result || partnerInfo.mbti;
      const personaMeta = resolvePersona(profile.username, mbtiCode);
      if (!active) return;
      setPartnerInfo(prev => ({
        ...prev,
        id: profile.id,
        mbti: mbtiCode,
        anonName: isDirectChat ? profile.display_name : `Anonim (${mbtiCode})`,
        revealedName: profile.display_name,
        revealedUsername: profile.username,
        revealedAvatar: profile.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.username}`,
        city: profile.city || personaMeta?.city || '',
        hasLocalProfile: true
      }));
    })();
    return () => { active = false; };
  }, [isDirectChat, dmUsername]);

  // Send a natural human opening message shortly after joining a fresh Blind Chat room
  useEffect(() => {
    if (isDirectChat || openerSentRef.current) return;
    openerSentRef.current = true;
    const persona = resolvePersona(partnerInfo.revealedUsername, partnerInfo.mbti);
    const opener = getOpeningMessage(persona);

    const typingTimer = setTimeout(() => setIsTyping(true), 450);
    const msgTimer = setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => {
        if (prev.length > 1) return prev;
        return [...prev, { id: Date.now(), sender: 'partner', text: opener }];
      });
    }, 1500);

    return () => {
      clearTimeout(typingTimer);
      clearTimeout(msgTimer);
    };
  }, [isDirectChat, partnerInfo.revealedUsername, partnerInfo.mbti]);

  // Persist messages & room metadata to browser localStorage
  useEffect(() => {
    saveChatHistory(roomId, {
      isDirectChat,
      partnerId: partnerInfo.id,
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

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const newMsg = { id: Date.now(), sender: 'me', text: trimmed };
    const updatedMessages = [...messages, newMsg];
    setMessages(updatedMessages);
    setInputValue('');
    setIsTyping(true);

    const replyText = generateHumanReply({
      userText: trimmed,
      partnerMbti: partnerInfo.mbti,
      partnerUsername: partnerInfo.revealedUsername,
      partnerName: partnerInfo.revealedName,
      isRevealed: partnerRevealed,
      previousMessages: updatedMessages
    });

    const delay = getTypingDelayMs(replyText);
    setTimeout(() => {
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
      text: 'Kamu mengajak saling membuka kartu profil.'
    }]);

    setTimeout(() => {
      setPartnerRevealed(true);
      const citySuffix = partnerInfo.city ? ` dari ${partnerInfo.city}` : '';
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'system',
        text: `Kartu terbuka. Lawan bicaramu adalah ${partnerInfo.revealedName} (@${partnerInfo.revealedUsername})${citySuffix} — ${partnerInfo.mbti}.`
      }, {
        id: Date.now() + 2,
        sender: 'partner',
        text: `Akhirnya kelihatan juga nih! Salam kenal ya, aku ${partnerInfo.revealedName.split(' ')[0]}. Kalau mau cek hasil kuis atau bandingin kecocokan, buka aja profilku di atas.`
      }]);
    }, 1300);
  };

  const handleAddFriend = async () => {
    if (!user || !partnerInfo.id || friendAdded) return;
    try {
      await sendFriendRequest(user.id, partnerInfo.id);
      setFriendAdded(true);
      setMessages(prev => [...prev, {
        id: Date.now(),
        sender: 'system',
        text: `Kamu dan ${partnerInfo.revealedName} sekarang sudah berteman.`
      }]);
    } catch {
      setFriendAdded(true);
    }
  };

  const handleClearChat = () => {
    if (!window.confirm('Hapus riwayat percakapan di ruang ini?')) return;
    clearChatHistory(roomId);
    setMessages([
      {
        id: Date.now(),
        sender: 'system',
        text: isDirectChat
          ? `Riwayat dibersihkan. Mulai obrolan baru dengan ${partnerInfo.revealedName}.`
          : `Riwayat dibersihkan. Lanjutkan obrolan dengan ${partnerInfo.mbti}.`
      }
    ]);
  };

  const handleEndChat = () => {
    navigate(isDirectChat ? '/friends' : '/chat');
  };

  const displayPartnerName = partnerRevealed
    ? `${partnerInfo.revealedName}`
    : partnerInfo.anonName;

  const isAvatarUrl = partnerRevealed && typeof partnerInfo.revealedAvatar === 'string' && partnerInfo.revealedAvatar.startsWith('http');

  const renderAvatar = (size = 'header') => {
    if (!partnerRevealed) {
      return (
        <div className={size === 'header' ? styles.partnerAvatarAnon : styles.messageAvatarAnon} aria-hidden="true">
          ?
        </div>
      );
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
            <div className={styles.partnerMetaRow}>
              <span className={styles.partnerMbti}>{partnerInfo.mbti}</span>
              {partnerRevealed && (
                <span className={styles.partnerHandle}>@{partnerInfo.revealedUsername}</span>
              )}
            </div>
          </div>
        </div>

        <div className={styles.headerRight}>
          {partnerRevealed ? (
            <>
              <Link to={`/profile/${partnerInfo.revealedUsername}`} className={styles.btnProfileLink}>
                Lihat profil
              </Link>
              {user && !isDirectChat && !friendAdded && (
                <button type="button" onClick={handleAddFriend} className={styles.btnAddSmall}>
                  + Teman
                </button>
              )}
            </>
          ) : (
            <button
              type="button"
              className={`${styles.btnReveal} ${hasRevealed ? styles.revealed : ''}`}
              onClick={handleReveal}
              disabled={hasRevealed}
            >
              {hasRevealed ? 'Membuka…' : 'Buka kartu'}
            </button>
          )}
          <button
            type="button"
            className={styles.btnClear}
            onClick={handleClearChat}
            title="Hapus riwayat chat"
            aria-label="Hapus riwayat chat"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
            </svg>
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
              Sedang mengetik…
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
          placeholder={`Tulis pesan untuk ${partnerRevealed ? partnerInfo.revealedName.split(' ')[0] : 'lawan bicaramu'}…`}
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
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </form>
    </div>
  );
}
