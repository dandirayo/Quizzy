import { safeJsonParse, sanitizeUser } from './helpers';
import { hashPassword } from './crypto';

const LS_USERS_KEY = 'quizzy_db_users';
const LS_RESULTS_KEY = 'quizzy_db_quiz_results';
const LS_FRIENDSHIPS_KEY = 'quizzy_db_friendships';
const LS_CHAT_KEY = 'quizzy_db_chat_history';

const PRESET_PROFILES = [
  {
    id: 'demo-nadia-intj',
    username: 'nadia_intj',
    display_name: 'Nadia Kusuma',
    email: 'nadia.demo@quizzy.local',
    gender: 'cewe',
    bio: 'Suka strategi, buku psikologi, dan ngopi sambil diskusi ide masa depan ☕📚',
    mbti: 'INTJ',
    mbtiEmoji: '🏛️',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Openness & Conscientiousness',
    bigfiveEmoji: '🌟',
    riasec: 'Investigative',
    riasecEmoji: '🔬',
    scores: {
      mbti: { 'E / I': 76, 'S / N': 82, 'T / F': 74, 'J / P': 80 },
      attachment: { Anxiety: 28, Avoidance: 35 },
      bigfive: { Openness: 88, Conscientiousness: 84, Extraversion: 38, Agreeableness: 64, Neuroticism: 32 }
    }
  },
  {
    id: 'demo-raka-enfp',
    username: 'raka_enfp',
    display_name: 'Raka Pratama',
    email: 'raka.demo@quizzy.local',
    gender: 'cowo',
    bio: 'Penjelajah ide spontan, suka musik indie, dan selalu siap kenalan baru 🎸✨',
    mbti: 'ENFP',
    mbtiEmoji: '✨',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Openness & Extraversion',
    bigfiveEmoji: '🎨',
    riasec: 'Artistic',
    riasecEmoji: '🎨',
    scores: {
      mbti: { 'E / I': 84, 'S / N': 79, 'T / F': 72, 'J / P': 77 },
      attachment: { Anxiety: 40, Avoidance: 24 },
      bigfive: { Openness: 92, Conscientiousness: 58, Extraversion: 86, Agreeableness: 81, Neuroticism: 42 }
    }
  },
  {
    id: 'demo-alya-infj',
    username: 'alya_infj',
    display_name: 'Alya Rahma',
    email: 'alya.demo@quizzy.local',
    gender: 'cewe',
    bio: 'Pendengar setia yang hobi menulis jurnal refleksi dan desain UI 🌿✍️',
    mbti: 'INFJ',
    mbtiEmoji: '🦉',
    attachment: 'Anxious-Preoccupied',
    attachmentEmoji: '💗',
    bigfive: 'Agreeableness & Openness',
    bigfiveEmoji: '🌸',
    riasec: 'Social',
    riasecEmoji: '🤝',
    scores: {
      mbti: { 'E / I': 72, 'S / N': 85, 'T / F': 81, 'J / P': 68 },
      attachment: { Anxiety: 62, Avoidance: 30 },
      bigfive: { Openness: 85, Conscientiousness: 74, Extraversion: 44, Agreeableness: 90, Neuroticism: 54 }
    }
  },
  {
    id: 'demo-bagas-entp',
    username: 'bagas_entp',
    display_name: 'Bagas Mahendra',
    email: 'bagas.demo@quizzy.local',
    gender: 'cowo',
    bio: 'Pecinta debat sehat, produk digital, dan plot twist film sci-fi 💡🎬',
    mbti: 'ENTP',
    mbtiEmoji: '💡',
    attachment: 'Dismissive-Avoidant',
    attachmentEmoji: '🧊',
    bigfive: 'Openness',
    bigfiveEmoji: '🚀',
    riasec: 'Enterprising',
    riasecEmoji: '💼',
    scores: {
      mbti: { 'E / I': 78, 'S / N': 88, 'T / F': 79, 'J / P': 83 },
      attachment: { Anxiety: 26, Avoidance: 64 },
      bigfive: { Openness: 91, Conscientiousness: 52, Extraversion: 79, Agreeableness: 58, Neuroticism: 36 }
    }
  },
  {
    id: 'demo-salsa-isfj',
    username: 'salsa_isfj',
    display_name: 'Salsa Oktaviani',
    email: 'salsa.demo@quizzy.local',
    gender: 'cewe',
    bio: 'Suka keteraturan, baking kue di akhir pekan, dan merawat pertemanan hangat 🧁💛',
    mbti: 'ISFJ',
    mbtiEmoji: '🛡️',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Conscientiousness & Agreeableness',
    bigfiveEmoji: '🌼',
    riasec: 'Conventional',
    riasecEmoji: '📋',
    scores: {
      mbti: { 'E / I': 69, 'S / N': 74, 'T / F': 82, 'J / P': 86 },
      attachment: { Anxiety: 34, Avoidance: 28 },
      bigfive: { Openness: 62, Conscientiousness: 91, Extraversion: 46, Agreeableness: 89, Neuroticism: 38 }
    }
  },
  {
    id: 'demo-dimas-estp',
    username: 'dimas_estp',
    display_name: 'Dimas Saputra',
    email: 'dimas.demo@quizzy.local',
    gender: 'cowo',
    bio: 'Tim langsung gas! Hobi lari pagi, fotografi jalanan, dan tantangan baru ⚡📸',
    mbti: 'ESTP',
    mbtiEmoji: '⚡',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Extraversion',
    bigfiveEmoji: '🔥',
    riasec: 'Realistic',
    riasecEmoji: '🛠️',
    scores: {
      mbti: { 'E / I': 89, 'S / N': 77, 'T / F': 70, 'J / P': 75 },
      attachment: { Anxiety: 24, Avoidance: 38 },
      bigfive: { Openness: 71, Conscientiousness: 63, Extraversion: 92, Agreeableness: 68, Neuroticism: 27 }
    }
  }
];

const RANDOM_FIRST_NAMES = ['Fajar', 'Kirana', 'Bima', 'Tiara', 'Reza', 'Naila', 'Galih', 'Putri', 'Ardi', 'Cinta', 'Farhan', 'Laras'];
const RANDOM_LAST_NAMES = ['Wijaya', 'Santoso', 'Permata', 'Nugroho', 'Lestari', 'Pradipta', 'Hidayat', 'Anggraini', 'Setiawan', 'Azzahra'];
const RANDOM_BIOS = [
  'Suka ngobrol deep talk sambil dengerin lo-fi 🎧',
  'Lagi eksplorasi minat karier dan hobi kreatif baru 🚀',
  'Pecinta kopi susu gula aren & kuis kepribadian ☕🧠',
  'Suka baca buku pengembangan diri dan jalan sore 🌅',
  'Senang berteman dengan berbagai tipe MBTI yang unik ✨'
];
const MBTI_POOL = [
  { code: 'INTJ', emoji: '🏛️' },
  { code: 'INTP', emoji: '🔬' },
  { code: 'ENTJ', emoji: '👑' },
  { code: 'ENTP', emoji: '💡' },
  { code: 'INFJ', emoji: '🦉' },
  { code: 'INFP', emoji: '🌸' },
  { code: 'ENFJ', emoji: '🌟' },
  { code: 'ENFP', emoji: '✨' },
  { code: 'ISTJ', emoji: '📋' },
  { code: 'ISFJ', emoji: '🛡️' },
  { code: 'ESTJ', emoji: '📊' },
  { code: 'ESFJ', emoji: '🤝' },
  { code: 'ISTP', emoji: '🔧' },
  { code: 'ISFP', emoji: '🎨' },
  { code: 'ESTP', emoji: '⚡' },
  { code: 'ESFP', emoji: '🎉' }
];
const RIASEC_POOL = [
  { label: 'Realistic', emoji: '🛠️' },
  { label: 'Investigative', emoji: '🔬' },
  { label: 'Artistic', emoji: '🎨' },
  { label: 'Social', emoji: '🤝' },
  { label: 'Enterprising', emoji: '💼' },
  { label: 'Conventional', emoji: '📋' }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function buildResultsForProfile(profile) {
  const now = new Date().toISOString();
  return [
    {
      id: `res-${profile.id}-mbti`,
      user_id: profile.id,
      quiz_id: 'mbti',
      dominant_result: profile.mbti,
      dominant_emoji: profile.mbtiEmoji,
      scores: profile.scores.mbti,
      is_public: true,
      taken_at: now
    },
    {
      id: `res-${profile.id}-attachment`,
      user_id: profile.id,
      quiz_id: 'attachment',
      dominant_result: profile.attachment,
      dominant_emoji: profile.attachmentEmoji,
      scores: profile.scores.attachment,
      is_public: true,
      taken_at: now
    },
    {
      id: `res-${profile.id}-bigfive`,
      user_id: profile.id,
      quiz_id: 'bigfive',
      dominant_result: profile.bigfive,
      dominant_emoji: profile.bigfiveEmoji,
      scores: profile.scores.bigfive,
      is_public: true,
      taken_at: now
    },
    {
      id: `res-${profile.id}-riasec`,
      user_id: profile.id,
      quiz_id: 'riasec',
      dominant_result: profile.riasec,
      dominant_emoji: profile.riasecEmoji,
      scores: { [profile.riasec]: randInt(78, 94) },
      is_public: true,
      taken_at: now
    }
  ];
}

export function countDemoProfiles() {
  const users = safeJsonParse(localStorage.getItem(LS_USERS_KEY), []);
  return users.filter(u => u && String(u.id).startsWith('demo-') && u.username !== 'presenter_quizzy').length;
}

/**
 * Generates 6 realistic Indonesian demo profiles with full quiz results in localStorage.
 * Idempotent: skips profiles that already exist.
 */
export async function generateDemoCommunity() {
  const users = safeJsonParse(localStorage.getItem(LS_USERS_KEY), []);
  const results = safeJsonParse(localStorage.getItem(LS_RESULTS_KEY), []);
  const demoPasswordHash = await hashPassword('quizzy123');
  let addedCount = 0;

  for (const preset of PRESET_PROFILES) {
    const exists = users.some(u => u.id === preset.id || u.username === preset.username);
    if (exists) continue;

    const now = new Date().toISOString();
    users.push({
      id: preset.id,
      username: preset.username,
      display_name: preset.display_name,
      email: preset.email,
      gender: preset.gender,
      password: demoPasswordHash,
      avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${preset.username}`,
      bio: preset.bio,
      is_demo: true,
      created_at: now,
      updated_at: now
    });

    const presetResults = buildResultsForProfile(preset);
    for (const r of presetResults) {
      if (!results.some(existing => existing.user_id === r.user_id && existing.quiz_id === r.quiz_id)) {
        results.unshift(r);
      }
    }
    addedCount++;
  }

  localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
  localStorage.setItem(LS_RESULTS_KEY, JSON.stringify(results));

  return { addedCount, totalDemo: countDemoProfiles() };
}

/**
 * Generates 1 brand new random profile with randomized MBTI, Attachment, Big Five & RIASEC results.
 */
export async function generateRandomDemoProfile() {
  const users = safeJsonParse(localStorage.getItem(LS_USERS_KEY), []);
  const results = safeJsonParse(localStorage.getItem(LS_RESULTS_KEY), []);
  const demoPasswordHash = await hashPassword('quizzy123');

  const first = RANDOM_FIRST_NAMES[randInt(0, RANDOM_FIRST_NAMES.length - 1)];
  const last = RANDOM_LAST_NAMES[randInt(0, RANDOM_LAST_NAMES.length - 1)];
  const mbtiChoice = MBTI_POOL[randInt(0, MBTI_POOL.length - 1)];
  const riasecChoice = RIASEC_POOL[randInt(0, RIASEC_POOL.length - 1)];
  const suffix = randInt(10, 99);
  const username = `${first.toLowerCase()}_${mbtiChoice.code.toLowerCase()}${suffix}`;
  const id = `demo-rand-${Date.now()}-${suffix}`;
  const gender = randInt(0, 1) === 0 ? 'cewe' : 'cowo';

  const profile = {
    id,
    username,
    display_name: `${first} ${last}`,
    email: `${username}@quizzy.local`,
    gender,
    bio: RANDOM_BIOS[randInt(0, RANDOM_BIOS.length - 1)],
    mbti: mbtiChoice.code,
    mbtiEmoji: mbtiChoice.emoji,
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Openness & Agreeableness',
    bigfiveEmoji: '🌟',
    riasec: riasecChoice.label,
    riasecEmoji: riasecChoice.emoji,
    scores: {
      mbti: {
        'E / I': randInt(55, 92),
        'S / N': randInt(55, 92),
        'T / F': randInt(55, 92),
        'J / P': randInt(55, 92)
      },
      attachment: { Anxiety: randInt(20, 60), Avoidance: randInt(20, 55) },
      bigfive: {
        Openness: randInt(55, 95),
        Conscientiousness: randInt(50, 90),
        Extraversion: randInt(35, 92),
        Agreeableness: randInt(55, 92),
        Neuroticism: randInt(25, 65)
      }
    }
  };

  const now = new Date().toISOString();
  const userRecord = {
    id: profile.id,
    username: profile.username,
    display_name: profile.display_name,
    email: profile.email,
    gender: profile.gender,
    password: demoPasswordHash,
    avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.username}`,
    bio: profile.bio,
    is_demo: true,
    created_at: now,
    updated_at: now
  };

  users.unshift(userRecord);
  const generatedResults = buildResultsForProfile(profile);
  results.unshift(...generatedResults);

  localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
  localStorage.setItem(LS_RESULTS_KEY, JSON.stringify(results));

  return sanitizeUser(userRecord);
}

/**
 * Ensures the quick presenter account exists in localStorage (with sample quiz results)
 * so the presenter can log in with 1 click during a demo.
 */
export async function ensurePresenterDemoAccount() {
  const users = safeJsonParse(localStorage.getItem(LS_USERS_KEY), []);
  const results = safeJsonParse(localStorage.getItem(LS_RESULTS_KEY), []);
  const presenterId = 'demo-presenter-main';
  let presenter = users.find(u => u.id === presenterId || u.username === 'presenter_quizzy');

  if (!presenter) {
    const now = new Date().toISOString();
    const passwordHash = await hashPassword('quizzy123');
    presenter = {
      id: presenterId,
      username: 'presenter_quizzy',
      display_name: 'Presenter Quizzy',
      email: 'presenter@quizzy.local',
      gender: 'cowo',
      password: passwordHash,
      avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=presenter_quizzy',
      bio: 'Akun demo presentasi Quizzy — siap eksplorasi profil & chat bareng! 🚀',
      is_demo: true,
      created_at: now,
      updated_at: now
    };
    users.push(presenter);

    const starterResults = buildResultsForProfile({
      id: presenterId,
      mbti: 'ENFJ',
      mbtiEmoji: '🌟',
      attachment: 'Secure Attachment',
      attachmentEmoji: '💚',
      bigfive: 'Openness & Extraversion',
      bigfiveEmoji: '✨',
      riasec: 'Social',
      riasecEmoji: '🤝',
      scores: {
        mbti: { 'E / I': 78, 'S / N': 74, 'T / F': 80, 'J / P': 72 },
        attachment: { Anxiety: 30, Avoidance: 25 },
        bigfive: { Openness: 86, Conscientiousness: 79, Extraversion: 82, Agreeableness: 88, Neuroticism: 30 }
      }
    });
    results.unshift(...starterResults);

    localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
    localStorage.setItem(LS_RESULTS_KEY, JSON.stringify(results));
  }

  return { emailOrUsername: 'presenter_quizzy', password: 'quizzy123', user: sanitizeUser(presenter) };
}

/**
 * Removes all generated demo profiles (except currently logged-in presenter if active),
 * their quiz results, friendships, and demo chat histories.
 */
export function clearDemoData(keepUserId = null) {
  const users = safeJsonParse(localStorage.getItem(LS_USERS_KEY), []);
  const removedIds = new Set(
    users
      .filter(u => u && String(u.id).startsWith('demo-') && u.id !== keepUserId)
      .map(u => u.id)
  );

  const remainingUsers = users.filter(u => !removedIds.has(u.id));
  localStorage.setItem(LS_USERS_KEY, JSON.stringify(remainingUsers));

  const results = safeJsonParse(localStorage.getItem(LS_RESULTS_KEY), []);
  localStorage.setItem(
    LS_RESULTS_KEY,
    JSON.stringify(results.filter(r => r && !removedIds.has(r.user_id)))
  );

  const friendships = safeJsonParse(localStorage.getItem(LS_FRIENDSHIPS_KEY), []);
  localStorage.setItem(
    LS_FRIENDSHIPS_KEY,
    JSON.stringify(
      friendships.filter(
        f => f && !removedIds.has(f.requester_id) && !removedIds.has(f.addressee_id)
      )
    )
  );

  // Clear local chat history cache as well
  localStorage.removeItem(LS_CHAT_KEY);

  return removedIds.size;
}
