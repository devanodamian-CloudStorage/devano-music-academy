import React, { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Guitar,
  HelpCircle,
  Volume2,
} from 'lucide-react'
import { MUSIC_THEORY_MODULES, type TheoryTopic } from '../data/musicTheory'
import { TheoryVisual } from '../components/MusicVisuals'
import { useProgress } from '../context/ProgressContext'
import { audioEngine } from '../utils/audioEngine'
import { midiToFrequency } from '../utils/musicTheory'

const MiniTopicQuiz: React.FC<{ topic: TheoryTopic }> = ({ topic }) => {
  const [selected, setSelected] = useState<number | null>(null)
  const { miniQuiz } = topic
  const isAnswered = selected !== null
  const isCorrect = selected === miniQuiz.correctIndex

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0c0c0c] p-5">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
        <HelpCircle className="h-4 w-4" />
        <span>Latihan Soal</span>
      </div>
      <p className="mt-2.5 text-sm font-medium text-white">{miniQuiz.question}</p>
      <div className="mt-3 space-y-2">
        {miniQuiz.options.map((opt, idx) => {
          const picked = selected === idx
          const right = idx === miniQuiz.correctIndex
          let style = 'border-white/10 bg-[#141414] text-white/85 hover:border-[#D6A85F]/50'
          if (isAnswered) {
            if (right) {
              style = 'border-emerald-500/70 bg-emerald-500/12 text-emerald-200'
            } else if (picked && !right) {
              style = 'border-rose-500/70 bg-rose-500/12 text-rose-200'
            } else {
              style = 'border-white/5 bg-[#111111] text-[#A1A1AA]'
            }
          }

          return (
            <button
              key={opt}
              type="button"
              onClick={() => setSelected(idx)}
              className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-xs sm:text-sm transition cursor-pointer ${style}`}
            >
              <span>{opt}</span>
              {isAnswered && right && (
                <span className="text-[11px] font-bold text-emerald-400">Benar</span>
              )}
              {isAnswered && picked && !right && (
                <span className="text-[11px] font-bold text-rose-400">Kurang tepat</span>
              )}
            </button>
          )
        })}
      </div>

      {isAnswered && (
        <div
          className={`mt-3 rounded-xl border p-3 text-xs leading-relaxed ${
            isCorrect
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100'
              : 'border-[#D6A85F]/35 bg-[#D6A85F]/10 text-white/90'
          }`}
        >
          <strong>Pembahasan: </strong>
          {miniQuiz.explanation}
        </div>
      )}
    </div>
  )
}

export const MusicTheoryPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const moduleParam = searchParams.get('module')
  const activeModuleId = MUSIC_THEORY_MODULES.some((m) => m.id === moduleParam)
    ? (moduleParam as string)
    : MUSIC_THEORY_MODULES[0].id

  const {
    isLessonCompleted,
    toggleLesson,
    theoryCompletedCount,
    theoryTotalCount,
  } = useProgress()

  const activeModule = useMemo(
    () =>
      MUSIC_THEORY_MODULES.find((m) => m.id === activeModuleId) ??
      MUSIC_THEORY_MODULES[0],
    [activeModuleId],
  )

  const handleSelectModule = (id: string) => {
    setSearchParams({ module: id })
  }

  const playMusicalExample = (topic: TheoryTopic) => {
    const freqs = topic.musicalExample.sampleMidis.map((m) => midiToFrequency(m))
    if (topic.musicalExample.playAsChord) {
      audioEngine.playChordStrum(freqs, 42)
    } else {
      audioEngine.playSequence(freqs, 270)
    }
  }

  const theoryPct =
    theoryTotalCount > 0 ? Math.round((theoryCompletedCount / theoryTotalCount) * 100) : 0

  return (
    <div className="studio-grid-bg min-h-screen">
      {/* Header Banner */}
      <section className="border-b border-white/10 bg-[#0c0c0c]/90">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D6A85F]">
                <BookOpen className="h-4 w-4" />
                MUSIC THEORY ACADEMY
              </span>
              <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
                Music Theory
              </h1>
              <p className="text-base leading-relaxed text-[#A1A1AA]">
                Enam modul teori musik sistematis—dari unsur musik dan 12 nada hingga harmoni fungsional, Circle of Fifths, improvisasi, dan komposisi musik lengkap dengan ilustrasi, audio, penerapan gitar, serta latihan soal.
              </p>
            </div>

            <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#141414] p-5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Progres Music Theory
                </span>
                <span className="font-display font-bold text-[#D6A85F]">
                  {theoryCompletedCount}/{theoryTotalCount} Materi ({theoryPct}%)
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#D6A85F] transition-all duration-500"
                  style={{ width: `${theoryPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* 6 Module Cards */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {MUSIC_THEORY_MODULES.map((mod) => {
              const isSelected = mod.id === activeModule.id
              const doneInMod = mod.topics.filter((t) => isLessonCompleted(t.id)).length
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelectModule(mod.id)}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition cursor-pointer ${
                    isSelected
                      ? 'border-[#D6A85F] bg-[#171717] shadow-lg shadow-[#D6A85F]/10'
                      : 'border-white/10 bg-[#111111] hover:border-white/25 hover:bg-[#151515]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold tracking-[0.18em] text-[#D6A85F]">
                        {mod.number}
                      </span>
                      <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-[#A1A1AA]">
                        {mod.level}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-sm font-bold text-white">
                      {mod.title}
                    </h2>
                  </div>
                  <p className="mt-3 text-[11px] text-[#A1A1AA]">
                    {doneInMod}/{mod.topics.length} selesai
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Active Theory Module */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6A85F]">
              {activeModule.number} · {activeModule.level}
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-white">
              {activeModule.title}
            </h2>
            <p className="mt-1 font-editorial text-xl italic text-white/80">
              {activeModule.subtitle}
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#A1A1AA]">
              {activeModule.description}
            </p>
          </div>
          <Link
            to="/quiz"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D6A85F]/40 bg-[#171717] px-5 py-2.5 text-xs font-semibold text-[#D6A85F] transition hover:bg-[#D6A85F] hover:text-[#090909]"
          >
            Uji Pemahaman di Music Quiz
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Topics with all 9 structured sections */}
        <div className="space-y-10">
          {activeModule.topics.map((topic, idx) => {
            const done = isLessonCompleted(topic.id)

            return (
              <article
                key={topic.id}
                id={topic.id}
                className={`rounded-3xl border p-6 sm:p-8 transition ${
                  done
                    ? 'border-[#D6A85F]/40 bg-[#131311]'
                    : 'border-white/10 bg-[#121212]'
                }`}
              >
                {/* 1. Judul */}
                <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-start">
                  <div>
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#D6A85F]">
                      TOPIK {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                      {topic.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleLesson(topic.id)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      done
                        ? 'border-[#D6A85F] bg-[#D6A85F] text-[#090909]'
                        : 'border-white/15 bg-[#171717] text-white hover:border-[#D6A85F]'
                    }`}
                  >
                    {done ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Selesai Dipelajari
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4 text-[#A1A1AA]" />
                        Tandai Selesai
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-6 grid gap-6 lg:grid-cols-12">
                  {/* Left Narrative Column */}
                  <div className="space-y-5 lg:col-span-7">
                    {/* 2. Pengertian */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
                        Pengertian
                      </p>
                      <p className="mt-2 text-base font-medium leading-relaxed text-white">
                        {topic.definition}
                      </p>
                    </div>

                    {/* 3. Penjelasan Terperinci */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
                        Penjelasan Terperinci
                      </p>
                      <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {topic.detailedExplanation.map((para, pIdx) => (
                          <p key={pIdx}>{para}</p>
                        ))}
                      </div>
                    </div>

                    {/* 4. Rumus / Pola */}
                    <div className="rounded-2xl border border-[#D6A85F]/25 bg-[#171717] p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
                        Rumus / Pola
                      </p>
                      <p className="mt-1.5 font-display text-sm font-semibold text-white">
                        {topic.formula}
                      </p>
                    </div>

                    {/* 5. Contoh Musik (Playable) */}
                    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0d0d0d] p-4 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
                          Contoh Musik
                        </p>
                        <p className="mt-1 text-xs text-[#A1A1AA]">
                          {topic.musicalExample.description}
                        </p>
                        <p className="mt-1 font-display text-xs font-bold text-white">
                          {topic.musicalExample.notesLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => playMusicalExample(topic)}
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D6A85F] px-4 py-2 text-xs font-bold text-[#090909] transition hover:bg-[#e5be7e] cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        Dengarkan Contoh
                      </button>
                    </div>
                  </div>

                  {/* Right Visual + Guitar Application + Conclusion */}
                  <div className="space-y-5 lg:col-span-5">
                    {/* 6. Ilustrasi Visual */}
                    <TheoryVisual
                      type={topic.visualType}
                      caption={topic.visualCaption}
                    />

                    {/* 7. Penerapan pada Gitar */}
                    <div className="rounded-2xl border border-white/10 bg-[#101010] p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
                        <Guitar className="h-4 w-4" />
                        <span>Penerapan pada Gitar</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                        {topic.guitarApplication}
                      </p>
                    </div>

                    {/* 8. Kesimpulan */}
                    <div className="rounded-2xl border border-[#D6A85F]/20 bg-[#D6A85F]/8 p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
                        Kesimpulan
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/90">
                        {topic.conclusion}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 9. Latihan Soal */}
                <div className="mt-6">
                  <MiniTopicQuiz topic={topic} />
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
