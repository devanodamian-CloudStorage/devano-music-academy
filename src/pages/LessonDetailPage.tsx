import React from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Guitar,
  Target,
  Volume2,
} from 'lucide-react'
import {
  ALL_LEARN_LESSONS,
  findLessonById,
} from '../data/learnCurriculum'
import { CHORD_LIBRARY } from '../data/chordsData'
import { ChordDiagram } from '../components/ChordDiagram'
import { GuitarAnatomyDiagram, TheoryVisual } from '../components/MusicVisuals'
import { useProgress } from '../context/ProgressContext'
import { audioEngine } from '../utils/audioEngine'
import { midiToFrequency, STANDARD_TUNING_LOW_TO_HIGH } from '../utils/musicTheory'

export default function LessonDetailPage() {
  const { lessonId } = useParams<{ categoryId: string; lessonId: string }>()
  const match = lessonId ? findLessonById(lessonId) : null
  const { isLessonCompleted, toggleLesson } = useProgress()

  if (!match) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-white">
          Materi tidak ditemukan
        </h1>
        <p className="text-sm text-[#A1A1AA]">
          Halaman materi yang kamu cari tidak tersedia atau tautan berubah.
        </p>
        <Link
          to="/learn"
          className="inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-6 py-3 text-xs font-bold text-white"
        >
          Kembali ke Education Center
        </Link>
      </div>
    )
  }

  const { category, lesson, globalIndex } = match
  const prevLesson = globalIndex > 0 ? ALL_LEARN_LESSONS[globalIndex - 1] : null
  const nextLesson =
    globalIndex < ALL_LEARN_LESSONS.length - 1
      ? ALL_LEARN_LESSONS[globalIndex + 1]
      : null

  const done = isLessonCompleted(lesson.id)
  const relatedChords = lesson.chordIds
    ? CHORD_LIBRARY.filter((c) => lesson.chordIds?.includes(c.id))
    : []
  const relatedLessons = lesson.relatedIds
    .map((id) => ALL_LEARN_LESSONS.find((l) => l.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  const handlePlayExample = () => {
    const midis = lesson.practicalExample.sampleMidis
    if (!midis || midis.length === 0) return
    const freqs = midis.map((m) => midiToFrequency(m))
    if (lesson.practicalExample.playAsChord) {
      audioEngine.playChordStrum(freqs, 42)
    } else {
      audioEngine.playSequence(freqs, 260)
    }
  }

  return (
    <div className="studio-grid-bg min-h-screen">
      {/* Breadcrumb & Lesson Header */}
      <section className="border-b border-white/10 bg-[#0d0d12]/90">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
            <Link to="/learn" className="hover:text-white">
              Learn Music
            </Link>
            <span>/</span>
            <Link
              to={`/learn?category=${category.id}`}
              className="text-[#C4B5FD] hover:underline"
            >
              {category.code}. {category.title}
            </Link>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3 py-0.5 text-[11px] font-semibold text-[#C4B5FD]">
                  Level: {lesson.level}
                </span>
                <span className="text-xs text-[#A1A1AA]">
                  Kategori {category.code} — {category.title}
                </span>
              </div>
              <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
                {lesson.title}
              </h1>
              <p className="font-editorial text-xl italic text-[#C4B5FD]">
                {lesson.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => toggleLesson(lesson.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                done
                  ? 'border-[#8B5CF6] bg-[#8B5CF6] text-white'
                  : 'border-white/15 bg-[#141418] text-white hover:border-[#8B5CF6]'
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
        </div>
      </section>

      {/* Main Content */}
      <article className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        {/* Learning Objectives */}
        <section className="rounded-3xl border border-[#8B5CF6]/35 bg-[#151520] p-6 sm:p-7">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
            <Target className="h-4 w-4 text-[#8B5CF6]" />
            <span>Tujuan Pembelajaran (Learning Objectives)</span>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-white/90">
            {lesson.objectives.map((obj) => (
              <li key={obj} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Explanation */}
        <section className="rounded-3xl border border-white/10 bg-[#141418] p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-xl font-bold text-white">
            Penjelasan Materi
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-[#CBD5E1]">
            {lesson.explanation.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-white/10 bg-[#0d0d12] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B5FD]">
              Rumus &amp; Poin Kunci
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#A1A1AA]">
              {lesson.formulaOrKeyPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4B5FD]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Practical Example with Audio */}
        <section className="flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-[#141418] p-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
              Contoh Praktis
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              {lesson.practicalExample.title}
            </h3>
            <p className="text-sm text-[#A1A1AA]">
              {lesson.practicalExample.description}
            </p>
            {lesson.practicalExample.notesLabel && (
              <p className="pt-1 font-display text-xs font-semibold text-[#C4B5FD]">
                {lesson.practicalExample.notesLabel}
              </p>
            )}
          </div>
          {lesson.practicalExample.sampleMidis && (
            <button
              type="button"
              onClick={handlePlayExample}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#8B5CF6] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#7C3AED] cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
              Dengarkan Contoh
            </button>
          )}
        </section>

        {/* Visual Diagrams / Tuning / Chords */}
        {lesson.showPartsDiagram && <GuitarAnatomyDiagram />}

        {lesson.visualType && (
          <TheoryVisual
            type={lesson.visualType}
            caption={lesson.visualCaption ?? lesson.subtitle}
          />
        )}

        {lesson.showTuningReference && (
          <div className="rounded-3xl border border-[#8B5CF6]/35 bg-[#141418] p-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B5FD]">
              Referensi Audio Standard Tuning (E-A-D-G-B-e)
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
              {STANDARD_TUNING_LOW_TO_HIGH.map((str) => (
                <button
                  key={str.stringNumber}
                  type="button"
                  onClick={() =>
                    audioEngine.playGuitarNote(midiToFrequency(str.midi), 2.2)
                  }
                  className="flex flex-col items-center rounded-2xl border border-white/10 bg-[#0d0d12] p-3 transition hover:border-[#8B5CF6] cursor-pointer"
                >
                  <Volume2 className="h-4 w-4 text-[#C4B5FD]" />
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

        {relatedChords.length > 0 && (
          <section className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
              Diagram Posisi Jari &amp; Audio Preview
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {relatedChords.map((chord) => (
                <ChordDiagram key={chord.id} chord={chord} compact />
              ))}
            </div>
          </section>
        )}

        {/* Guitar Application */}
        <section className="rounded-3xl border border-[#8B5CF6]/25 bg-[#14141a] p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B5FD]">
            <Guitar className="h-4 w-4 text-[#8B5CF6]" />
            <span>Penerapan Praktis pada Gitar</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
            {lesson.guitarApplication}
          </p>
        </section>

        {/* Related Lessons */}
        {relatedLessons.length > 0 && (
          <section className="space-y-4 border-t border-white/10 pt-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
              Materi Terkait (Related Lessons)
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {relatedLessons.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/learn/${rel.categoryId}/${rel.id}`}
                  className="rounded-2xl border border-white/10 bg-[#141418] p-4 transition hover:border-[#8B5CF6]/55"
                >
                  <span className="text-[10px] uppercase tracking-wider text-[#C4B5FD]">
                    {rel.level}
                  </span>
                  <p className="mt-1 font-display text-sm font-bold text-white">
                    {rel.title}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Lesson navigation"
          className="flex flex-col justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row"
        >
          {prevLesson ? (
            <Link
              to={`/learn/${prevLesson.categoryId}/${prevLesson.id}`}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#141418] px-5 py-4 transition hover:border-[#8B5CF6]"
            >
              <ArrowLeft className="h-4 w-4 text-[#C4B5FD]" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                  Materi Sebelumnya
                </span>
                <span className="font-display text-sm font-bold text-white">
                  {prevLesson.title}
                </span>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextLesson && (
            <Link
              to={`/learn/${nextLesson.categoryId}/${nextLesson.id}`}
              className="flex items-center justify-end gap-3 rounded-2xl border border-[#8B5CF6]/40 bg-[#161622] px-5 py-4 text-right transition hover:border-[#8B5CF6]"
            >
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-[#C4B5FD]">
                  Materi Berikutnya
                </span>
                <span className="font-display text-sm font-bold text-white">
                  {nextLesson.title}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-[#C4B5FD]" />
            </Link>
          )}
        </nav>
      </article>
    </div>
  )
}
