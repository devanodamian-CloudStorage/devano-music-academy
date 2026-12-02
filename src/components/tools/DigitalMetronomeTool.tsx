import React, { useEffect, useRef, useState } from 'react'
import { Minus, Play, Plus, Square } from 'lucide-react'
import { audioEngine } from '../../utils/audioEngine'
import { getTempoLabel } from '../../utils/musicTheory'

const TIME_SIGNATURES = [
  { label: '4/4', beats: 4 },
  { label: '3/4', beats: 3 },
  { label: '2/4', beats: 2 },
  { label: '6/8', beats: 6 },
]

export const DigitalMetronomeTool: React.FC = () => {
  const [bpm, setBpm] = useState<number>(100)
  const [beatsPerBar, setBeatsPerBar] = useState<number>(4)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [currentBeat, setCurrentBeat] = useState<number>(0)

  const bpmRef = useRef(bpm)
  const beatsRef = useRef(beatsPerBar)
  const nextNoteTimeRef = useRef<number>(0)
  const beatCounterRef = useRef<number>(0)
  const timerIdRef = useRef<number | null>(null)
  const tapTimesRef = useRef<number[]>([])

  useEffect(() => {
    bpmRef.current = bpm
  }, [bpm])

  useEffect(() => {
    beatsRef.current = beatsPerBar
    beatCounterRef.current = 0
  }, [beatsPerBar])

  useEffect(() => {
    if (!isPlaying) {
      if (timerIdRef.current !== null) {
        window.clearInterval(timerIdRef.current)
        timerIdRef.current = null
      }
      beatCounterRef.current = 0
      return
    }

    const ctx = audioEngine.getContext()
    if (!ctx) return

    nextNoteTimeRef.current = ctx.currentTime + 0.05
    beatCounterRef.current = 0

    const scheduleAheadTime = 0.12
    const lookaheadMs = 25

    const scheduler = () => {
      const activeCtx = audioEngine.getContext()
      if (!activeCtx) return
      while (nextNoteTimeRef.current < activeCtx.currentTime + scheduleAheadTime) {
        const beatIndex = beatCounterRef.current % beatsRef.current
        const isAccent = beatIndex === 0
        audioEngine.playMetronomeClick(isAccent, nextNoteTimeRef.current)

        const displayBeat = beatIndex + 1
        const delayMs = Math.max(0, (nextNoteTimeRef.current - activeCtx.currentTime) * 1000)
        window.setTimeout(() => {
          setCurrentBeat(displayBeat)
        }, delayMs)

        const secondsPerBeat = 60.0 / bpmRef.current
        nextNoteTimeRef.current += secondsPerBeat
        beatCounterRef.current += 1
      }
    }

    scheduler()
    timerIdRef.current = window.setInterval(scheduler, lookaheadMs)

    return () => {
      if (timerIdRef.current !== null) {
        window.clearInterval(timerIdRef.current)
        timerIdRef.current = null
      }
    }
  }, [isPlaying])

  const adjustBpm = (delta: number) => {
    setBpm((prev) => Math.min(240, Math.max(40, prev + delta)))
  }

  const handleTapTempo = () => {
    const now = performance.now()
    const recent = tapTimesRef.current.filter((t) => now - t < 2500)
    recent.push(now)
    tapTimesRef.current = recent

    if (recent.length >= 2) {
      const intervals: number[] = []
      for (let i = 1; i < recent.length; i++) {
        intervals.push(recent[i] - recent[i - 1])
      }
      const avgMs = intervals.reduce((a, b) => a + b, 0) / intervals.length
      const calculatedBpm = Math.round(60000 / avgMs)
      if (calculatedBpm >= 40 && calculatedBpm <= 240) {
        setBpm(calculatedBpm)
      }
    }
  }

  const tempoLabel = getTempoLabel(bpm)

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-[#121212] p-6 sm:p-10">
      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6A85F]">
          STUDIO DIGITAL METRONOME
        </span>
        <div className="mt-4 flex items-baseline justify-center gap-2">
          <span className="font-display text-7xl font-bold tracking-tight text-white">
            {bpm}
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
            BPM
          </span>
        </div>
        <p className="mt-1 font-editorial text-xl italic text-[#A1A1AA]">
          {tempoLabel}
        </p>
      </div>

      {/* Visual Beat Indicators */}
      <div className="my-8 flex items-center justify-center gap-4">
        {Array.from({ length: beatsPerBar }).map((_, idx) => {
          const beatNum = idx + 1
          const active = isPlaying && currentBeat === beatNum
          const isAccent = beatNum === 1
          return (
            <div key={beatNum} className="flex flex-col items-center gap-2">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full border-2 font-display text-sm font-bold transition-all duration-100 sm:h-14 sm:w-14 ${
                  active
                    ? isAccent
                      ? 'scale-110 border-[#D6A85F] bg-[#D6A85F] text-[#090909] shadow-lg shadow-[#D6A85F]/50'
                      : 'scale-105 border-white bg-white text-[#090909] shadow-md shadow-white/30'
                    : isAccent
                      ? 'border-[#D6A85F]/40 bg-[#171717] text-[#D6A85F]'
                      : 'border-white/15 bg-[#171717] text-[#A1A1AA]'
                }`}
              >
                {beatNum}
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                {isAccent ? 'Accent' : 'Beat'}
              </span>
            </div>
          )
        })}
      </div>

      {/* BPM Slider & Fine Controls */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => adjustBpm(-5)}
            aria-label="Kurangi 5 BPM"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#171717] text-white transition hover:border-[#D6A85F] cursor-pointer"
          >
            <Minus className="h-4 w-4" />
          </button>

          <input
            type="range"
            min={40}
            max={240}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            aria-label="Pengaturan BPM"
            className="h-2 w-full cursor-pointer accent-[#D6A85F]"
          />

          <button
            type="button"
            onClick={() => adjustBpm(5)}
            aria-label="Tambah 5 BPM"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#171717] text-white transition hover:border-[#D6A85F] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {/* Preset BPM Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[60, 75, 90, 100, 120, 140, 160].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setBpm(preset)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                bpm === preset
                  ? 'bg-[#D6A85F] text-[#090909]'
                  : 'bg-[#171717] text-[#A1A1AA] hover:text-white'
              }`}
            >
              {preset} BPM
            </button>
          ))}
        </div>
      </div>

      {/* Time Signature + Play/Stop + Tap Tempo */}
      <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#A1A1AA]">Birama:</span>
          {TIME_SIGNATURES.map((ts) => (
            <button
              key={ts.label}
              type="button"
              onClick={() => {
                setBeatsPerBar(ts.beats)
                setCurrentBeat(0)
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                beatsPerBar === ts.beats
                  ? 'border border-[#D6A85F] bg-[#D6A85F]/15 text-[#D6A85F]'
                  : 'border border-white/10 bg-[#171717] text-[#A1A1AA] hover:text-white'
              }`}
            >
              {ts.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleTapTempo}
            className="rounded-full border border-white/20 bg-[#171717] px-5 py-2.5 text-xs font-semibold text-white transition hover:border-[#D6A85F] hover:text-[#D6A85F] cursor-pointer"
          >
            Tap Tempo
          </button>

          <button
            type="button"
            onClick={() =>
              setIsPlaying((p) => {
                if (p) setCurrentBeat(0)
                return !p
              })
            }
            className={`inline-flex items-center gap-2 rounded-full px-7 py-2.5 text-sm font-bold transition cursor-pointer ${
              isPlaying
                ? 'bg-rose-500 text-white hover:bg-rose-600'
                : 'bg-[#D6A85F] text-[#090909] hover:bg-[#e5be7e]'
            }`}
          >
            {isPlaying ? (
              <>
                <Square className="h-4 w-4 fill-current" />
                Stop
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                Play
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
