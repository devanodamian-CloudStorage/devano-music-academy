import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Award,
  CheckCircle2,
  Circle,
  HelpCircle,
  History,
  RotateCcw,
  Trash2,
} from 'lucide-react'
import {
  QUIZ_CATEGORIES,
  QUIZ_QUESTIONS,
  type QuizCategory,
} from '../data/quizData'
import { GUITAR_MODULES } from '../data/guitarLessons'
import { MUSIC_THEORY_MODULES } from '../data/musicTheory'
import { useProgress } from '../context/ProgressContext'

export const QuizAndProgressPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory>('all')
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [showAllTopics, setShowAllTopics] = useState(false)

  const {
    completedCount,
    remainingCount,
    totalLessonsCount,
    overallPercentage,
    guitarCompletedCount,
    guitarTotalCount,
    theoryCompletedCount,
    theoryTotalCount,
    isLessonCompleted,
    toggleLesson,
    quizHistory,
    recordQuizAttempt,
    resetProgress,
  } = useProgress()

  const questions = useMemo(() => {
    if (selectedCategory === 'all') return QUIZ_QUESTIONS
    return QUIZ_QUESTIONS.filter((q) => q.category === selectedCategory)
  }, [selectedCategory])

  const activeCatMeta = useMemo(
    () => QUIZ_CATEGORIES.find((c) => c.id === selectedCategory) ?? QUIZ_CATEGORIES[0],
    [selectedCategory],
  )

  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex,
  ).length
  const finalScorePct =
    questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0

  const handleSelectCategory = (cat: QuizCategory) => {
    setSelectedCategory(cat)
    setAnswers({})
    setSubmitted(false)
  }

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (submitted) return
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }))
  }

  const handleSubmitQuiz = () => {
    setSubmitted(true)
    recordQuizAttempt(activeCatMeta.label, correctCount, questions.length)
  }

  const handleResetQuiz = () => {
    setAnswers({})
    setSubmitted(false)
  }

  const allCurriculumItems = useMemo(() => {
    const g = GUITAR_MODULES.flatMap((m) =>
      m.topics.map((t) => ({
        id: t.id,
        group: `Guitar · ${m.number}`,
        title: t.title,
        to: `/guitar?module=${m.id}#${t.id}`,
      })),
    )
    const t = MUSIC_THEORY_MODULES.flatMap((m) =>
      m.topics.map((topic) => ({
        id: topic.id,
        group: `Theory · ${m.number}`,
        title: topic.title,
        to: `/theory?module=${m.id}#${topic.id}`,
      })),
    )
    return [...g, ...t]
  }, [])

  const completedTopics = allCurriculumItems.filter((item) => isLessonCompleted(item.id))
  const pendingTopics = allCurriculumItems.filter((item) => !isLessonCompleted(item.id))

  return (
    <div className="studio-grid-bg min-h-screen">
      {/* Header */}
      <section className="border-b border-white/10 bg-[#0c0c0c]/90">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D6A85F]">
              <HelpCircle className="h-4 w-4" />
              MUSIC QUIZ &amp; LEARNING PROGRESS
            </span>
            <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
              Evaluasi &amp; Progres Belajar
            </h1>
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              Uji pemahamanmu per modul dengan sistem penilaian otomatis dan pembahasan lengkap, sekaligus pantau persentase materi yang sudah dan belum selesai.
            </p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE QUIZ SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Category Picker */}
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-3xl border border-white/10 bg-[#121212] p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
                Pilih Modul Kuis
              </p>
              <div className="space-y-2">
                {QUIZ_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.id
                  const qCount =
                    cat.id === 'all'
                      ? QUIZ_QUESTIONS.length
                      : QUIZ_QUESTIONS.filter((q) => q.category === cat.id).length
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleSelectCategory(cat.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition cursor-pointer ${
                        active
                          ? 'border-[#D6A85F] bg-[#171717]'
                          : 'border-white/8 bg-[#0d0d0d] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-white">
                          {cat.label}
                        </span>
                        <span className="rounded-full bg-[#D6A85F]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#D6A85F]">
                          {qCount} soal
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#A1A1AA]">{cat.description}</p>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right: Active Questions + Result */}
          <div className="space-y-6 lg:col-span-8">
            {submitted && (
              <div className="rounded-3xl border border-[#D6A85F] bg-gradient-to-br from-[#171717] to-[#111111] p-7">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
                      <Award className="h-4 w-4" />
                      Hasil Evaluasi — {activeCatMeta.label}
                    </span>
                    <div className="mt-2 flex items-baseline gap-3">
                      <span className="font-display text-5xl font-bold text-white">
                        {finalScorePct}%
                      </span>
                      <span className="text-sm text-[#A1A1AA]">
                        ({correctCount} benar dari {questions.length} soal)
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#A1A1AA]">
                      {finalScorePct >= 80
                        ? 'Luar biasa! Pemahamanmu terhadap materi musik pada kategori ini sangat solid.'
                        : finalScorePct >= 60
                          ? 'Bagus! Tinjau kembali pembahasan jawaban di bawah untuk menyempurnakan pemahamanmu.'
                          : 'Terus semangat berlatih! Pelajari kembali modul terkait lalu ulangi kuis ini.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D6A85F] px-6 py-3 text-sm font-bold text-[#090909] transition hover:bg-[#e5be7e] cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Ulangi Kuis
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-5">
              {questions.map((q, idx) => {
                const chosen = answers[q.id]
                const isCorrect = chosen === q.correctIndex

                return (
                  <div
                    key={q.id}
                    className="rounded-3xl border border-white/10 bg-[#121212] p-6"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
                        Pertanyaan {idx + 1} · {q.moduleLabel}
                      </span>
                      {submitted && (
                        <span
                          className={`rounded-full px-3 py-0.5 font-semibold ${
                            isCorrect
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : 'bg-rose-500/15 text-rose-300'
                          }`}
                        >
                          {isCorrect ? 'Jawaban Benar' : 'Kurang Tepat'}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 font-display text-lg font-semibold text-white">
                      {q.question}
                    </p>

                    <div className="mt-4 space-y-2.5">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = chosen === optIdx
                        const isAnswer = optIdx === q.correctIndex

                        let btnClass =
                          'border-white/10 bg-[#0d0d0d] text-white/90 hover:border-[#D6A85F]/50'
                        if (!submitted && isPicked) {
                          btnClass =
                            'border-[#D6A85F] bg-[#D6A85F]/15 text-white'
                        } else if (submitted) {
                          if (isAnswer) {
                            btnClass =
                              'border-emerald-500/70 bg-emerald-500/12 text-emerald-200'
                          } else if (isPicked && !isAnswer) {
                            btnClass =
                              'border-rose-500/70 bg-rose-500/12 text-rose-200'
                          } else {
                            btnClass = 'border-white/5 bg-[#0c0c0c] text-[#71717a]'
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            disabled={submitted}
                            className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${
                              submitted ? 'cursor-default' : 'cursor-pointer'
                            } ${btnClass}`}
                          >
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                                isPicked
                                  ? 'border-[#D6A85F] bg-[#D6A85F] text-[#090909]'
                                  : 'border-white/20 text-[#A1A1AA]'
                              }`}
                            >
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span>{opt}</span>
                          </button>
                        )
                      })}
                    </div>

                    {submitted && (
                      <div className="mt-4 rounded-2xl border border-[#D6A85F]/25 bg-[#171717] p-4 text-xs leading-relaxed text-white/90">
                        <strong className="text-[#D6A85F]">Pembahasan Jawaban: </strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Submit Bar */}
            {!submitted && (
              <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-white/10 bg-[#121212] p-6 sm:flex-row">
                <p className="text-sm text-[#A1A1AA]">
                  Terjawab:{' '}
                  <strong className="text-white">
                    {answeredCount} / {questions.length}
                  </strong>{' '}
                  pertanyaan
                </p>
                <button
                  type="button"
                  onClick={handleSubmitQuiz}
                  disabled={answeredCount === 0}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D6A85F] px-7 py-3 text-sm font-bold text-[#090909] transition hover:bg-[#e5be7e] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                >
                  Selesai &amp; Lihat Skor
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* LEARNING PROGRESS & QUIZ HISTORY DASHBOARD */}
      <section
        id="progress"
        className="border-t border-white/10 bg-[#0b0b0b] py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D6A85F]">
                LEARNING PROGRESS SYSTEM
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-white">
                Progres Kurikulum &amp; Riwayat Kuis
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Disimpan otomatis di browser (localStorage) sehingga progresmu tetap aman saat halaman dibuka kembali.
              </p>
            </div>

            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#171717] px-4 py-2 text-xs font-medium text-[#A1A1AA] transition hover:border-rose-500/50 hover:text-rose-300 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Reset Semua Progres
            </button>
          </div>

          {/* Summary KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#D6A85F]/35 bg-[#121212] p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                Persentase Perkembangan
              </p>
              <p className="mt-2 font-display text-4xl font-bold text-[#D6A85F]">
                {overallPercentage}%
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#D6A85F]"
                  style={{ width: `${overallPercentage}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                Materi Selesai
              </p>
              <p className="mt-2 font-display text-4xl font-bold text-white">
                {completedCount}
              </p>
              <p className="mt-2 text-xs text-[#A1A1AA]">
                dari total {totalLessonsCount} topik
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                Materi Belum Selesai
              </p>
              <p className="mt-2 font-display text-4xl font-bold text-white">
                {remainingCount}
              </p>
              <p className="mt-2 text-xs text-[#A1A1AA]">
                Guitar: {guitarCompletedCount}/{guitarTotalCount} · Theory: {theoryCompletedCount}/{theoryTotalCount}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                Total Percobaan Kuis
              </p>
              <p className="mt-2 font-display text-4xl font-bold text-white">
                {quizHistory.length}
              </p>
              <p className="mt-2 text-xs text-[#A1A1AA]">
                {quizHistory.length > 0
                  ? `Skor terakhir: ${quizHistory[0].percentage}%`
                  : 'Belum ada riwayat kuis'}
              </p>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Completed vs Pending Topics */}
            <div className="rounded-3xl border border-white/10 bg-[#121212] p-6 lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-white">
                  Daftar Materi Selesai &amp; Belum Selesai
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAllTopics((v) => !v)}
                  className="text-xs font-semibold text-[#D6A85F] hover:underline cursor-pointer"
                >
                  {showAllTopics ? 'Tampilkan Ringkas' : `Lihat Semua (${allCurriculumItems.length})`}
                </button>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Materi Selesai ({completedTopics.length})
                  </p>
                  {completedTopics.length === 0 ? (
                    <p className="rounded-xl border border-white/5 bg-[#0d0d0d] p-3 text-xs text-[#A1A1AA]">
                      Belum ada materi yang ditandai selesai. Klik tombol “Tandai Selesai” pada halaman Guitar Lessons atau Music Theory.
                    </p>
                  ) : (
                    <ul className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
                      {(showAllTopics ? completedTopics : completedTopics.slice(0, 8)).map(
                        (item) => (
                          <li
                            key={item.id}
                            className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-[#0d0d0d] px-3 py-2 text-xs"
                          >
                            <Link to={item.to} className="truncate text-white hover:text-[#D6A85F]">
                              {item.title}
                            </Link>
                            <button
                              type="button"
                              onClick={() => toggleLesson(item.id)}
                              title="Batalkan selesai"
                              className="shrink-0 text-emerald-400 cursor-pointer"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </button>
                          </li>
                        ),
                      )}
                    </ul>
                  )}
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#D6A85F]">
                    Materi Belum Selesai ({pendingTopics.length})
                  </p>
                  <ul className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
                    {(showAllTopics ? pendingTopics : pendingTopics.slice(0, 8)).map(
                      (item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-[#0d0d0d] px-3 py-2 text-xs"
                        >
                          <Link to={item.to} className="truncate text-[#A1A1AA] hover:text-white">
                            <span className="text-[10px] text-[#D6A85F]">{item.group}: </span>
                            {item.title}
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleLesson(item.id)}
                            title="Tandai selesai"
                            className="shrink-0 text-white/30 hover:text-[#D6A85F] cursor-pointer"
                          >
                            <Circle className="h-4 w-4" />
                          </button>
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </div>
            </div>

            {/* Quiz Score History */}
            <div className="rounded-3xl border border-white/10 bg-[#121212] p-6 lg:col-span-5">
              <div className="mb-4 flex items-center gap-2">
                <History className="h-4 w-4 text-[#D6A85F]" />
                <h3 className="font-display text-xl font-bold text-white">
                  Riwayat Skor Kuis
                </h3>
              </div>

              {quizHistory.length === 0 ? (
                <p className="rounded-2xl border border-white/5 bg-[#0d0d0d] p-5 text-sm text-[#A1A1AA]">
                  Belum ada riwayat kuis. Selesaikan kuis di atas untuk menyimpan catatan skormu!
                </p>
              ) : (
                <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                  {quizHistory.map((attempt) => (
                    <div
                      key={attempt.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-[#0d0d0d] px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-white">
                          {attempt.categoryLabel}
                        </p>
                        <p className="text-[11px] text-[#A1A1AA]">
                          {new Date(attempt.timestamp).toLocaleString('id-ID')} ·{' '}
                          {attempt.score}/{attempt.total} benar
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#D6A85F]/15 px-3 py-1 font-display text-sm font-bold text-[#D6A85F]">
                        {attempt.percentage}%
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
