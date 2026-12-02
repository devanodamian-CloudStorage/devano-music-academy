import React from 'react'
import { Volume2 } from 'lucide-react'
import { type ChordDefinition, getChordFrequencies } from '../data/chordsData'
import { audioEngine } from '../utils/audioEngine'

interface ChordDiagramProps {
  chord: ChordDefinition
  compact?: boolean
  showNotes?: boolean
}

export const ChordDiagram: React.FC<ChordDiagramProps> = ({
  chord,
  compact = false,
  showNotes = true,
}) => {
  const activeFrets = chord.frets.filter((f) => f > 0)
  const minFret = activeFrets.length > 0 ? Math.min(...activeFrets) : 1
  const maxFret = activeFrets.length > 0 ? Math.max(...activeFrets) : 4
  const startFret = chord.baseFret ?? (maxFret > 4 ? minFret : 1)
  const fretCount = 4

  const width = compact ? 156 : 196
  const height = compact ? 176 : 216
  const padX = compact ? 24 : 30
  const padTop = compact ? 34 : 42
  const gridWidth = width - padX * 2
  const gridHeight = height - padTop - 22
  const stringGap = gridWidth / 5
  const fretGap = gridHeight / fretCount

  const handlePlay = () => {
    audioEngine.playChordStrum(getChordFrequencies(chord.frets))
  }

  return (
    <div className="group flex flex-col items-center rounded-2xl border border-white/10 bg-[#121212] p-4 transition-all duration-300 hover:border-[#D6A85F]/45 hover:bg-[#171717]">
      <div className="mb-2 flex w-full items-center justify-between gap-2">
        <div>
          <span className="font-display text-xl font-bold text-white">{chord.symbol}</span>
          <p className="text-xs text-[#A1A1AA]">{chord.name}</p>
        </div>
        <button
          type="button"
          onClick={handlePlay}
          title={`Dengarkan suara ${chord.name}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#D6A85F]/35 bg-[#D6A85F]/10 px-3 py-1 text-xs font-medium text-[#D6A85F] transition hover:bg-[#D6A85F] hover:text-[#090909] cursor-pointer"
        >
          <Volume2 className="h-3.5 w-3.5" />
          Play
        </button>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={compact ? 'w-36 h-40' : 'w-44 h-48'}
        aria-label={`Diagram chord ${chord.name}`}
      >
        {/* Base fret label if > 1 */}
        {startFret > 1 && (
          <text
            x={padX - 10}
            y={padTop + fretGap * 0.65}
            textAnchor="end"
            className="fill-[#D6A85F] text-[11px] font-semibold"
          >
            {startFret}fr
          </text>
        )}

        {/* Nut (thick bar at fret 1 if startFret === 1) */}
        <line
          x1={padX}
          y1={padTop}
          x2={padX + gridWidth}
          y2={padTop}
          stroke={startFret === 1 ? '#D6A85F' : '#52525B'}
          strokeWidth={startFret === 1 ? 4.5 : 1.5}
          strokeLinecap="round"
        />

        {/* Fret horizontal lines */}
        {Array.from({ length: fretCount }).map((_, idx) => {
          const y = padTop + (idx + 1) * fretGap
          return (
            <line
              key={`fret-${idx}`}
              x1={padX}
              y1={y}
              x2={padX + gridWidth}
              y2={y}
              stroke="#2E2E34"
              strokeWidth={1.25}
            />
          )
        })}

        {/* Vertical strings (6 to 1, left to right) */}
        {Array.from({ length: 6 }).map((_, sIdx) => {
          const x = padX + sIdx * stringGap
          return (
            <line
              key={`str-${sIdx}`}
              x1={x}
              y1={padTop}
              x2={x}
              y2={padTop + gridHeight}
              stroke="#52525B"
              strokeWidth={1.8 - sIdx * 0.14}
            />
          )
        })}

        {/* Barre indicator */}
        {chord.barre && (
          (() => {
            const relFret = chord.barre.fret - startFret + 1
            if (relFret < 1 || relFret > fretCount) return null
            const y = padTop + (relFret - 0.5) * fretGap
            const leftIdx = 6 - chord.barre.fromString
            const rightIdx = 6 - chord.barre.toString
            const x1 = padX + leftIdx * stringGap
            const x2 = padX + rightIdx * stringGap
            return (
              <line
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                stroke="#D6A85F"
                strokeWidth={compact ? 11 : 13}
                strokeLinecap="round"
                opacity={0.92}
              />
            )
          })()
        )}

        {/* Open / Muted markers & Finger dots */}
        {chord.frets.map((fret, idx) => {
          const x = padX + idx * stringGap
          if (fret === -1) {
            return (
              <text
                key={`mark-${idx}`}
                x={x}
                y={padTop - 10}
                textAnchor="middle"
                className="fill-[#71717A] text-[11px] font-bold"
              >
                ×
              </text>
            )
          }
          if (fret === 0) {
            return (
              <circle
                key={`mark-${idx}`}
                cx={x}
                cy={padTop - 13}
                r={4.2}
                fill="none"
                stroke="#D6A85F"
                strokeWidth={1.6}
              />
            )
          }

          const relFret = fret - startFret + 1
          if (relFret < 1 || relFret > fretCount) return null
          const y = padTop + (relFret - 0.5) * fretGap
          const fingerNum = chord.fingers[idx]

          return (
            <g key={`dot-${idx}`}>
              <circle
                cx={x}
                cy={y}
                r={compact ? 7 : 8.5}
                fill="#D6A85F"
                stroke="#090909"
                strokeWidth={1.5}
              />
              {fingerNum > 0 && (
                <text
                  x={x}
                  y={y + 3.5}
                  textAnchor="middle"
                  className="fill-[#090909] text-[10px] font-bold"
                >
                  {fingerNum}
                </text>
              )}
            </g>
          )
        })}

        {/* Bottom string names */}
        {['E', 'A', 'D', 'G', 'B', 'e'].map((label, idx) => (
          <text
            key={`lbl-${idx}`}
            x={padX + idx * stringGap}
            y={height - 5}
            textAnchor="middle"
            className="fill-[#71717A] text-[10px] font-medium"
          >
            {label}
          </text>
        ))}
      </svg>

      {showNotes && (
        <div className="mt-2 flex w-full items-center justify-between border-t border-white/10 pt-2.5 text-xs">
          <span className="text-[#A1A1AA]">
            Nada: <strong className="text-white">{chord.notes.join(' · ')}</strong>
          </span>
          <span className="rounded bg-white/5 px-2 py-0.5 text-[11px] text-[#D6A85F]">
            {chord.formula}
          </span>
        </div>
      )}
    </div>
  )
}
