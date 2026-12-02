import React, { useMemo, useState } from 'react'
import { Play } from 'lucide-react'
import {
  CHROMATIC_NOTES_SHARP,
  getNoteIndex,
  getScaleNotes,
  midiToFrequency,
  midiToNoteInfo,
  SCALE_DEFINITIONS,
  STANDARD_TUNING_TOP_TO_BOTTOM,
} from '../../utils/musicTheory'
import { audioEngine } from '../../utils/audioEngine'

export const ScaleExplorerTool: React.FC = () => {
  const [rootNote, setRootNote] = useState<string>('A')
  const [scaleId, setScaleId] = useState<string>('pentatonic-minor')

  const activeScale = useMemo(
    () => SCALE_DEFINITIONS.find((s) => s.id === scaleId) ?? SCALE_DEFINITIONS[0],
    [scaleId],
  )

  const scaleNotes = useMemo(
    () => getScaleNotes(rootNote, activeScale.intervals),
    [rootNote, activeScale],
  )

  const scaleNoteSet = useMemo(() => new Set(scaleNotes), [scaleNotes])

  const handlePlayScale = () => {
    const baseMidi = 48 + getNoteIndex(rootNote) // C3..B3 range
    const midis = [...activeScale.intervals.map((i) => baseMidi + i), baseMidi + 12]
    audioEngine.playSequence(
      midis.map((m) => midiToFrequency(m)),
      260,
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 rounded-2xl border border-white/10 bg-[#121212] p-5 lg:grid-cols-12">
        {/* Root Selector */}
        <div className="lg:col-span-5">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
            1. Pilih Nada Dasar (Root)
          </p>
          <div className="flex flex-wrap gap-1.5">
            {CHROMATIC_NOTES_SHARP.map((note) => (
              <button
                key={note}
                type="button"
                onClick={() => setRootNote(note)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  rootNote === note
                    ? 'bg-[#D6A85F] text-[#090909]'
                    : 'bg-[#171717] text-[#A1A1AA] hover:text-white'
                }`}
              >
                {note}
              </button>
            ))}
          </div>
        </div>

        {/* Scale Type Selector */}
        <div className="lg:col-span-7">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
            2. Pilih Jenis Tangga Nada (Scale)
          </p>
          <div className="flex flex-wrap gap-2">
            {SCALE_DEFINITIONS.map((scale) => (
              <button
                key={scale.id}
                type="button"
                onClick={() => setScaleId(scale.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  scale.id === activeScale.id
                    ? 'border-[#D6A85F] bg-[#D6A85F]/15 text-[#D6A85F]'
                    : 'border-white/10 bg-[#171717] text-[#A1A1AA] hover:text-white'
                }`}
              >
                {scale.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scale Info + Audio */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#D6A85F]/30 bg-[#121212] p-6 md:flex-row md:items-center">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-display text-2xl font-bold text-white">
              {rootNote} {activeScale.name}
            </h3>
            <span className="rounded-full bg-[#171717] px-3 py-0.5 text-xs text-[#D6A85F]">
              {activeScale.indonesianName}
            </span>
          </div>
          <p className="text-sm text-[#A1A1AA]">{activeScale.description}</p>
          <p className="text-xs text-white/80">
            <strong className="text-[#D6A85F]">Formula:</strong> {activeScale.formulaText}
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-[#A1A1AA]">Nada:</span>
            {scaleNotes.map((n, i) => (
              <span
                key={n}
                className={`rounded-lg px-2.5 py-1 font-display text-xs font-bold ${
                  i === 0
                    ? 'bg-[#D6A85F] text-[#090909]'
                    : 'border border-white/10 bg-[#171717] text-white'
                }`}
              >
                {n}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handlePlayScale}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D6A85F] px-6 py-3 text-xs font-bold text-[#090909] transition hover:bg-[#e5be7e] cursor-pointer"
        >
          <Play className="h-4 w-4 fill-current" />
          Putar Tangga Nada
        </button>
      </div>

      {/* Scale Fretboard Map (Fret 0 to 14) */}
      <div className="rounded-3xl border border-white/10 bg-[#101010] p-4 sm:p-6 overflow-x-auto">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A1AA]">
          <span>Klik nada mana saja pada fretboard untuk mendengarkannya</span>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#D6A85F]" /> Root ({rootNote})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-white/25" /> Scale Tone
            </span>
          </div>
        </div>

        <div className="min-w-[820px]">
          <div className="mb-2 grid grid-cols-[80px_repeat(15,minmax(0,1fr))] text-center text-[11px] font-semibold text-[#A1A1AA]">
            <span className="text-left pl-2 text-[#D6A85F]">Senar</span>
            {Array.from({ length: 15 }).map((_, f) => (
              <span key={f} className={[3, 5, 7, 9, 12].includes(f) ? 'text-[#D6A85F]' : ''}>
                {f === 0 ? 'Open' : f}
              </span>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#181411] py-2">
            {STANDARD_TUNING_TOP_TO_BOTTOM.map((str, sIdx) => (
              <div
                key={str.stringNumber}
                className="relative grid grid-cols-[80px_repeat(15,minmax(0,1fr))] items-center"
              >
                <span className="z-10 px-3 py-2 text-xs font-semibold text-white">
                  {str.noteName}{str.octave}
                </span>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[80px] right-2 top-1/2 -translate-y-1/2 bg-white/30"
                  style={{ height: `${1 + sIdx * 0.35}px` }}
                />

                {Array.from({ length: 15 }).map((_, f) => {
                  const info = midiToNoteInfo(str.midi + f)
                  const inScale = scaleNoteSet.has(info.note)
                  const isRoot = info.note === rootNote
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => audioEngine.playGuitarNote(info.frequency, 1.2)}
                      className={`relative z-10 flex h-10 items-center justify-center border-r border-white/10 cursor-pointer ${
                        f === 0 ? 'border-r-4 border-r-[#D6A85F]/75 bg-black/20' : ''
                      }`}
                    >
                      {inScale && (
                        <span
                          className={`flex h-7 min-w-[28px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold transition hover:scale-110 ${
                            isRoot
                              ? 'bg-[#D6A85F] text-[#090909] shadow-md shadow-[#D6A85F]/40'
                              : 'border border-white/25 bg-[#27272a] text-white'
                          }`}
                        >
                          {info.note}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
