import React, { useMemo, useState } from 'react'
import { Volume2 } from 'lucide-react'
import { CHORD_LIBRARY, getChordFrequencies } from '../../data/chordsData'
import { ChordDiagram } from '../ChordDiagram'
import { audioEngine } from '../../utils/audioEngine'
import { midiToNoteInfo, STANDARD_TUNING_TOP_TO_BOTTOM } from '../../utils/musicTheory'

export const ChordExplorerTool: React.FC = () => {
  const [selectedId, setSelectedId] = useState(CHORD_LIBRARY[0].id)

  const chord = useMemo(
    () => CHORD_LIBRARY.find((c) => c.id === selectedId) ?? CHORD_LIBRARY[0],
    [selectedId],
  )

  const normalizedNotes = useMemo(() => {
    const mapEquiv: Record<string, string> = {
      Db: 'C#',
      Eb: 'D#',
      Gb: 'F#',
      Ab: 'G#',
      Bb: 'A#',
    }
    return new Set(chord.notes.map((n) => mapEquiv[n] ?? n))
  }, [chord])

  const rootNorm = useMemo(() => {
    const mapEquiv: Record<string, string> = {
      Db: 'C#',
      Eb: 'D#',
      Gb: 'F#',
      Ab: 'G#',
      Bb: 'A#',
    }
    return mapEquiv[chord.root] ?? chord.root
  }, [chord])

  return (
    <div className="space-y-6">
      {/* Chord Selector Buttons */}
      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
            Pilih Chord untuk Dieksplorasi
          </span>
          <button
            type="button"
            onClick={() => audioEngine.playChordStrum(getChordFrequencies(chord.frets))}
            className="inline-flex items-center gap-2 rounded-full bg-[#D6A85F] px-4 py-1.5 text-xs font-bold text-[#090909] transition hover:bg-[#e5be7e] cursor-pointer"
          >
            <Volume2 className="h-3.5 w-3.5" />
            Strum {chord.symbol}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {CHORD_LIBRARY.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedId(item.id)
                audioEngine.playChordStrum(getChordFrequencies(item.frets))
              }}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                item.id === chord.id
                  ? 'border-[#D6A85F] bg-[#D6A85F] text-[#090909]'
                  : 'border-white/10 bg-[#171717] text-[#A1A1AA] hover:border-white/25 hover:text-white'
              }`}
            >
              {item.symbol}
            </button>
          ))}
        </div>
      </div>

      {/* Main Inspector Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <ChordDiagram chord={chord} />
        </div>

        <div className="space-y-5 rounded-3xl border border-white/10 bg-[#121212] p-6 lg:col-span-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
              {chord.quality} · {chord.difficulty}
            </span>
            <h3 className="mt-1 font-display text-3xl font-bold text-white">
              {chord.name} ({chord.symbol})
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              {chord.description}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#0d0d0d] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
                Nada Penyusun Chord
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {chord.notes.map((n, idx) => (
                  <span
                    key={n}
                    className={`rounded-lg px-3 py-1 font-display text-sm font-bold ${
                      idx === 0
                        ? 'bg-[#D6A85F] text-[#090909]'
                        : 'border border-white/10 bg-[#171717] text-white'
                    }`}
                  >
                    {n} {idx === 0 ? '(Root)' : ''}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d0d0d] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
                Struktur &amp; Formula Interval
              </p>
              <p className="mt-2 font-display text-lg font-bold text-white">
                {chord.formula}
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Susunan derajat nada relatif terhadap Root {chord.root}.
              </p>
            </div>
          </div>

          {/* Fretboard Visualization */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
                Visualisasi Nada Chord di Fretboard (Fret 0–12)
              </p>
              <div className="flex items-center gap-3 text-[11px] text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D6A85F]" /> Posisi Voicing Aktif
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border border-[#D6A85F] bg-[#D6A85F]/20" /> Nada Chord Lainnya
                </span>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#181411] p-3">
              <div className="min-w-[660px]">
                <div className="mb-1 grid grid-cols-[54px_repeat(13,minmax(0,1fr))] text-center text-[10px] text-[#A1A1AA]">
                  <span>Senar</span>
                  {Array.from({ length: 13 }).map((_, f) => (
                    <span key={f}>{f}</span>
                  ))}
                </div>
                {STANDARD_TUNING_TOP_TO_BOTTOM.map((str) => {
                  // chord.frets is Low E (idx 0) to High e (idx 5), whereas str.stringNumber 1 is High e
                  const chordVoicingFret = chord.frets[6 - str.stringNumber]
                  return (
                    <div
                      key={str.stringNumber}
                      className="grid grid-cols-[54px_repeat(13,minmax(0,1fr))] items-center border-b border-white/5 last:border-b-0"
                    >
                      <span className="py-1.5 text-xs font-semibold text-white">
                        {str.noteName}
                      </span>
                      {Array.from({ length: 13 }).map((_, f) => {
                        const info = midiToNoteInfo(str.midi + f)
                        const isVoicing = chordVoicingFret === f
                        const inChord = normalizedNotes.has(info.note)
                        const isRoot = info.note === rootNorm
                        return (
                          <button
                            key={f}
                            type="button"
                            onClick={() => audioEngine.playGuitarNote(info.frequency, 1.3)}
                            className={`flex h-8 items-center justify-center border-r border-white/10 cursor-pointer ${
                              f === 0 ? 'border-r-2 border-r-[#D6A85F]/60' : ''
                            }`}
                          >
                            {(isVoicing || inChord) && (
                              <span
                                className={`flex h-6 min-w-[24px] items-center justify-center rounded-full px-1 text-[10px] font-bold ${
                                  isVoicing
                                    ? 'bg-[#D6A85F] text-[#090909]'
                                    : isRoot
                                      ? 'border border-[#D6A85F] bg-[#D6A85F]/25 text-[#D6A85F]'
                                      : 'bg-white/15 text-white'
                                }`}
                              >
                                {info.note}
                              </span>
                            )}
                          </button>
                        )
                      })}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
