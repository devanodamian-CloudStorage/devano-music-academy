import React, { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  CheckCircle2,
  Circle,
  Guitar,
  Lightbulb,
  Volume2,
  ArrowRight,
} from 'lucide-react'
import { GUITAR_MODULES } from '../data/guitarLessons'
import { CHORD_LIBRARY } from '../data/chordsData'
import { ChordDiagram } from '../components/ChordDiagram'
import { GuitarAnatomyDiagram } from '../components/MusicVisuals'
import { useProgress } from '../context/ProgressContext'
import { audioEngine } from '../utils/audioEngine'
import {
  midiToFrequency,
  STANDARD_TUNING_LOW_TO_HIGH,
} from '../utils/musicTheory'

export const GuitarLessonsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const moduleParam = searchParams.get('module')
  const activeModuleId = GUITAR_MODULES.some((m) => m.id === moduleParam)
    ? (moduleParam as string)
    : GUITAR_MODULES[0].id

  const {
    isLessonCompleted,
    toggleLesson,
    completedCount: guitarCompletedCount,
    totalLessonsCount: guitarTotalCount,
  } = useProgress()

  const activeModule = useMemo(
    () => GUITAR_MODULES.find((m) => m.id === activeModuleId) ?? GUITAR_MODULES[0],
    [activeModuleId],
  )

  const handleSelectModule = (id: string) => {
    setSearchParams({ module: id })
  }

  const guitarPct =
    guitarTotalCount > 0 ? Math.round((guitarCompletedCount / guitarTotalCount) * 100) : 0

  return (
    <div className="studio-grid-bg min-h-screen">
      {/* Header Banner */}
      <section className="border-b border-white/10 bg-[#0c0c0c]/90">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D6A85F]">
                <Guitar className="h-4 w-4" />
                GUITAR LEARNING CENTER
              </span>
              <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
                Guitar Lessons
              </h1>
              <p className="text-base leading-relaxed text-[#A1A1AA]">
                Lima modul pembelajaran gitar terstruktur mulai dari pengenalan anatomi, teknik dasar, penguasaan berbagai jenis chord, teknik ekspresif, hingga rutinitas latihan harian.
              </p>
            </div>

            {/* Module Progress Box */}
            <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#141414] p-5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Progres Guitar Lessons
                </span>
                <span className="font-display font-bold text-[#D6A85F]">
                  {guitarCompletedCount}/{guitarTotalCount} Materi ({guitarPct}%)
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#D6A85F] transition-all duration-500"
                  style={{ width: `${guitarPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Module Selector Pills */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {GUITAR_MODULES.map((mod) => {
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

      {/* Active Module Content */}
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
            to="/tools?tab=fretboard"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D6A85F]/40 bg-[#171717] px-5 py-2.5 text-xs font-semibold text-[#D6A85F] transition hover:bg-[#D6A85F] hover:text-[#090909]"
          >
            Latihan di Interactive Fretboard
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Topics List */}
        <div className="space-y-8">
          {activeModule.topics.map((topic, idx) => {
            const done = isLessonCompleted(topic.id)
            const relatedChords = topic.chordIds
              ? CHORD_LIBRARY.filter((c) => topic.chordIds?.includes(c.id))
              : []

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
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#D6A85F]">
                      MATERI {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#A1A1AA]">{topic.summary}</p>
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

                <div className="mt-6 space-y-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {topic.content.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>

                {/* Key Points */}
                <div className="mt-6 rounded-2xl border border-white/8 bg-[#0c0c0c] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
                    Poin Penting
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#A1A1AA]">
                    {topic.keyPoints.map((kp) => (
                      <li key={kp} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6A85F]" />
                        <span>{kp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Optional Guitar Anatomy Diagram */}
                {topic.showPartsDiagram && (
                  <div className="mt-6">
                    <GuitarAnatomyDiagram />
                  </div>
                )}

                {/* Optional Interactive Standard Tuning Audio Reference */}
                {topic.showTuningReference && (
                  <div className="mt-6 rounded-2xl border border-[#D6A85F]/25 bg-[#151515] p-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
                          Referensi Nada Standard Tuning (E-A-D-G-B-e)
                        </p>
                        <p className="text-xs text-[#A1A1AA]">
                          Klik setiap tombol senar untuk mendengarkan nada acuan penyeteman (A4 = 440 Hz).
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6">
                      {STANDARD_TUNING_LOW_TO_HIGH.map((str) => (
                        <button
                          key={str.stringNumber}
                          type="button"
                          onClick={() =>
                            audioEngine.playGuitarNote(midiToFrequency(str.midi), 2.2)
                          }
                          className="flex flex-col items-center rounded-xl border border-white/10 bg-[#0d0d0d] px-3 py-3 text-center transition hover:border-[#D6A85F] hover:bg-[#191919] cursor-pointer"
                        >
                          <Volume2 className="h-4 w-4 text-[#D6A85F]" />
                          <span className="mt-1.5 font-display text-base font-bold text-white">
                            {str.noteName}
                            {str.octave}
                          </span>
                          <span className="text-[11px] text-[#A1A1AA]">
                            Senar {str.stringNumber}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Related Interactive Chord Finger Diagrams */}
                {relatedChords.length > 0 && (
                  <div className="mt-6">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
                      Diagram Posisi Jari &amp; Audio Preview
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {relatedChords.map((chord) => (
                        <ChordDiagram key={chord.id} chord={chord} compact />
                      ))}
                    </div>
                  </div>
                )}

                {/* Practice Tip */}
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#D6A85F]/20 bg-[#D6A85F]/8 p-4">
                  <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#D6A85F]" />
                  <div className="text-sm">
                    <span className="font-semibold text-[#D6A85F]">Tips Latihan: </span>
                    <span className="text-white/90">{topic.practiceTip}</span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
