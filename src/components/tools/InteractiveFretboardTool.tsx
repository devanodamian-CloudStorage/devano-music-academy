import React, { useState } from 'react'
import { Volume2, Eye, EyeOff } from 'lucide-react'
import {
  getIntervalRelation,
  midiToNoteInfo,
  STANDARD_TUNING_TOP_TO_BOTTOM,
} from '../../utils/musicTheory'
import { audioEngine } from '../../utils/audioEngine'

const FRET_COUNT = 15 // 0 (open) to 14 (14 frets, >= 12)
const FRET_MARKERS = new Set([3, 5, 7, 9, 12])

export const InteractiveFretboardTool: React.FC = () => {
  const [selectedCell, setSelectedCell] = useState<{
    stringIndex: number
    fret: number
  }>({ stringIndex: 5, fret: 3 }) // Default G2 on low E string fret 3
  const [showAllNoteNames, setShowAllNoteNames] = useState(true)
  const [highlightSameNote, setHighlightSameNote] = useState(true)

  const selectedString = STANDARD_TUNING_TOP_TO_BOTTOM[selectedCell.stringIndex]
  const selectedMidi = selectedString.midi + selectedCell.fret
  const selectedInfo = midiToNoteInfo(selectedMidi)
  const tuningRelation = getIntervalRelation(selectedString.midi, selectedMidi)

  const handleFretClick = (stringIndex: number, fret: number) => {
    setSelectedCell({ stringIndex, fret })
    const str = STANDARD_TUNING_TOP_TO_BOTTOM[stringIndex]
    const info = midiToNoteInfo(str.midi + fret)
    audioEngine.playGuitarNote(info.frequency, 1.5)
  }

  return (
    <div className="space-y-6">
      {/* Control & Selected Note Inspector */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#D6A85F]/35 bg-[#121212] p-5 lg:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
                Nada Dipilih
              </span>
              <div className="mt-1 flex items-baseline gap-3">
                <h3 className="font-display text-4xl font-bold text-white">
                  {selectedInfo.enharmonic}
                </h3>
                <span className="rounded-full border border-white/10 bg-[#171717] px-3 py-0.5 text-xs text-[#A1A1AA]">
                  Oktaf {selectedInfo.octave} · {selectedInfo.frequency.toFixed(1)} Hz
                </span>
              </div>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Posisi:{' '}
                <strong className="text-white">
                  Senar {selectedString.stringNumber} ({selectedString.noteName}
                  {selectedString.octave}) —{' '}
                  {selectedCell.fret === 0 ? 'Open String (Fret 0)' : `Fret ${selectedCell.fret}`}
                </strong>
              </p>
              <p className="mt-1 text-sm text-[#D6A85F]">
                Hubungan dengan Standard Tuning: <strong>{tuningRelation}</strong>
              </p>
            </div>

            <button
              type="button"
              onClick={() => audioEngine.playGuitarNote(selectedInfo.frequency, 1.8)}
              className="inline-flex items-center gap-2 rounded-full bg-[#D6A85F] px-5 py-2.5 text-xs font-bold text-[#090909] transition hover:bg-[#e5be7e] cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
              Bunyikan Nada
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#121212] p-5 lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
            Opsi Tampilan Fretboard
          </p>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setShowAllNoteNames((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#171717] px-3.5 py-2 text-xs text-white transition hover:border-[#D6A85F]/50 cursor-pointer"
            >
              <span>Tampilkan Nama Semua Nada</span>
              {showAllNoteNames ? (
                <Eye className="h-4 w-4 text-[#D6A85F]" />
              ) : (
                <EyeOff className="h-4 w-4 text-[#A1A1AA]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setHighlightSameNote((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#171717] px-3.5 py-2 text-xs text-white transition hover:border-[#D6A85F]/50 cursor-pointer"
            >
              <span>Sorot Nada Sama di Seluruh Neck</span>
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  highlightSameNote ? 'bg-[#D6A85F]' : 'bg-white/20'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive 6-String x 15-Fret Neck */}
      <div className="rounded-3xl border border-white/10 bg-[#101010] p-4 sm:p-6 overflow-x-auto">
        <div className="min-w-[820px]">
          {/* Fret Numbers Header */}
          <div className="mb-2 grid grid-cols-[90px_repeat(15,minmax(0,1fr))] items-center text-center text-[11px] font-semibold text-[#A1A1AA]">
            <span className="text-left pl-1 text-[#D6A85F]">Senar</span>
            {Array.from({ length: FRET_COUNT }).map((_, fret) => (
              <span
                key={`hdr-${fret}`}
                className={FRET_MARKERS.has(fret) ? 'text-[#D6A85F] font-bold' : ''}
              >
                {fret === 0 ? 'Open' : fret}
              </span>
            ))}
          </div>

          {/* Strings Rows */}
          <div className="relative rounded-2xl border border-white/10 bg-[#181411] py-2">
            {STANDARD_TUNING_TOP_TO_BOTTOM.map((str, sIdx) => (
              <div
                key={str.stringNumber}
                className="relative grid grid-cols-[90px_repeat(15,minmax(0,1fr))] items-center"
              >
                {/* String Label */}
                <div className="z-10 flex items-center gap-2 px-3 py-2.5 text-xs font-semibold text-white">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#27272a] text-[10px] text-[#D6A85F]">
                    {str.stringNumber}
                  </span>
                  <span>{str.noteName}{str.octave}</span>
                </div>

                {/* String horizontal metallic line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[90px] right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#d4d4d8]/50 via-[#e4e4e7]/70 to-[#d4d4d8]/50"
                  style={{ height: `${1 + sIdx * 0.35}px` }}
                />

                {/* Fret Cells */}
                {Array.from({ length: FRET_COUNT }).map((_, fret) => {
                  const midi = str.midi + fret
                  const info = midiToNoteInfo(midi)
                  const isExactSelected =
                    selectedCell.stringIndex === sIdx && selectedCell.fret === fret
                  const isSamePitchClass =
                    highlightSameNote && info.note === selectedInfo.note && !isExactSelected

                  return (
                    <button
                      key={`${str.stringNumber}-${fret}`}
                      type="button"
                      onClick={() => handleFretClick(sIdx, fret)}
                      title={`Senar ${str.stringNumber} Fret ${fret}: ${info.fullName}`}
                      className={`relative z-10 flex h-10 items-center justify-center border-r cursor-pointer transition ${
                        fret === 0
                          ? 'border-r-[4px] border-r-[#D6A85F]/75 bg-black/25'
                          : 'border-r-white/15 hover:bg-white/5'
                      }`}
                    >
                      <span
                        className={`flex h-7 min-w-[28px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold transition ${
                          isExactSelected
                            ? 'scale-110 bg-[#D6A85F] text-[#090909] shadow-lg shadow-[#D6A85F]/40'
                            : isSamePitchClass
                              ? 'border border-[#D6A85F] bg-[#D6A85F]/20 text-[#D6A85F]'
                              : showAllNoteNames
                                ? 'bg-[#121212]/90 text-white/85 hover:bg-[#27272a]'
                                : 'bg-transparent text-transparent hover:bg-white/15 hover:text-white'
                        }`}
                      >
                        {info.note}
                      </span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>

          {/* Fretboard Inlay Dots Footer */}
          <div className="mt-2 grid grid-cols-[90px_repeat(15,minmax(0,1fr))] items-center">
            <span />
            {Array.from({ length: FRET_COUNT }).map((_, fret) => (
              <div key={`dot-${fret}`} className="flex justify-center gap-1">
                {fret === 12 ? (
                  <>
                    <span className="h-2 w-2 rounded-full bg-[#D6A85F]/70" />
                    <span className="h-2 w-2 rounded-full bg-[#D6A85F]/70" />
                  </>
                ) : FRET_MARKERS.has(fret) ? (
                  <span className="h-2 w-2 rounded-full bg-white/30" />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reference relationship to all 6 open strings */}
      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6A85F]">
          Posisi Nada “{selectedInfo.note}” pada Standard Tuning Open Strings
        </p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {STANDARD_TUNING_TOP_TO_BOTTOM.map((str) => {
            const firstMatchFret = Array.from({ length: 12 }).findIndex(
              (_, f) => midiToNoteInfo(str.midi + f).note === selectedInfo.note,
            )
            return (
              <div
                key={str.stringNumber}
                className="rounded-xl border border-white/10 bg-[#0d0d0d] p-3 text-xs"
              >
                <span className="text-[#A1A1AA]">
                  Senar {str.stringNumber} ({str.noteName})
                </span>
                <p className="mt-1 font-display font-bold text-white">
                  {firstMatchFret === 0 ? 'Open String (0)' : `Fret ${firstMatchFret}`}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
