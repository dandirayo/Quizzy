import { findPersonaByUsername, findPersonaByMbti } from '../data/communityPersonas';

function getMbtiGroup(mbti = '') {
  const code = mbti.toUpperCase();
  if (['INTJ', 'INTP', 'ENTJ', 'ENTP'].includes(code)) return 'analyst';
  if (['INFJ', 'INFP', 'ENFJ', 'ENFP'].includes(code)) return 'diplomat';
  if (['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'].includes(code)) return 'sentinel';
  return 'explorer';
}

function pickUnused(candidates, usedTexts) {
  const fresh = candidates.filter(line => !usedTexts.has(line));
  const pool = fresh.length > 0 ? fresh : candidates;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function resolvePersona(username, mbti) {
  return findPersonaByUsername(username) || findPersonaByMbti(mbti);
}

export function getOpeningMessage(persona) {
  if (persona?.opener) return persona.opener;
  return 'Halo, salam kenal ya. Lagi santai nih?';
}

export function getTypingDelayMs(replyText = '') {
  const base = 950;
  const perChar = Math.min(replyText.length * 18, 1450);
  const jitter = Math.floor(Math.random() * 450);
  return base + perChar + jitter;
}

/**
 * Generates a natural, human-feeling Indonesian chat reply based on message intent,
 * persona background (city, occupation, hobbies, MBTI group), and prior conversation history.
 */
export function generateHumanReply({
  userText,
  partnerMbti,
  partnerUsername,
  partnerName,
  isRevealed,
  previousMessages = []
}) {
  const text = (userText || '').trim();
  const lower = text.toLowerCase();
  const persona = resolvePersona(partnerUsername, partnerMbti);
  const mbti = (partnerMbti || persona?.mbti || 'INTJ').toUpperCase();
  const group = getMbtiGroup(mbti);
  const city = persona?.city || 'Jakarta';
  const occupation = persona?.occupation || 'kerja di bidang kreatif';
  const hobby = persona?.hobbies?.[0] || 'ngopi sambil baca buku';
  const firstName = (partnerName || persona?.display_name || 'aku').split(' ')[0];

  const usedTexts = new Set(
    previousMessages.filter(m => m.sender === 'partner').map(m => m.text)
  );

  // 1. Pamit / selesai
  if (/(bye|dadah|pamit|tidur dulu|mau off|duluan ya|sampai ketemu|makasih ya)/.test(lower)) {
    return pickUnused([
      'Oke deh, makasih ya udah nemenin ngobrol. Jangan lupa istirahat!',
      'Siap, senang bisa ngobrol sama kamu tadi. Kapan-kapan sambung lagi ya.',
      'Oke, hati-hati di jalan atau selamat istirahat ya. Sampai ketemu lagi!'
    ], usedTexts);
  }

  // 2. Tanya nama / asal / kerjaan / umur / siapa
  if (/(nama|siapa|kenalan|asal|tinggal|domisili|kota|kerja|kuliah|sibuk apa|profesi)/.test(lower)) {
    if (!isRevealed && /(nama|siapa)/.test(lower)) {
      return pickUnused([
        `Haha tahan dulu dong, kan masih Blind Chat. Kalau udah klik Buka Kartu baru ketahuan. Aku dari ${city} sih, kamu di kota mana?`,
        `Belum boleh sebut nama sebelum sama-sama buka kartu nih. Clue dikit: aku sehari-hari ${occupation.toLowerCase()} di ${city}.`,
        `Nanti pas kita buka kartu langsung kelihatan kok. Sementara panggil aja si ${mbti} dari ${city}, kamu sendiri lagi sibuk apa?`
      ], usedTexts);
    }
    return pickUnused([
      `Aku ${firstName}, tinggal di ${city}. Sehari-hari ${occupation.toLowerCase()}, kalau akhir pekan biasanya ${hobby}. Kamu sendiri di mana?`,
      `Sekarang lagi di ${city}, kesibukan sehari-hari ${occupation.toLowerCase()}. Lumayan padat sih, makanya kadang nyari obrolan santai gini.`,
      `Di ${city} nih. Kalau nggak lagi ngurus kerjaan sebagai ${occupation.toLowerCase()}, aku seringnya ${hobby}. Kamu lagi kuliah atau udah kerja?`
    ], usedTexts);
  }

  // 3. Sapaan & tanya kabar
  if (/^(halo|hai|hi|hey|hello|pagi|siang|sore|malam|p|assalam|yo|woi)\b/.test(lower) || /(apa kabar|gimana kabarnya|lagi ngapain)/.test(lower)) {
    return pickUnused([
      `Hai juga! Alhamdulillah lumayan aman hari ini, cuma agak penat dikit habis beresin kerjaan. Kamu gimana?`,
      `Halo, lagi santai aja nih sambil rebahan. Tumben banget aku nyobain ngobrol random gini, kamu gimana harinya?`,
      `Eh hai! Kabar baik kok, baru aja kelar bikin minum. Kamu lagi istirahat atau lagi gabut nih?`,
      `Halo! Lumayan oke sih hari ini. Lagi nyari teman ngobrol santai aja, kamu lagi di rumah atau masih di luar?`
    ], usedTexts);
  }

  // 4. Bahas MBTI / tes / kepribadian / kuis
  if (/(mbti|intj|intp|entj|entp|infj|infp|enfj|enfp|istj|isfj|estj|esfj|istp|isfp|estp|esfp|kuis|quiz|tes|kepribadian|big five|riasec|attachment)/.test(lower)) {
    return pickUnused([
      `Jujur pas pertama kali dapat ${mbti} aku sempet kaget sih, kok lumayan kena ya deskripsinya. Kamu sendiri hasilnya apa kemarin?`,
      `Menurutku tes kepribadian itu seru buat bahan refleksi, asal nggak dijadiin alasan buat nge-judge orang aja. Kamu paling suka tes yang mana di sini?`,
      `Aku kemarin sempat ngerjain MBTI sama Attachment Style juga. Lumayan bikin sadar pola komunikasi sendiri sih. Hasilmu gimana?`,
      `Kalau di aku, sisi ${mbti}-nya paling kerasa pas lagi ambil keputusan besar. Kamu tipe yang ngikutin logika banget atau lebih ke perasaan?`
    ], usedTexts);
  }

  // 5. Ajakan bandingkan hasil / tambah teman / reveal
  if (/(banding|compare|cocok|kecocokan|reveal|buka kartu|teman|add|profil)/.test(lower)) {
    return pickUnused([
      `Boleh banget! Kalau udah buka kartu nanti tinggal cek profilku terus klik Bandingkan Hasil, penasaran juga skor kita berapa.`,
      `Gas aja, aku nggak masalah kok kalau mau buka kartu sekarang. Biar bisa saling lihat kartu profil juga.`,
      `Iya seru tuh, nanti habis buka kartu add teman aja biar gampang kalau mau ngobrol lagi atau bandingin hasil kuis.`
    ], usedTexts);
  }

  // 6. Hobi, kopi, musik, film, makanan, liburan
  if (/(kopi|teh|makan|lapar|musik|lagu|film|nonton|buku|baca|game|hobi|libur|weekend|jalan|nongkrong)/.test(lower)) {
    return pickUnused([
      `Wah nyambung nih! Aku akhir-akhir ini lagi sering ${hobby}. Kalau kamu lagi keranjingan apa belakangan?`,
      `Serius? Aku juga suka banget tuh kalau lagi pengen lepas penat. Biasanya kamu lebih suka sendirian atau rame-rame?`,
      `Haha selera kita mirip dikit kayaknya. Di ${city} ada beberapa spot enak buat santai, kalau di kotamu biasanya ke mana?`,
      `Boleh tuh rekomen satu dong yang paling kamu suka, siapa tahu cocok juga di aku.`
    ], usedTexts);
  }

  // 7. Curhat / capek / stres / senang / bosan
  if (/(capek|lelah|stres|pusing|sedih|galau|bosan|gabut|burnout|overthinking|senang|happy|seru)/.test(lower)) {
    if (/(capek|lelah|stres|pusing|sedih|galau|burnout|overthinking)/.test(lower)) {
      return pickUnused([
        `Waduh, kedengarannya lagi berat banget ya minggu ini. Mau cerita dikit nggak, atau lebih pengen dialihin ke topik ringan aja?`,
        `Jujur aku ngerti rasanya. Kadang emang butuh jeda sebentar tanpa mikirin target apa-apa. Udah sempet istirahat beneran belum?`,
        `Pelan-pelan aja ya. Kalau lagi penuh gitu biasanya aku tinggal jalan bentar atau dengerin lagu biar kepala agak dingin.`
      ], usedTexts);
    }
    return pickUnused([
      `Ikut senang dengernya! Jarang-jarang kan dapat hari yang rasanya ringan kayak gitu. Ada kejadian seru apa emang?`,
      `Nah itu baru enak. Emang paling mantap kalau mood lagi bagus, ngobrol apa aja jadi ngalir.`
    ], usedTexts);
  }

  // 8. Reaksi singkat / ketawa
  if (/^(wkwk|haha|hehe|iya|bener|betul|anjir|serius|masa|oh|oke|ok|sip|mantap|keren|sama|wah)\b/.test(lower) && text.length < 22) {
    return pickUnused([
      `Wkwk iya kan. Eh btw kamu biasanya kalau akhir pekan lebih milih di rumah atau keluar cari suasana baru?`,
      `Beneran lho. Kamu sendiri tipe orang yang gampang akrab sama orang baru atau butuh waktu dulu?`,
      `Haha nah kan. Btw tadi kamu ke sini gara-gara iseng nyari kuis atau memang pengen nyoba Blind Chat-nya?`
    ], usedTexts);
  }

  // 9. Fallback berdasarkan kelompok MBTI agar suara tetap terasa manusiawi & khas
  const byGroup = {
    analyst: [
      `Menarik juga sudut pandangmu. Kalau dipikir-pikir, aku jarang dengar orang bahas hal itu dari sisi yang kayak tadi.`,
      `Bentar, aku jadi kepikiran. Menurutmu hal kayak gitu lebih karena kebiasaan dari kecil atau lingkungan sekarang sih?`,
      `Masuk akal sih. Aku pribadi biasanya butuh lihat polanya dulu baru bisa yakin, tapi penjelasanmu tadi bikin mikir juga.`
    ],
    diplomat: [
      `Aku suka cara kamu ngelihat hal itu, terasa jujur aja. Emang kerasa beda ya kalau ngobrol sama orang yang mau dengerin.`,
      `Jujur aku relate banget sama yang kamu bilang barusan. Kadang hal kecil kayak gitu justru yang paling membekas.`,
      `Wah iya ya, nggak semua orang sadar soal itu lho. Kamu memang sering merhatiin hal-hal detail kayak gini ya?`
    ],
    sentinel: [
      `Bener banget sih, aku setuju. Hal-hal praktis kayak gitu sering dianggap sepele padahal ngaruh banget ke keseharian.`,
      `Iya ya, masuk akal. Aku biasanya juga pakai cara yang kurang lebih sama biar nggak keteteran.`,
      `Enak nih ngobrolnya nyambung. Kamu biasanya kalau lagi punya rencana besar, lebih suka disiapin dari jauh hari ya?`
    ],
    explorer: [
      `Wkwk valid banget sih itu. Aku juga paling malas kalau terlalu banyak aturan ribet, mending langsung jalan aja.`,
      `Seru juga ya ternyata. Kapan-kapan kalau lagi ada waktu luang, hal apa yang paling pengen kamu coba tapi belum kesampaian?`,
      `Asli, aku sepakat. Kadang hal yang nggak direncanain malah jadi cerita yang paling enak diingat.`
    ]
  };

  return pickUnused(byGroup[group] || byGroup.analyst, usedTexts);
}
