import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Compass,
  Guitar,
  Layers,
  Music,
  Sliders,
  Sparkles,
} from 'lucide-react'
import { BRAND_IDENTITY, CREATOR_PROFILE } from '../data/brand'
import { SoundWaveDivider } from '../components/MusicVisuals'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export const HomePage: React.FC = () => {
  const pillars = [
    {
      number: '01',
      title: 'Structured Learning',
      description: 'Materi disusun dari dasar hingga lanjutan.',
      detail: 'Lima modul gitar dan enam modul teori musik yang mengalir berurutan tanpa membuat pemula kewalahan.',
      icon: Layers,
    },
    {
      number: '02',
      title: 'Interactive Experience',
      description: 'Belajar melalui alat musik digital dan simulasi interaktif.',
      detail: 'Fretboard interaktif bersuara nyata, Chord & Scale Explorer, Metronome studio, dan sistem kuis otomatis.',
      icon: Sliders,
    },
    {
      number: '03',
      title: 'Easy to Understand',
      description: 'Penjelasan teori musik menggunakan bahasa yang mudah dipahami.',
      detail: 'Konsep musik dijelaskan dalam bahasa Indonesia yang jernih sambil menjaga istilah musik profesional.',
      icon: BookOpen,
    },
  ]

  const journeyStages = [
    {
      stage: '01 · BEGINNER',
      title: 'Beginner',
      subtitle: 'Fondasi Instrumen & Nada',
      points: [
        'Anatomi gitar, Standard Tuning (E-A-D-G-B-E), dan postur bermain',
        'Open chords utama (C, D, E, G, A, Am, Em, Dm) & strumming dasar',
        'Pengenalan 12 nada, Natural Notes, Sharp (#), Flat (b), dan notasi dasar',
      ],
      ctaLabel: 'Mulai Modul Pemula',
      to: '/guitar?module=module-01',
    },
    {
      stage: '02 · INTERMEDIATE',
      title: 'Intermediate',
      subtitle: 'Ekspresi Teknik & Harmoni',
      points: [
        'Barre chords, Seventh chords (Maj7, Dom7, Min7), dan Suspended chords',
        'Alternate picking, Fingerstyle, Hammer-on, Pull-off, Bend, & Vibrato',
        'Major/Minor/Pentatonic/Blues Scales, Diatonic Chords, & Circle of Fifths',
      ],
      ctaLabel: 'Eksplorasi Teknik & Scale',
      to: '/theory?module=theory-03',
    },
    {
      stage: '03 · ADVANCED',
      title: 'Advanced',
      subtitle: 'Aransemen, Improvisasi & Komposisi',
      points: [
        'Modal Scales (Ionian–Locrian), Chord Inversions & Extensions (9th–13th)',
        'Harmonic Function, Modulasi, dan Analisis Progresi Lagu',
        'Improvisation, Musical Arrangement, Songwriting & Composition',
      ],
      ctaLabel: 'Masuki Teori Lanjutan',
      to: '/theory?module=theory-06',
    },
  ]

  const featuredLessons = [
    {
      tag: 'GUITAR ACADEMY',
      title: 'Guitar Chords & Finger Position Diagrams',
      description:
        'Pelajari Major, Minor, Seventh, Suspended, hingga Barre Chords lengkap dengan diagram jari interaktif dan audio strum.',
      image: '/images/studio-guitar.jpg',
      alt: 'Close-up leher gitar di studio rekaman dengan pencahayaan hangat',
      to: '/guitar?module=module-03',
    },
    {
      tag: 'MUSIC THEORY',
      title: 'Scales, Harmony & Circle of Fifths',
      description:
        'Pahami bagaimana 12 nada membentuk Major Scale, Pentatonic, Diatonic Chords, hingga komposisi musik utuh.',
      image: '/images/studio-theory.jpg',
      alt: 'Gitar akustik dan partitur notasi musik di meja studio gelap',
      to: '/theory?module=theory-05',
    },
    {
      tag: 'INTERACTIVE STUDIO',
      title: 'Interactive Fretboard, Chord & Scale Tools',
      description:
        'Klik fret mana saja dari 6 senar × 15 fret untuk mendengar bunyi asli, melihat interval tuning, dan memvisualisasikan scale.',
      image: null,
      alt: '',
      to: '/tools?tab=fretboard',
    },
  ]

  return (
    <div className="overflow-hidden">
      {/* HERO SECTION (Asymmetrical Dark Luxury Studio) */}
      <section className="relative studio-grid-bg border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[#D6A85F]/10 blur-[140px]"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D6A85F]/35 bg-[#171717] px-4 py-1.5 text-xs font-medium tracking-[0.16em] text-[#D6A85F]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{BRAND_IDENTITY.name}</span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.08}
              className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              {BRAND_IDENTITY.heroHeadline}
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.16}
              className="font-editorial text-2xl italic text-[#D6A85F] sm:text-3xl"
            >
              {BRAND_IDENTITY.heroSubheadline}
            </motion.p>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.24}
              className="max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
            >
              {BRAND_IDENTITY.heroDescription}
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.3}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                to="/guitar"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#D6A85F] px-7 py-3.5 text-sm font-bold tracking-wider text-[#090909] transition duration-300 hover:bg-[#e3ba78] hover:shadow-lg hover:shadow-[#D6A85F]/20"
              >
                START LEARNING
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/theory"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#171717] px-7 py-3.5 text-sm font-semibold tracking-wider text-white transition duration-300 hover:border-[#D6A85F] hover:text-[#D6A85F]"
              >
                EXPLORE MUSIC THEORY
              </Link>
            </motion.div>

            {/* Editorial Studio Metadata Bar */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.38}
              className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-6"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                  Tagline
                </p>
                <p className="text-sm font-medium text-white">
                  “{BRAND_IDENTITY.tagline}”
                </p>
              </div>
              <div className="hidden h-8 w-px bg-white/10 sm:block" />
              <SoundWaveDivider />
            </motion.div>
          </div>

          {/* Right Asymmetrical Visual Portrait of Founder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md">
              {/* Decorative offset frame */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl border border-[#D6A85F]/35 bg-[#171717]/40"
              />
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#171717] shadow-2xl">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={CREATOR_PROFILE.photos.hero.src}
                    alt={CREATOR_PROFILE.photos.hero.alt}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090909] via-[#090909]/85 to-transparent p-6 pt-16">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
                        Founder &amp; Creator
                      </span>
                      <p className="font-display text-xl font-bold text-white">
                        {CREATOR_PROFILE.fullName}
                      </p>
                      <p className="text-xs text-[#A1A1AA]">
                        {CREATOR_PROFILE.school} · {CREATOR_PROFILE.label}
                      </p>
                    </div>
                    <Link
                      to="/about"
                      className="shrink-0 rounded-full border border-[#D6A85F]/40 bg-[#090909]/80 px-3.5 py-1.5 text-xs font-medium text-[#D6A85F] transition hover:bg-[#D6A85F] hover:text-[#090909]"
                    >
                      Profil →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION: WHY LEARN WITH US? */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D6A85F]">
              WHY LEARN WITH US?
            </span>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Musik Dipahami dengan Struktur, Bukan Sekadar Hafalan.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
              {BRAND_IDENTITY.brandDescription}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-[#121212] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A85F]/45 hover:bg-[#171717]"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D6A85F]/30 bg-[#D6A85F]/10 text-[#D6A85F]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-editorial text-2xl italic text-white/25 group-hover:text-[#D6A85F]/70 transition">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#D6A85F]">
                    {pillar.description}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {pillar.detail}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* SECTION: LEARNING JOURNEY */}
      <section className="border-y border-white/10 bg-[#0d0d0d]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D6A85F]">
                LEARNING JOURNEY
              </span>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                Peta Perjalanan Belajarmu
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#A1A1AA]">
              Tiga tahapan kurasi materi untuk membimbingmu dari senar pertama hingga mampu menganalisis harmoni dan berkarya.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {journeyStages.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`flex flex-col justify-between rounded-3xl border p-7 transition ${
                  idx === 1
                    ? 'border-[#D6A85F]/40 bg-[#171717]'
                    : 'border-white/10 bg-[#111111]'
                }`}
              >
                <div>
                  <span className="text-xs font-semibold tracking-[0.22em] text-[#D6A85F]">
                    {item.stage}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-editorial text-lg italic text-white/75">
                    {item.subtitle}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-[#A1A1AA]">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6A85F]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={item.to}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#D6A85F] transition hover:gap-3"
                >
                  {item.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: FEATURED LESSONS (Asymmetrical Layout) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D6A85F]">
              FEATURED LESSONS
            </span>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Materi Unggulan &amp; Studio Interaktif
            </h2>
          </div>
          <Link
            to="/chords"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D6A85F] hover:underline"
          >
            Jelajahi Chord Library Lengkap
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Card 1 - Wide Editorial Card */}
          <Link
            to={featuredLessons[0].to}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#121212] lg:col-span-7 transition hover:border-[#D6A85F]/50"
          >
            <div className="grid h-full sm:grid-cols-2">
              <div className="aspect-[4/3] sm:aspect-auto overflow-hidden">
                <img
                  src={featuredLessons[0].image!}
                  alt={featuredLessons[0].alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-between p-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#D6A85F]">
                    <Guitar className="h-3.5 w-3.5" />
                    {featuredLessons[0].tag}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    {featuredLessons[0].title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {featuredLessons[0].description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D6A85F]">
                  Buka Materi <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>

          {/* Card 2 - Tall Editorial Card */}
          <Link
            to={featuredLessons[1].to}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#121212] lg:col-span-5 transition hover:border-[#D6A85F]/50"
          >
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src={featuredLessons[1].image!}
                alt={featuredLessons[1].alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#D6A85F]">
                  <Music className="h-3.5 w-3.5" />
                  {featuredLessons[1].tag}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {featuredLessons[1].title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {featuredLessons[1].description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#D6A85F]">
                Pelajari Teori <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* Card 3 - Full-width Interactive Studio Preview Banner */}
          <Link
            to={featuredLessons[2].to}
            className="group flex flex-col justify-between gap-6 rounded-3xl border border-[#D6A85F]/30 bg-gradient-to-r from-[#171717] via-[#121212] to-[#171717] p-8 lg:col-span-12 md:flex-row md:items-center transition hover:border-[#D6A85F]"
          >
            <div className="space-y-2.5 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-[#D6A85F]">
                <Compass className="h-4 w-4" />
                {featuredLessons[2].tag}
              </span>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {featuredLessons[2].title}
              </h3>
              <p className="text-sm leading-relaxed text-[#A1A1AA]">
                {featuredLessons[2].description}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D6A85F] px-6 py-3 text-sm font-bold text-[#090909] transition group-hover:bg-[#e5be7e]">
              Buka Interactive Tools
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* SECTION: ABOUT THE CREATOR */}
      <section className="border-t border-white/10 bg-[#0d0d0d]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-[#D6A85F]/35 bg-[#171717]">
              <img
                src={CREATOR_PROFILE.photos.profile.src}
                alt={CREATOR_PROFILE.photos.profile.alt}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D6A85F]">
              ABOUT THE CREATOR
            </span>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              {CREATOR_PROFILE.fullName}
            </h2>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#D6A85F]">
              {CREATOR_PROFILE.position} · {CREATOR_PROFILE.school}
            </p>
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              {CREATOR_PROFILE.paragraphs[0]}
            </p>
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              {CREATOR_PROFILE.paragraphs[2]}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {CREATOR_PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-white/12 bg-[#171717] px-3.5 py-1.5 text-xs text-white/90"
                >
                  {interest}
                </span>
              ))}
            </div>

            <div className="pt-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#090909] transition hover:bg-[#D6A85F]"
              >
                Lihat Profil Lengkap &amp; Musical Journey
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
