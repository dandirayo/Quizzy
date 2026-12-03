import { safeJsonParse, sanitizeUser } from './helpers';
import { hashPassword } from './crypto';
import { COMMUNITY_PERSONAS } from '../data/communityPersonas';

const LS_USERS_KEY = 'quizzy_db_users';
const LS_RESULTS_KEY = 'quizzy_db_quiz_results';
const LS_FRIENDSHIPS_KEY = 'quizzy_db_friendships';
const LS_CHAT_KEY = 'quizzy_db_chat_history';

const RANDOM_FIRST_NAMES = ['Fajar', 'Kirana', 'Taufik', 'Tiara', 'Naila', 'Galih', 'Putri', 'Ardi', 'Cinta', 'Yoga', 'Sinta', 'Dafa'];
const RANDOM_LAST_NAMES = ['Wijaya', 'Santoso', 'Permata', 'Lestari', 'Pradipta', 'Hidayat', 'Setiawan', 'Azzahra', 'Maulana', 'Pramesti'];
const RANDOM_CITIES = ['Jakarta', 'Bandung', 'Yogyakarta', 'Surabaya', 'Semarang', 'Malang', 'Bogor', 'Denpasar', 'Makassar'];
const RANDOM_BIOS = [
  'Suka ngobrol santai soal buku, musik, atau cerita harian.',
  'Lagi nyari referensi minat karier dan hobi baru di akhir pekan.',
  'Sering nongkrong di kedai kopi lokal sambil baca artikel psikologi.',
  'Lebih nyaman dengar cerita orang dulu sebelum banyak bicara.',
  'Senang kenalan sama orang baru yang punya sudut pandang beda.'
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
      scores: { [profile.riasec]: randInt(76, 94) },
      is_public: true,
      taken_at: now
    }
  ];
}

export function countDemoProfiles() {
  const users = safeJsonParse(localStorage.getItem(LS_USERS_KEY), []);
  return users.filter(u => u && String(u.id).startsWith('demo-') && u.username !== 'dandi_demo').length;
}

/**
 * Ensures all 16 community personas (covering all 16 MBTI types) are present in localStorage.
 * Idempotent: only inserts missing personas without duplicating existing users.
 */
export async function ensureCommunityPopulated() {
  const users = safeJsonParse(localStorage.getItem(LS_USERS_KEY), []);
  const results = safeJsonParse(localStorage.getItem(LS_RESULTS_KEY), []);
  const passwordHash = await hashPassword('quizzy123');
  let addedCount = 0;

  for (const preset of COMMUNITY_PERSONAS) {
    const exists = users.some(u => u.id === preset.id || u.username === preset.username);
    if (exists) continue;

    const now = new Date().toISOString();
    users.push({
      id: preset.id,
      username: preset.username,
      display_name: preset.display_name,
      email: preset.email,
      gender: preset.gender,
      city: preset.city,
      password: passwordHash,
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

  if (addedCount > 0) {
    localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
    localStorage.setItem(LS_RESULTS_KEY, JSON.stringify(results));
  }

  return { addedCount, totalDemo: countDemoProfiles() };
}

export const generateDemoCommunity = ensureCommunityPopulated;

/**
 * Generates 1 additional random community profile with randomized quiz results.
 */
export async function generateRandomDemoProfile() {
  const users = safeJsonParse(localStorage.getItem(LS_USERS_KEY), []);
  const results = safeJsonParse(localStorage.getItem(LS_RESULTS_KEY), []);
  const passwordHash = await hashPassword('quizzy123');

  const first = RANDOM_FIRST_NAMES[randInt(0, RANDOM_FIRST_NAMES.length - 1)];
  const last = RANDOM_LAST_NAMES[randInt(0, RANDOM_LAST_NAMES.length - 1)];
  const city = RANDOM_CITIES[randInt(0, RANDOM_CITIES.length - 1)];
  const mbtiChoice = MBTI_POOL[randInt(0, MBTI_POOL.length - 1)];
  const riasecChoice = RIASEC_POOL[randInt(0, RIASEC_POOL.length - 1)];
  const suffix = randInt(10, 99);
  const username = `${first.toLowerCase()}${last.toLowerCase().slice(0, 3)}${suffix}`;
  const id = `demo-rand-${Date.now()}-${suffix}`;
  const gender = randInt(0, 1) === 0 ? 'cewe' : 'cowo';

  const profile = {
    id,
    username,
    display_name: `${first} ${last}`,
    email: `${username}@quizzy.local`,
    gender,
    city,
    bio: `Domisili ${city}. ${RANDOM_BIOS[randInt(0, RANDOM_BIOS.length - 1)]}`,
    mbti: mbtiChoice.code,
    mbtiEmoji: mbtiChoice.emoji,
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Openness & Agreeableness',
    bigfiveEmoji: '🧭',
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
    city: profile.city,
    password: passwordHash,
    avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.username}`,
    bio: profile.bio,
    is_demo: true,
    created_at: now,
    updated_at: now
  };

  users.unshift(userRecord);
  results.unshift(...buildResultsForProfile(profile));

  localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
  localStorage.setItem(LS_RESULTS_KEY, JSON.stringify(results));

  return sanitizeUser(userRecord);
}

/**
 * Ensures a quick local account with starter friends and quiz results exists for fast walkthroughs.
 */
export async function ensurePresenterDemoAccount() {
  await ensureCommunityPopulated();
  const users = safeJsonParse(localStorage.getItem(LS_USERS_KEY), []);
  const results = safeJsonParse(localStorage.getItem(LS_RESULTS_KEY), []);
  const friendships = safeJsonParse(localStorage.getItem(LS_FRIENDSHIPS_KEY), []);
  const presenterId = 'demo-presenter-main';
  let presenter = users.find(u => u.id === presenterId || u.username === 'dandi_demo');

  if (!presenter) {
    const now = new Date().toISOString();
    const passwordHash = await hashPassword('quizzy123');
    presenter = {
      id: presenterId,
      username: 'dandi_demo',
      display_name: 'Dandi Rayo',
      email: 'dandi@quizzy.local',
      gender: 'cowo',
      city: 'Jakarta',
      password: passwordHash,
      avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dandi_demo',
      bio: 'Lagi eksplorasi kuis kepribadian dan kenal teman baru di Quizzy.',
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
      bigfiveEmoji: '🧭',
      riasec: 'Social',
      riasecEmoji: '🤝',
      scores: {
        mbti: { 'E / I': 78, 'S / N': 74, 'T / F': 80, 'J / P': 72 },
        attachment: { Anxiety: 30, Avoidance: 25 },
        bigfive: { Openness: 86, Conscientiousness: 79, Extraversion: 82, Agreeableness: 88, Neuroticism: 30 }
      }
    });
    results.unshift(...starterResults);

    // Connect 3 starter friends so Friends tab is immediately populated
    const starterFriendIds = ['demo-nadia-intj', 'demo-raka-enfp', 'demo-alya-infj'];
    for (const fid of starterFriendIds) {
      const already = friendships.some(
        f => (f.requester_id === presenterId && f.addressee_id === fid) || (f.requester_id === fid && f.addressee_id === presenterId)
      );
      if (!already) {
        friendships.push({
          id: `friendship-starter-${fid}`,
          requester_id: presenterId,
          addressee_id: fid,
          status: 'accepted',
          created_at: now,
          updated_at: now
        });
      }
    }

    localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
    localStorage.setItem(LS_RESULTS_KEY, JSON.stringify(results));
    localStorage.setItem(LS_FRIENDSHIPS_KEY, JSON.stringify(friendships));
  }

  return { emailOrUsername: 'dandi_demo', password: 'quizzy123', user: sanitizeUser(presenter) };
}

export function clearDemoData(keepUserId = null) {
  const users = safeJsonParse(localStorage.getItem(LS_USERS_KEY), []);
  const removedIds = new Set(
    users
      .filter(u => u && String(u.id).startsWith('demo-') && u.id !== keepUserId)
      .map(u => u.id)
  );

  localStorage.setItem(
    LS_USERS_KEY,
    JSON.stringify(users.filter(u => !removedIds.has(u.id)))
  );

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

  localStorage.removeItem(LS_CHAT_KEY);
  return removedIds.size;
}
