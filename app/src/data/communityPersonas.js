/**
 * 16 profil anggota komunitas Indonesia yang mewakili seluruh 16 tipe MBTI.
 * Digunakan saat aplikasi berjalan dalam mode penyimpanan lokal (browser)
 * agar fitur eksplorasi teman, perbandingan kecocokan, dan Blind Chat langsung hidup.
 */
export const COMMUNITY_PERSONAS = [
  {
    id: 'demo-nadia-intj',
    username: 'nadiaksm',
    display_name: 'Nadia Kusuma',
    email: 'nadia@quizzy.local',
    gender: 'cewe',
    city: 'Bandung',
    occupation: 'Product Strategist',
    hobbies: ['membaca buku psikologi', 'kopi manual brew', 'merancang sistem kerja'],
    bio: 'Tinggal di Bandung. Suka baca buku perilaku manusia, nyeduh V60 pagi-pagi, dan diskusi rencana jangka panjang.',
    mbti: 'INTJ',
    mbtiEmoji: '🏛️',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Openness & Conscientiousness',
    bigfiveEmoji: '🧭',
    riasec: 'Investigative',
    riasecEmoji: '🔬',
    scores: {
      mbti: { 'E / I': 78, 'S / N': 84, 'T / F': 76, 'J / P': 82 },
      attachment: { Anxiety: 26, Avoidance: 34 },
      bigfive: { Openness: 88, Conscientiousness: 85, Extraversion: 36, Agreeableness: 64, Neuroticism: 31 }
    },
    opener: 'Halo, kebetulan banget dapet match. Lagi santai atau lagi nyambi kerja nih?'
  },
  {
    id: 'demo-ilham-intp',
    username: 'ilhamfz',
    display_name: 'Ilham Fauzi',
    email: 'ilham@quizzy.local',
    gender: 'cowo',
    city: 'Yogyakarta',
    occupation: 'Peneliti Data',
    hobbies: ['nonton dokumenter', 'catur online', 'ngulik topik random tengah malam'],
    bio: 'Anak Jogja yang gampang kepo sama hal-hal aneh. Bisa tahan ngobrol 2 jam bahas teori film atau cara kerja otak.',
    mbti: 'INTP',
    mbtiEmoji: '🔬',
    attachment: 'Dismissive-Avoidant',
    attachmentEmoji: '🧊',
    bigfive: 'Openness',
    bigfiveEmoji: '📚',
    riasec: 'Investigative',
    riasecEmoji: '🔬',
    scores: {
      mbti: { 'E / I': 82, 'S / N': 87, 'T / F': 80, 'J / P': 74 },
      attachment: { Anxiety: 28, Avoidance: 61 },
      bigfive: { Openness: 93, Conscientiousness: 56, Extraversion: 32, Agreeableness: 61, Neuroticism: 39 }
    },
    opener: 'Eh hai. Baru nyoba fitur ini juga ya? Tadi pilih filter MBTI atau acak aja?'
  },
  {
    id: 'demo-reza-entj',
    username: 'rezagnw',
    display_name: 'Reza Gunawan',
    email: 'reza@quizzy.local',
    gender: 'cowo',
    city: 'Jakarta Selatan',
    occupation: 'Operations Lead',
    hobbies: ['lari pagi di GBK', 'podcast bisnis', 'masak steak akhir pekan'],
    bio: 'Kerja di bidang operasional, akhir pekan biasanya lari pagi di GBK. Suka ngobrol sama orang yang punya target jelas.',
    mbti: 'ENTJ',
    mbtiEmoji: '👑',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Conscientiousness & Extraversion',
    bigfiveEmoji: '📊',
    riasec: 'Enterprising',
    riasecEmoji: '💼',
    scores: {
      mbti: { 'E / I': 81, 'S / N': 75, 'T / F': 85, 'J / P': 88 },
      attachment: { Anxiety: 22, Avoidance: 38 },
      bigfive: { Openness: 76, Conscientiousness: 92, Extraversion: 84, Agreeableness: 59, Neuroticism: 25 }
    },
    opener: 'Halo! Langsung aja nih, kamu biasanya ngisi waktu luang buat ngapain?'
  },
  {
    id: 'demo-bagas-entp',
    username: 'bagasmhd',
    display_name: 'Bagas Mahendra',
    email: 'bagas@quizzy.local',
    gender: 'cowo',
    city: 'Tangerang',
    occupation: 'Product Designer',
    hobbies: ['debat santai soal film', 'main board game', 'coba kedai kopi baru'],
    bio: 'Desainer produk yang doyan tukar pikiran. Kalau ngobrol sama aku, siap-siap bahas topik random dari film sampai desain kota.',
    mbti: 'ENTP',
    mbtiEmoji: '💡',
    attachment: 'Dismissive-Avoidant',
    attachmentEmoji: '🧊',
    bigfive: 'Openness',
    bigfiveEmoji: '🚀',
    riasec: 'Enterprising',
    riasecEmoji: '💼',
    scores: {
      mbti: { 'E / I': 77, 'S / N': 88, 'T / F': 79, 'J / P': 83 },
      attachment: { Anxiety: 27, Avoidance: 58 },
      bigfive: { Openness: 91, Conscientiousness: 52, Extraversion: 79, Agreeableness: 58, Neuroticism: 36 }
    },
    opener: 'Yo halo! Menurut kamu tes MBTI itu beneran akurat atau cuma efek Barnum doang? wkwk'
  },
  {
    id: 'demo-alya-infj',
    username: 'alyarhm',
    display_name: 'Alya Rahma',
    email: 'alya@quizzy.local',
    gender: 'cewe',
    city: 'Bogor',
    occupation: 'Penulis & Editor',
    hobbies: ['menulis jurnal harian', 'jalan sore setelah hujan', 'dengar musik akustik'],
    bio: 'Penulis lepas di Bogor. Lebih nyaman ngobrol berdua soal hal-hal yang bermakna ketimbang basa-basi ramai.',
    mbti: 'INFJ',
    mbtiEmoji: '🦉',
    attachment: 'Anxious-Preoccupied',
    attachmentEmoji: '💗',
    bigfive: 'Agreeableness & Openness',
    bigfiveEmoji: '🌿',
    riasec: 'Social',
    riasecEmoji: '🤝',
    scores: {
      mbti: { 'E / I': 73, 'S / N': 86, 'T / F': 82, 'J / P': 69 },
      attachment: { Anxiety: 61, Avoidance: 29 },
      bigfive: { Openness: 86, Conscientiousness: 74, Extraversion: 42, Agreeableness: 90, Neuroticism: 53 }
    },
    opener: 'Hai, salam kenal ya. Hari ini gimana, lagi capek atau lumayan tenang?'
  },
  {
    id: 'demo-laras-infp',
    username: 'laraspsp',
    display_name: 'Laras Puspita',
    email: 'laras@quizzy.local',
    gender: 'cewe',
    city: 'Malang',
    occupation: 'Ilustrator',
    hobbies: ['gambar cat air', 'koleksi playlist indie', 'nonton film Ghibli'],
    bio: 'Ilustrator di Malang. Suka suasana tenang, hujan sore, dan cerita-cerita kecil yang sering dilewatkan orang.',
    mbti: 'INFP',
    mbtiEmoji: '🌸',
    attachment: 'Anxious-Preoccupied',
    attachmentEmoji: '💗',
    bigfive: 'Openness & Agreeableness',
    bigfiveEmoji: '🎨',
    riasec: 'Artistic',
    riasecEmoji: '🎨',
    scores: {
      mbti: { 'E / I': 80, 'S / N': 84, 'T / F': 85, 'J / P': 76 },
      attachment: { Anxiety: 58, Avoidance: 33 },
      bigfive: { Openness: 92, Conscientiousness: 55, Extraversion: 35, Agreeableness: 88, Neuroticism: 57 }
    },
    opener: 'Halo... agak canggung dikit mulai duluan, tapi salam kenal ya! Lagi dengerin lagu apa akhir-akhir ini?'
  },
  {
    id: 'demo-tari-enfj',
    username: 'tariwln',
    display_name: 'Tari Wulandari',
    email: 'tari@quizzy.local',
    gender: 'cewe',
    city: 'Surabaya',
    occupation: 'Community Manager',
    hobbies: ['ikut kelas yoga', 'mengatur acara komunitas', 'kulineran malam'],
    bio: 'Suka kenalan sama orang baru dan dengar cerita hidup yang beda-beda. Di Surabaya, sering nongkrong di ruang baca.',
    mbti: 'ENFJ',
    mbtiEmoji: '🌟',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Agreeableness & Extraversion',
    bigfiveEmoji: '🤝',
    riasec: 'Social',
    riasecEmoji: '🤝',
    scores: {
      mbti: { 'E / I': 83, 'S / N': 74, 'T / F': 84, 'J / P': 79 },
      attachment: { Anxiety: 34, Avoidance: 21 },
      bigfive: { Openness: 81, Conscientiousness: 80, Extraversion: 87, Agreeableness: 91, Neuroticism: 32 }
    },
    opener: 'Haii! Senang banget akhirnya ketemu lawan ngobrol. Kamu baru pertama kali coba Blind Chat atau udah sering?'
  },
  {
    id: 'demo-raka-enfp',
    username: 'rakaprtm',
    display_name: 'Raka Pratama',
    email: 'raka@quizzy.local',
    gender: 'cowo',
    city: 'Depok',
    occupation: 'Content Producer',
    hobbies: ['main gitar akustik', 'nonton konser', 'bikin proyek kreatif dadakan'],
    bio: 'Kepala penuh ide, kadang keteteran eksekusi. Suka musik lokal, ngobrol ngalor-ngidul, dan jalan tanpa itinerary.',
    mbti: 'ENFP',
    mbtiEmoji: '✨',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Openness & Extraversion',
    bigfiveEmoji: '🎸',
    riasec: 'Artistic',
    riasecEmoji: '🎨',
    scores: {
      mbti: { 'E / I': 85, 'S / N': 80, 'T / F': 74, 'J / P': 79 },
      attachment: { Anxiety: 41, Avoidance: 24 },
      bigfive: { Openness: 92, Conscientiousness: 57, Extraversion: 86, Agreeableness: 82, Neuroticism: 43 }
    },
    opener: 'Halooo! Seru banget konsepnya ngobrol tanpa tahu nama dulu gini. Kamu tim kopi atau tim teh?'
  },
  {
    id: 'demo-farhan-istj',
    username: 'farhanhkm',
    display_name: 'Farhan Hakim',
    email: 'farhan@quizzy.local',
    gender: 'cowo',
    city: 'Semarang',
    occupation: 'Analis Keuangan',
    hobbies: ['badminton mingguan', 'merapikan catatan keuangan', 'nonton sejarah'],
    bio: 'Lebih suka hal yang jelas dan terjadwal. Di luar jam kantor biasanya main badminton atau baca buku sejarah.',
    mbti: 'ISTJ',
    mbtiEmoji: '📋',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Conscientiousness',
    bigfiveEmoji: '📐',
    riasec: 'Conventional',
    riasecEmoji: '📋',
    scores: {
      mbti: { 'E / I': 74, 'S / N': 81, 'T / F': 78, 'J / P': 89 },
      attachment: { Anxiety: 25, Avoidance: 36 },
      bigfive: { Openness: 54, Conscientiousness: 94, Extraversion: 38, Agreeableness: 71, Neuroticism: 28 }
    },
    opener: 'Halo, salam kenal. Tadi sempat ngerjain kuis apa saja di Quizzy?'
  },
  {
    id: 'demo-salsa-isfj',
    username: 'salsaokt',
    display_name: 'Salsa Oktaviani',
    email: 'salsa@quizzy.local',
    gender: 'cewe',
    city: 'Bekasi',
    occupation: 'Perawat & Edukator Kesehatan',
    hobbies: ['bikin kue akhir pekan', 'merawat tanaman rumah', 'nonton drama keluarga'],
    bio: 'Suka bikin kue kalau lagi libur shift. Teman-teman bilang aku paling ingat detail kecil soal orang lain.',
    mbti: 'ISFJ',
    mbtiEmoji: '🛡️',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Conscientiousness & Agreeableness',
    bigfiveEmoji: '🧁',
    riasec: 'Conventional',
    riasecEmoji: '📋',
    scores: {
      mbti: { 'E / I': 70, 'S / N': 76, 'T / F': 83, 'J / P': 86 },
      attachment: { Anxiety: 34, Avoidance: 27 },
      bigfive: { Openness: 62, Conscientiousness: 91, Extraversion: 45, Agreeableness: 89, Neuroticism: 37 }
    },
    opener: 'Hai, salam kenal ya. Semoga harimu lancar hari ini. Lagi istirahat nih?'
  },
  {
    id: 'demo-bima-estj',
    username: 'bimanug',
    display_name: 'Bima Nugroho',
    email: 'bima@quizzy.local',
    gender: 'cowo',
    city: 'Jakarta Pusat',
    occupation: 'Project Manager',
    hobbies: ['bersepeda akhir pekan', 'kuliner nasi padang', 'nonton bola'],
    bio: 'Terbiasa megang jadwal proyek, tapi kalau udah akhir pekan paling gampang diajak cari makan enak.',
    mbti: 'ESTJ',
    mbtiEmoji: '📊',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Conscientiousness & Extraversion',
    bigfiveEmoji: '⚙️',
    riasec: 'Enterprising',
    riasecEmoji: '💼',
    scores: {
      mbti: { 'E / I': 79, 'S / N': 80, 'T / F': 82, 'J / P': 88 },
      attachment: { Anxiety: 24, Avoidance: 35 },
      bigfive: { Openness: 58, Conscientiousness: 93, Extraversion: 81, Agreeableness: 65, Neuroticism: 26 }
    },
    opener: 'Halo! Baru selesai kerjaan atau lagi nyari selingan bentar nih?'
  },
  {
    id: 'demo-dina-esfj',
    username: 'dinakrt',
    display_name: 'Dina Kartika',
    email: 'dina@quizzy.local',
    gender: 'cewe',
    city: 'Denpasar',
    occupation: 'HR People Partner',
    hobbies: ['masak bareng teman', 'jalan ke pantai sore', 'tukar rekomendasi film'],
    bio: 'Kerja di bidang HR, jadi memang doyan ngobrol dan dengerin cerita orang. Paling nggak bisa lihat grup sepi.',
    mbti: 'ESFJ',
    mbtiEmoji: '🤝',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Agreeableness & Extraversion',
    bigfiveEmoji: '☀️',
    riasec: 'Social',
    riasecEmoji: '🤝',
    scores: {
      mbti: { 'E / I': 84, 'S / N': 73, 'T / F': 86, 'J / P': 81 },
      attachment: { Anxiety: 36, Avoidance: 22 },
      bigfive: { Openness: 66, Conscientiousness: 84, Extraversion: 85, Agreeableness: 93, Neuroticism: 34 }
    },
    opener: 'Hai salam kenal! Eh kamu udah makan belum? Aku baru aja kelar bikin teh nih.'
  },
  {
    id: 'demo-gilang-istp',
    username: 'gilangrmd',
    display_name: 'Gilang Ramadhan',
    email: 'gilang@quizzy.local',
    gender: 'cowo',
    city: 'Bandung',
    occupation: 'Mechanical Engineer',
    hobbies: ['motoran pagi ke Lembang', 'rakit keyboard mekanikal', 'fotografi analog'],
    bio: 'Jarang banyak omong di awal, tapi kalau sudah bahas hobi teknis atau motoran bisa panjang.',
    mbti: 'ISTP',
    mbtiEmoji: '🔧',
    attachment: 'Dismissive-Avoidant',
    attachmentEmoji: '🧊',
    bigfive: 'Openness',
    bigfiveEmoji: '🛠️',
    riasec: 'Realistic',
    riasecEmoji: '🛠️',
    scores: {
      mbti: { 'E / I': 79, 'S / N': 78, 'T / F': 81, 'J / P': 76 },
      attachment: { Anxiety: 22, Avoidance: 63 },
      bigfive: { Openness: 74, Conscientiousness: 67, Extraversion: 34, Agreeableness: 60, Neuroticism: 29 }
    },
    opener: 'Halo. Kebetulan lagi gabut terus nyoba ini. Kamu lagi sibuk nggak?'
  },
  {
    id: 'demo-mila-isfp',
    username: 'milaang',
    display_name: 'Mila Anggraini',
    email: 'mila@quizzy.local',
    gender: 'cewe',
    city: 'Solo',
    occupation: 'Desainer Grafis',
    hobbies: ['foto jalanan sore', 'bikin keramik', 'dengerin city pop'],
    bio: 'Tinggal di Solo. Suka hal-hal visual yang tenang, tempat makan rumahan, dan obrolan yang nggak buru-buru.',
    mbti: 'ISFP',
    mbtiEmoji: '🎨',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Openness & Agreeableness',
    bigfiveEmoji: '🎞️',
    riasec: 'Artistic',
    riasecEmoji: '🎨',
    scores: {
      mbti: { 'E / I': 75, 'S / N': 74, 'T / F': 80, 'J / P': 78 },
      attachment: { Anxiety: 38, Avoidance: 35 },
      bigfive: { Openness: 87, Conscientiousness: 61, Extraversion: 41, Agreeableness: 84, Neuroticism: 42 }
    },
    opener: 'Hai, salam kenal ya. Suka tempat yang ramai atau lebih betah di pojokan kafe yang sepi?'
  },
  {
    id: 'demo-dimas-estp',
    username: 'dimasspt',
    display_name: 'Dimas Saputra',
    email: 'dimas@quizzy.local',
    gender: 'cowo',
    city: 'Jakarta Barat',
    occupation: 'Event Coordinator',
    hobbies: ['futsal malam', 'fotografi jalanan', 'nyoba jajanan viral'],
    bio: 'Tim langsung jalan daripada kebanyakan wacana. Hobi futsal, foto jalanan, dan nyari tempat makan baru.',
    mbti: 'ESTP',
    mbtiEmoji: '⚡',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Extraversion',
    bigfiveEmoji: '🏃',
    riasec: 'Realistic',
    riasecEmoji: '🛠️',
    scores: {
      mbti: { 'E / I': 89, 'S / N': 77, 'T / F': 71, 'J / P': 77 },
      attachment: { Anxiety: 24, Avoidance: 38 },
      bigfive: { Openness: 72, Conscientiousness: 62, Extraversion: 92, Agreeableness: 68, Neuroticism: 27 }
    },
    opener: 'Woi halo! Lagi mager apa lagi di luar nih? Aku baru beres ngopi.'
  },
  {
    id: 'demo-keisha-esfp',
    username: 'keishaptr',
    display_name: 'Keisha Putri',
    email: 'keisha@quizzy.local',
    gender: 'cewe',
    city: 'Medan',
    occupation: 'Host & Kreator Konten',
    hobbies: ['karaoke bareng teman', 'kulineran pedas', 'traveling dadakan'],
    bio: 'Energi penuh kalau udah ketemu orang seru. Paling suka kulineran malam dan cerita kejadian lucu sehari-hari.',
    mbti: 'ESFP',
    mbtiEmoji: '🎉',
    attachment: 'Secure Attachment',
    attachmentEmoji: '💚',
    bigfive: 'Extraversion & Agreeableness',
    bigfiveEmoji: '🎤',
    riasec: 'Artistic',
    riasecEmoji: '🎨',
    scores: {
      mbti: { 'E / I': 91, 'S / N': 75, 'T / F': 79, 'J / P': 84 },
      attachment: { Anxiety: 37, Avoidance: 23 },
      bigfive: { Openness: 78, Conscientiousness: 58, Extraversion: 94, Agreeableness: 86, Neuroticism: 36 }
    },
    opener: 'Haiii! Eh seru juga ya ketemu random gini. Kasih satu rekomendasi film atau makanan enak dong!'
  }
];

export function findPersonaByUsername(username) {
  if (!username) return null;
  const target = username.toLowerCase().replace(/^@/, '');
  return COMMUNITY_PERSONAS.find(p => p.username.toLowerCase() === target) || null;
}

export function findPersonaByMbti(mbti) {
  if (!mbti || mbti === 'ANY') {
    return COMMUNITY_PERSONAS[Math.floor(Math.random() * COMMUNITY_PERSONAS.length)];
  }
  const exact = COMMUNITY_PERSONAS.find(p => p.mbti === mbti);
  return exact || COMMUNITY_PERSONAS[Math.floor(Math.random() * COMMUNITY_PERSONAS.length)];
}
