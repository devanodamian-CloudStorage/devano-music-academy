// Centralized Brand, Creator & Contact Configuration for DEVANO MUSIC SPACE

export const SITE_BRAND = {
  name: 'DEVANO MUSIC SPACE',
  shortName: 'DEVANO MUSIC SPACE',
  tagline: 'Learn Music. Share Knowledge. Create Your Sound.',
  values: ['LEARN MUSIC.', 'SHARE KNOWLEDGE.', 'GROW TOGETHER.'],
  heroHeadline: 'Discover the Art of Music.',
  heroSupportingText:
    'Explore music theory, learn guitar, understand musical techniques, and share your questions in a space created for music enthusiasts.',
  description:
    'Platform edukasi dan konsultasi musik personal oleh Devano Damian Herdy untuk belajar gitar, memahami teori musik, mengeksplorasi chord & scale, membaca artikel musik, dan berdiskusi langsung.',
  footerQuote: '"Music is not only played. It is understood."',
  copyright: 'Copyright © 2026 Devano Damian Herdy. All Rights Reserved.',
} as const

export const CREATOR_INFO = {
  fullName: 'Devano Damian Herdy',
  role: 'Student · Musician · Music Enthusiast',
  founderTitle: 'Founder of Devano Music Space',
  school: 'SMK Telkom Malang',
  className: 'Kelas X TKJ 2',
  interests: [
    'Guitar',
    'Music Theory',
    'Musical Instruments',
    'Music Arrangement',
    'Music Education',
    'Live Performance',
  ],
  experiences: [
    {
      id: 'spectashow-moklet-34',
      code: 'EXPERIENCE 01',
      title: 'Spectashow Moklet ke-34',
      shortTitle: 'Spectashow Moklet 34',
      context: 'SMK Telkom Malang',
      description:
        'Pengalaman tampil dalam event Spectashow Moklet ke-34 sebagai bagian dari perjalanan dan pengembangan pengalaman bermusik Devano.',
      photoSrc: '/images/devano-guitar-stage.jpg',
      photoAlt: 'Devano Damian Herdy tampil di panggung Spectashow Moklet 34',
    },
    {
      id: 'antareja-season-4',
      code: 'EXPERIENCE 02',
      title: 'Antareja Season 4',
      shortTitle: 'Antareja Season 4',
      context: 'Performance Experience',
      description:
        'Pengalaman tampil dalam event Antareja Season 4 yang menjadi salah satu bagian penting dari perjalanan musikal Devano.',
      photoSrc: '',
      photoAlt: 'Dokumentasi Antareja Season 4',
    },
  ],
  biographyParagraphs: [
    'Devano Damian Herdy adalah seorang pelajar di SMK Telkom Malang (Kelas X TKJ 2) yang memiliki ketertarikan besar terhadap dunia musik, khususnya permainan gitar dan eksplorasi berbagai instrumen musik.',
    'Baginya, musik bukan hanya sekadar memainkan nada atau menghafal bentuk jari di fretboard, melainkan memahami bagaimana melodi, harmoni, ritme, dan dinamika saling terhubung untuk melahirkan ekspresi.',
    'Berbekal pengalaman tampil di acara seperti Spectashow Moklet ke-34 dan Antareja Season 4, Devano membangun DEVANO MUSIC SPACE sebagai ruang edukasi, berbagi pengetahuan musik, serta tempat berdiskusi dan berkonsultasi bagi siapa saja yang ingin bertumbuh bersama dalam musik.',
  ],
  creativePhilosophy:
    'Mempelajari musik seharusnya terasa ramah, terstruktur, dan terbuka untuk ditanyakan. Setiap pertanyaan tentang nada, chord, atau teknik adalah langkah nyata menuju pemahaman musikal yang lebih matang.',
  motivation:
    'Menghadirkan ruang belajar musik digital di mana pemula hingga pelajar musik dapat memahami teori dan gitar dengan bahasa yang mudah dipahami, sekaligus memiliki akses langsung untuk berdiskusi dan bertumbuh bersama.',
  photos: {
    stage: '/images/devano-guitar-stage.jpg',
    portrait: '/images/devano-bass-formal.jpg',
  },
} as const

/**
 * CENTRALIZED CONTACT CONFIGURATION
 * Edit social links / email here when ready. Do not invent handles or emails.
 */
export const CONTACT_CONFIG = {
  ownerName: 'Devano Damian Herdy',
  whatsappNumber: '628819685062',
  whatsappDisplay: '+62 881-9685-062',
  whatsappBaseUrl: 'https://wa.me/628819685062',
  instagram: {
    label: 'Instagram',
    url: '', // Isi URL lengkap jika sudah siap, misal: 'https://instagram.com/username'
    display: '',
    placeholder: 'Belum dikonfigurasi — dapat diisi di src/config/siteConfig.ts',
  },
  email: {
    label: 'Email',
    address: '', // Isi alamat email resmi jika sudah siap
    placeholder: 'Belum dikonfigurasi — dapat diisi di src/config/siteConfig.ts',
  },
  otherSocial: {
    label: 'YouTube / TikTok / Media Lain',
    url: '', // Isi URL lengkap jika sudah siap
    display: '',
    placeholder: 'Belum dikonfigurasi — dapat diisi di src/config/siteConfig.ts',
  },
} as const

export const ASK_CATEGORIES = [
  'Guitar',
  'Music Theory',
  'Chords and Progressions',
  'Playing Techniques',
  'Music Arrangement',
  'Music Experience',
  'Other',
] as const

export const CONSULTATION_TOPICS = [
  'Guitar Consultation',
  'Music Theory Consultation',
  'Chord and Progression Discussion',
  'Playing Technique Discussion',
  'Music Learning Guidance',
  'Music Arrangement Discussion',
] as const

export const EXPERIENCE_LEVELS = ['Beginner', 'Intermediate', 'Advanced'] as const

export function buildAskDevanoWhatsAppUrl(params: {
  visitorName: string
  category: string
  question: string
}): string {
  const message = [
    'Halo Devano!',
    '',
    'Saya ingin bertanya tentang musik.',
    '',
    `Nama: ${params.visitorName.trim()}`,
    '',
    `Kategori: ${params.category}`,
    '',
    'Pertanyaan:',
    params.question.trim(),
    '',
    'Saya menemukan website Devano Music Space dan ingin berdiskusi lebih lanjut.',
    '',
    'Thank you!',
  ].join('\n')

  return `${CONTACT_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`
}

export function buildConsultationWhatsAppUrl(params: {
  fullName: string
  topic: string
  experienceLevel: string
  needsDescription: string
  preferredDate: string
  preferredTime: string
}): string {
  const message = [
    'Halo Devano!',
    '',
    'Saya ingin mengajukan permintaan konsultasi musik melalui Devano Music Space.',
    '',
    `Nama Lengkap: ${params.fullName.trim()}`,
    `Topik Konsultasi: ${params.topic}`,
    `Level Pengalaman Musik: ${params.experienceLevel}`,
    `Preferensi Tanggal: ${params.preferredDate}`,
    `Preferensi Waktu: ${params.preferredTime}`,
    '',
    'Deskripsi Kebutuhan Konsultasi:',
    params.needsDescription.trim(),
    '',
    'Mohon konfirmasinya apakah jadwal tersebut memungkinkan. Terima kasih!',
  ].join('\n')

  return `${CONTACT_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`
}
