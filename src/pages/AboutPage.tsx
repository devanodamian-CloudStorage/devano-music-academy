import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  GraduationCap,
  Music2,
  Sparkles,
  UserCheck,
} from 'lucide-react'
import { CREATOR_EXPERIENCES, CREATOR_PROFILE } from '../data/brand'
import { SoundWaveDivider } from '../components/MusicVisuals'

export const AboutPage: React.FC = () => {
  const [activePhotoKey, setActivePhotoKey] = useState<'profile' | 'hero'>('profile')
  const activePhoto = CREATOR_PROFILE.photos[activePhotoKey]

  return (
    <div className="studio-grid-bg">
      {/* ASYMMETRICAL CREATOR PROFILE HERO */}
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Left Asymmetrical Portrait Focus */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-5"
            >
              <div className="relative mx-auto max-w-md space-y-4">
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -left-4 -top-4 h-full w-full rounded-3xl border border-[#D6A85F]/30"
                  />
                  <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#171717] shadow-2xl">
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      className="aspect-[4/5] w-full object-cover object-top transition-all duration-500"
                    />
                    <div className="border-t border-white/10 bg-[#111111] p-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
                            {CREATOR_PROFILE.label}
                          </p>
                          <p className="mt-0.5 font-display text-lg font-bold text-white">
                            {CREATOR_PROFILE.fullName}
                          </p>
                        </div>
                        <SoundWaveDivider className="scale-75 origin-right" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Two Real Photo Thumbnails Selector */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setActivePhotoKey('profile')}
                    className={`group flex items-center gap-3 rounded-2xl border p-2 text-left transition cursor-pointer ${
                      activePhotoKey === 'profile'
                        ? 'border-[#D6A85F] bg-[#171717]'
                        : 'border-white/10 bg-[#111111] hover:border-white/25'
                    }`}
                  >
                    <img
                      src={CREATOR_PROFILE.photos.profile.src}
                      alt={CREATOR_PROFILE.photos.profile.alt}
                      className="h-12 w-12 shrink-0 rounded-xl object-cover object-top"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">
                        Portrait 01
                      </p>
                      <p className="truncate text-[10px] text-[#A1A1AA]">
                        Formal Stage
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePhotoKey('hero')}
                    className={`group flex items-center gap-3 rounded-2xl border p-2 text-left transition cursor-pointer ${
                      activePhotoKey === 'hero'
                        ? 'border-[#D6A85F] bg-[#171717]'
                        : 'border-white/10 bg-[#111111] hover:border-white/25'
                    }`}
                  >
                    <img
                      src={CREATOR_PROFILE.photos.hero.src}
                      alt={CREATOR_PROFILE.photos.hero.alt}
                      className="h-12 w-12 shrink-0 rounded-xl object-cover object-top"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">
                        Portrait 02
                      </p>
                      <p className="truncate text-[10px] text-[#A1A1AA]">
                        Guitar Stage
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Right Editorial Profile Details */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-7 space-y-8"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D6A85F]/40 bg-[#171717] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {CREATOR_PROFILE.label}
                </div>

                <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                  {CREATOR_PROFILE.fullName}
                </h1>

                <p className="font-editorial text-2xl italic text-[#D6A85F]">
                  {CREATOR_PROFILE.position}
                </p>
              </div>

              {/* Structured Info Cards (Asymmetrical Grid) */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-[#121212] p-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                    <UserCheck className="h-4 w-4 text-[#D6A85F]" />
                    <span>Status</span>
                  </div>
                  <p className="mt-2 font-display text-lg font-bold text-white">
                    {CREATOR_PROFILE.status}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#121212] p-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                    <GraduationCap className="h-4 w-4 text-[#D6A85F]" />
                    <span>Sekolah</span>
                  </div>
                  <p className="mt-2 font-display text-lg font-bold text-white">
                    {CREATOR_PROFILE.school}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#121212] p-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                    <Award className="h-4 w-4 text-[#D6A85F]" />
                    <span>Jabatan Website</span>
                  </div>
                  <p className="mt-2 font-display text-sm font-bold leading-snug text-white">
                    {CREATOR_PROFILE.position}
                  </p>
                </div>
              </div>

              {/* Editorial Bio */}
              <div className="space-y-4 rounded-3xl border border-white/10 bg-[#121212]/90 p-7">
                {CREATOR_PROFILE.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-[#A1A1AA]">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Musical Interests */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
                  Bidang Ketertarikan Musik
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {CREATOR_PROFILE.interests.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-[#D6A85F]/35 bg-[#171717] px-4 py-2 text-xs font-semibold text-white"
                    >
                      <Music2 className="h-3.5 w-3.5 text-[#D6A85F]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION: MY MUSICAL JOURNEY (Timeline & Editorial Experience Cards) */}
      <section className="bg-[#0b0b0b]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D6A85F]">
                PERFORMANCE EXPERIENCE
              </span>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                My Musical Journey
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#A1A1AA]">
              Rekam jejak pengalaman panggung yang membentuk kecintaan Devano Damian Herdy terhadap permainan gitar dan dunia musik.
            </p>
          </div>

          {/* Editorial Vertical Timeline */}
          <div className="relative mt-14 space-y-10 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#D6A85F] before:via-[#D6A85F]/40 before:to-transparent md:before:left-8">
            {CREATOR_EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
                className="relative pl-14 md:pl-20"
              >
                {/* Timeline Node */}
                <span className="absolute left-2.5 top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#D6A85F] bg-[#090909] md:left-5.5">
                  <span className="h-2 w-2 rounded-full bg-[#D6A85F]" />
                </span>

                <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-[#121212] transition hover:border-[#D6A85F]/45 lg:grid-cols-12">
                  <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
                    <div>
                      <span className="inline-block rounded-full border border-[#D6A85F]/35 bg-[#D6A85F]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#D6A85F]">
                        {exp.number}
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                        {exp.eventTitle}
                      </h3>
                      <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                        {exp.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-4 text-xs text-white/60">
                      Dokumentasi pengalaman tampil bermusik · {CREATOR_PROFILE.fullName}
                    </div>
                  </div>

                  {/* Photo or Clean Editorial Slot */}
                  <div className="border-t border-white/10 bg-[#171717] lg:col-span-5 lg:border-l lg:border-t-0">
                    {exp.hasPhoto && exp.photoSrc ? (
                      <div className="h-full min-h-[260px] overflow-hidden">
                        <img
                          src={exp.photoSrc}
                          alt={exp.photoAlt ?? exp.eventTitle}
                          className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="flex h-full min-h-[240px] flex-col items-center justify-center p-8 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D6A85F]/30 bg-[#121212] text-[#D6A85F]">
                          <Music2 className="h-6 w-6" />
                        </div>
                        <p className="mt-4 font-display text-sm font-bold tracking-wider text-white">
                          {exp.eventTitle}
                        </p>
                        <p className="mt-1.5 max-w-xs text-xs text-[#A1A1AA]">
                          Slot dokumentasi foto tersedia apabila foto penampilan ditambahkan ke folder aset website.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* CTA back to Academy */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-[#D6A85F]/30 bg-[#141414] p-8">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Siap Belajar Bersama DEVANO MUSIC ACADEMY?
              </h3>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Mulai dari materi dasar gitar, teori musik sistematis, hingga latihan fretboard interaktif.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/guitar"
                className="inline-flex items-center gap-2 rounded-full bg-[#D6A85F] px-6 py-3 text-sm font-bold text-[#090909] transition hover:bg-[#e5be7e]"
              >
                Guitar Lessons
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#D6A85F] hover:text-[#D6A85F]"
              >
                Hubungi Devano
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
