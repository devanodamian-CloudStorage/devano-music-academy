export interface CreatorExperience {
  id: string
  number: string
  eventTitle: string
  description: string
  photoSrc?: string
  photoAlt?: string
  hasPhoto: boolean
}

export const BRAND_IDENTITY = {
  name: 'DEVANO MUSIC ACADEMY',
  founder: 'Devano Damian Herdy',
  tagline: 'Understand Music, Master Your Guitar.',
  brandDescription:
    'An interactive music learning platform designed to help everyone understand music, explore guitar techniques, and discover the beauty of musical theory.',
  heroHeadline: 'DISCOVER THE LANGUAGE OF MUSIC.',
  heroSubheadline: 'Learn Guitar. Understand Music. Create Your Sound.',
  heroDescription:
    'Mulai perjalanan musikmu dari dasar hingga memahami teori musik lebih dalam melalui pembelajaran yang interaktif dan mudah dipahami.',
  footerQuote: '"Music is not only played. It is understood."',
  copyright: 'Copyright © 2026 Devano Damian Herdy. All Rights Reserved.',
}

export const CREATOR_PROFILE = {
  fullName: 'Devano Damian Herdy',
  status: 'Student',
  school: 'SMK Telkom Malang',
  position: 'Founder of Devano Music Academy',
  label: 'Student & Music Enthusiast',
  interests: ['Guitar', 'Music Theory', 'Music Composition', 'Music Education'],
  shortSummary:
    'Siswa SMK Telkom Malang yang mendalami permainan gitar dan teori musik, serta membangun ruang belajar musik digital yang terstruktur dan interaktif.',
  paragraphs: [
    'Devano Damian Herdy merupakan seorang siswa yang memiliki ketertarikan terhadap dunia musik, khususnya permainan gitar dan teori musik.',
    'Baginya, musik bukan hanya tentang memainkan instrumen atau menghafalkan nada, tetapi juga tentang memahami hubungan antara melodi, harmoni, ritme, dan berbagai unsur yang membentuk sebuah karya musik.',
    'Melalui DEVANO MUSIC ACADEMY, Devano ingin membagikan pengetahuan musik kepada masyarakat luas dan menghadirkan pengalaman belajar musik yang lebih mudah dipahami, menarik, serta interaktif.',
  ],
  photos: {
    hero: {
      src: '/images/devano-guitar-stage.jpg',
      alt: 'Devano Damian Herdy tampil memainkan gitar elektrik di panggung Spectashow Moklet',
    },
    profile: {
      src: '/images/devano-bass-formal.jpg',
      alt: 'Devano Damian Herdy bermain instrumen dalam balutan busana formal',
    },
  },
}

export const CREATOR_EXPERIENCES: CreatorExperience[] = [
  {
    id: 'spectashow-moklet-34',
    number: 'EXPERIENCE 01',
    eventTitle: 'SPECTASHOW MOKLET 34',
    description:
      'Pengalaman tampil dalam event Spectashow Moklet angkatan ke-34 sebagai bagian dari perjalanan dan pengembangan pengalaman bermusik.',
    photoSrc: '/images/devano-guitar-stage.jpg',
    photoAlt: 'Dokumentasi penampilan Devano Damian Herdy di Spectashow Moklet 34',
    hasPhoto: true,
  },
  {
    id: 'antareja-season-4',
    number: 'EXPERIENCE 02',
    eventTitle: 'ANTAREJA SEASON 4',
    description:
      'Pengalaman tampil dalam event Antareja Season 4 yang menjadi salah satu bagian dari perjalanan Devano di dunia musik.',
    hasPhoto: false,
  },
]
