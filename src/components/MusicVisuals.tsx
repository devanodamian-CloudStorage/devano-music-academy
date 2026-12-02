import React from 'react'
import type { TheoryVisualType } from '../data/musicTheory'

export const SoundWaveDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  const heights = [18, 34, 24, 48, 32, 58, 40, 26, 52, 36, 22, 44, 28, 16]
  return (
    <div className={`flex items-center gap-1.5 ${className}`} aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className="w-1 rounded-full bg-gradient-to-t from-[#D6A85F]/30 via-[#D6A85F] to-[#f4d7a1]"
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  )
}

export const GuitarAnatomyDiagram: React.FC = () => {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
          Anatomi Gitar
        </span>
        <span className="text-xs text-[#A1A1AA]">Headstock → Neck → Body</span>
      </div>
      <svg viewBox="0 0 760 220" className="w-full h-auto" aria-label="Diagram bagian-bagian gitar">
        {/* Background studio subtle grid */}
        <rect x="0" y="0" width="760" height="220" rx="14" fill="#0d0d0d" />

        {/* Body silhouette */}
        <path
          d="M 430 60 C 480 45, 530 70, 560 72 C 615 72, 680 35, 705 78 C 722 110, 722 140, 705 168 C 680 205, 615 170, 560 170 C 530 172, 480 195, 430 180 C 395 168, 388 140, 392 120 C 388 100, 395 72, 430 60 Z"
          fill="#171717"
          stroke="#D6A85F"
          strokeWidth="1.5"
        />

        {/* Soundhole */}
        <circle cx="485" cy="120" r="34" fill="#090909" stroke="#D6A85F" strokeWidth="1.4" />
        <circle cx="485" cy="120" r="39" fill="none" stroke="#D6A85F" strokeOpacity="0.35" strokeDasharray="3 3" />

        {/* Bridge & Saddle */}
        <rect x="575" y="96" width="24" height="48" rx="4" fill="#27272a" stroke="#D6A85F" strokeWidth="1.2" />
        <line x1="584" y1="100" x2="584" y2="140" stroke="#ffffff" strokeWidth="2" />

        {/* Neck & Fretboard */}
        <rect x="135" y="102" width="320" height="36" fill="#1f1f23" stroke="#52525b" strokeWidth="1" />
        {/* Nut */}
        <line x1="138" y1="102" x2="138" y2="138" stroke="#D6A85F" strokeWidth="3.5" />
        {/* Fret wires */}
        {[165, 192, 218, 243, 267, 290, 312, 333, 353, 372, 390, 407].map((x, idx) => (
          <line key={idx} x1={x} y1="102" x2={x} y2="138" stroke="#71717a" strokeWidth="1" />
        ))}
        {/* Inlays */}
        {[205, 255, 301, 343].map((x, idx) => (
          <circle key={idx} cx={x} cy="120" r="2.6" fill="#D6A85F" opacity="0.7" />
        ))}

        {/* Headstock & Tuning Pegs */}
        <path
          d="M 55 96 L 135 102 L 135 138 L 55 144 C 42 142, 42 98, 55 96 Z"
          fill="#171717"
          stroke="#D6A85F"
          strokeWidth="1.4"
        />
        {[68, 92, 116].map((x, idx) => (
          <g key={idx}>
            <circle cx={x} cy="89" r="5" fill="#D6A85F" />
            <circle cx={x} cy="151" r="5" fill="#D6A85F" />
          </g>
        ))}

        {/* 6 Strings */}
        {[106, 111.5, 117, 123, 128.5, 134].map((y, idx) => (
          <line
            key={idx}
            x1="75"
            y1={y}
            x2="584"
            y2={y}
            stroke="#e4e4e7"
            strokeOpacity="0.6"
            strokeWidth={0.7 + idx * 0.14}
          />
        ))}

        {/* Callout labels */}
        <g className="fill-white text-[11px] font-medium">
          <line x1="90" y1="84" x2="90" y2="34" stroke="#D6A85F" strokeOpacity="0.6" strokeDasharray="2 2" />
          <text x="90" y="26" textAnchor="middle" fill="#D6A85F">Headstock &amp; Tuning Pegs</text>

          <line x1="138" y1="142" x2="138" y2="190" stroke="#D6A85F" strokeOpacity="0.6" strokeDasharray="2 2" />
          <text x="138" y="204" textAnchor="middle" fill="#A1A1AA">Nut</text>

          <line x1="280" y1="100" x2="280" y2="34" stroke="#D6A85F" strokeOpacity="0.6" strokeDasharray="2 2" />
          <text x="280" y="26" textAnchor="middle" fill="#ffffff">Neck, Fretboard &amp; Frets</text>

          <line x1="485" y1="84" x2="485" y2="34" stroke="#D6A85F" strokeOpacity="0.6" strokeDasharray="2 2" />
          <text x="485" y="26" textAnchor="middle" fill="#D6A85F">Soundhole / Pickups</text>

          <line x1="586" y1="146" x2="586" y2="190" stroke="#D6A85F" strokeOpacity="0.6" strokeDasharray="2 2" />
          <text x="586" y="204" textAnchor="middle" fill="#A1A1AA">Bridge &amp; Saddle</text>

          <text x="662" y="198" textAnchor="middle" fill="#ffffff">Body</text>
        </g>
      </svg>
    </div>
  )
}

export const TheoryVisual: React.FC<{
  type: TheoryVisualType
  caption: string
}> = ({ type, caption }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101010] p-4">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
          Ilustrasi Visual
        </span>
      </div>

      <svg viewBox="0 0 560 170" className="w-full h-auto rounded-xl bg-[#090909]" aria-label={caption}>
        {(type === 'soundwave' || type === 'timbre') && (
          <g>
            <line x1="24" y1="85" x2="536" y2="85" stroke="#27272a" strokeWidth="1" />
            <path
              d="M 24 85 Q 60 20, 96 85 T 168 85 T 240 85 T 312 85 T 384 85 T 456 85 T 528 85"
              fill="none"
              stroke="#D6A85F"
              strokeWidth="2.5"
            />
            {type === 'timbre' && (
              <path
                d="M 24 85 C 45 35, 65 135, 96 85 C 125 35, 145 135, 168 85 C 195 30, 215 140, 240 85 C 265 30, 290 135, 312 85 C 340 40, 365 130, 384 85 C 410 35, 435 130, 456 85 C 485 45, 510 120, 528 85"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
            )}
            <text x="28" y="28" className="fill-[#A1A1AA] text-[11px]">
              {type === 'timbre' ? 'Fundamental Wave (Gold) + Overtone Harmonics (White)' : 'Periodic Sound Wave (Stable Pitch) vs Silence'}
            </text>
          </g>
        )}

        {(type === 'elements' || type === 'arrangement') && (
          <g>
            {[
              { x: 30, y: 28, w: 150, title: type === 'elements' ? 'MELODY' : 'HIGH / LEAD', sub: type === 'elements' ? 'Horizontal Pitch Line' : 'Vocal & Lead Guitar' },
              { x: 205, y: 28, w: 150, title: type === 'elements' ? 'HARMONY' : 'MID / CHORDS', sub: type === 'elements' ? 'Vertical Chords' : 'Rhythm Guitar & Keys' },
              { x: 380, y: 28, w: 150, title: type === 'elements' ? 'RHYTHM & TEMPO' : 'LOW / GROOVE', sub: type === 'elements' ? 'Time & Beat Pulse' : 'Bass & Kick Drum' },
            ].map((box, i) => (
              <g key={i}>
                <rect x={box.x} y={box.y} width={box.w} height="106" rx="10" fill="#171717" stroke="#D6A85F" strokeOpacity="0.45" />
                <text x={box.x + box.w / 2} y="70" textAnchor="middle" className="fill-[#D6A85F] text-[12px] font-bold">
                  {box.title}
                </text>
                <text x={box.x + box.w / 2} y="92" textAnchor="middle" className="fill-[#A1A1AA] text-[10px]">
                  {box.sub}
                </text>
              </g>
            ))}
          </g>
        )}

        {type === 'melody' && (
          <g>
            {[45, 70, 95, 120, 145].map((y, idx) => (
              <line key={idx} x1="28" y1={y} x2="532" y2={y} stroke="#27272a" strokeWidth="1" />
            ))}
            <polyline
              points="60,132 135,108 210,82 285,54 360,82 435,70 500,108"
              fill="none"
              stroke="#D6A85F"
              strokeWidth="2.5"
            />
            {[
              [60, 132, 'C'],
              [135, 108, 'D'],
              [210, 82, 'E'],
              [285, 54, 'G'],
              [360, 82, 'E'],
              [435, 70, 'F'],
              [500, 108, 'C'],
            ].map(([cx, cy, lbl], idx) => (
              <g key={idx}>
                <circle cx={Number(cx)} cy={Number(cy)} r="10" fill="#171717" stroke="#D6A85F" strokeWidth="2" />
                <text x={Number(cx)} y={Number(cy) + 3.5} textAnchor="middle" className="fill-white text-[10px] font-bold">
                  {lbl}
                </text>
              </g>
            ))}
          </g>
        )}

        {(type === 'harmony' || type === 'chord-triad') && (
          <g>
            {[
              { x: 45, label: 'Major (1-3-5)', notes: ['G (5)', 'E (3)', 'C (1)'] },
              { x: 175, label: 'Minor (1-b3-5)', notes: ['G (5)', 'Eb (b3)', 'C (1)'] },
              { x: 305, label: 'Dim (1-b3-b5)', notes: ['Gb (b5)', 'Eb (b3)', 'C (1)'] },
              { x: 435, label: 'Maj7 (1-3-5-7)', notes: ['B (7)', 'G (5)', 'E (3)', 'C (1)'] },
            ].map((col, idx) => (
              <g key={idx}>
                <text x={col.x + 42} y="24" textAnchor="middle" className="fill-[#D6A85F] text-[10px] font-semibold">
                  {col.label}
                </text>
                {col.notes.map((n, nIdx) => (
                  <g key={nIdx}>
                    <rect
                      x={col.x}
                      y={36 + nIdx * 28}
                      width="84"
                      height="22"
                      rx="6"
                      fill={nIdx === col.notes.length - 1 ? '#D6A85F' : '#171717'}
                      stroke="#D6A85F"
                      strokeOpacity="0.4"
                    />
                    <text
                      x={col.x + 42}
                      y={51 + nIdx * 28}
                      textAnchor="middle"
                      className={`text-[10px] font-semibold ${nIdx === col.notes.length - 1 ? 'fill-[#090909]' : 'fill-white'}`}
                    >
                      {n}
                    </text>
                  </g>
                ))}
              </g>
            ))}
          </g>
        )}

        {(type === 'rhythm' || type === 'tempo' || type === 'dynamics') && (
          <g>
            {type === 'rhythm' && (
              <>
                <text x="28" y="30" className="fill-[#D6A85F] text-[11px] font-semibold">
                  Birama 4/4 — Subdivisi Ketukan
                </text>
                {[0, 1, 2, 3].map((beat) => (
                  <g key={beat}>
                    <rect
                      x={36 + beat * 124}
                      y={50}
                      width="112"
                      height="42"
                      rx="8"
                      fill={beat === 0 ? '#D6A85F' : '#171717'}
                      stroke="#D6A85F"
                      strokeOpacity="0.5"
                    />
                    <text
                      x={92 + beat * 124}
                      y={76}
                      textAnchor="middle"
                      className={`text-[12px] font-bold ${beat === 0 ? 'fill-[#090909]' : 'fill-white'}`}
                    >
                      Beat {beat + 1}
                    </text>
                    <rect x={36 + beat * 124} y={104} width="52" height="28" rx="6" fill="#18181b" stroke="#3f3f46" />
                    <text x={62 + beat * 124} y={122} textAnchor="middle" className="fill-[#A1A1AA] text-[10px]">
                      {beat + 1}
                    </text>
                    <rect x={96 + beat * 124} y={104} width="52" height="28" rx="6" fill="#18181b" stroke="#3f3f46" />
                    <text x={122 + beat * 124} y={122} textAnchor="middle" className="fill-[#D6A85F] text-[10px]">
                      &amp;
                    </text>
                  </g>
                ))}
              </>
            )}
            {type === 'tempo' && (
              <>
                <text x="28" y="34" className="fill-[#D6A85F] text-[11px] font-semibold">
                  Spektrum Tempo (BPM)
                </text>
                <rect x="28" y="65" width="504" height="16" rx="8" fill="#171717" stroke="#3f3f46" />
                <rect x="28" y="65" width="320" height="16" rx="8" fill="url(#goldGrad)" />
                <defs>
                  <linearGradient id="goldGrad" x1="0" x2="1">
                    <stop offset="0%" stopColor="#7c5d2f" />
                    <stop offset="100%" stopColor="#D6A85F" />
                  </linearGradient>
                </defs>
                {[
                  { x: 40, lbl: 'Largo', bpm: '45 BPM' },
                  { x: 150, lbl: 'Adagio', bpm: '68 BPM' },
                  { x: 265, lbl: 'Moderato', bpm: '100 BPM' },
                  { x: 385, lbl: 'Allegro', bpm: '132 BPM' },
                  { x: 495, lbl: 'Presto', bpm: '176 BPM' },
                ].map((t, idx) => (
                  <g key={idx}>
                    <circle cx={t.x} cy="73" r="6" fill="#ffffff" stroke="#090909" strokeWidth="2" />
                    <text x={t.x} y="110" textAnchor="middle" className="fill-white text-[11px] font-semibold">
                      {t.lbl}
                    </text>
                    <text x={t.x} y="128" textAnchor="middle" className="fill-[#D6A85F] text-[10px]">
                      {t.bpm}
                    </text>
                  </g>
                ))}
              </>
            )}
            {type === 'dynamics' && (
              <>
                <text x="28" y="32" className="fill-[#D6A85F] text-[11px] font-semibold">
                  Crescendo (&lt;) &amp; Decrescendo (&gt;)
                </text>
                <polygon points="48,92 250,50 250,134" fill="#D6A85F" fillOpacity="0.22" stroke="#D6A85F" strokeWidth="1.5" />
                <polygon points="512,92 310,50 310,134" fill="#ffffff" fillOpacity="0.1" stroke="#A1A1AA" strokeWidth="1.5" />
                <text x="48" y="152" className="fill-[#A1A1AA] text-[11px]">pp · p (Soft)</text>
                <text x="280" y="152" textAnchor="middle" className="fill-[#D6A85F] text-[11px] font-bold">f · ff (Loud Peak)</text>
                <text x="512" y="152" textAnchor="end" className="fill-[#A1A1AA] text-[11px]">p · pp (Soft)</text>
              </>
            )}
          </g>
        )}

        {type === 'notation' && (
          <g>
            {/* 5-line staff */}
            <text x="28" y="24" className="fill-[#D6A85F] text-[10px] font-semibold">STANDARD STAFF (5 Garis)</text>
            {[36, 48, 60, 72, 84].map((y, i) => (
              <line key={i} x1="28" y1={y} x2="260" y2={y} stroke="#52525b" strokeWidth="1" />
            ))}
            {[
              [80, 72],
              [125, 66],
              [170, 60],
              [215, 48],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <ellipse cx={cx} cy={cy} rx="7" ry="5" fill="#D6A85F" />
                <line x1={cx + 6} y1={cy} x2={cx + 6} y2={cy - 24} stroke="#D6A85F" strokeWidth="1.5" />
              </g>
            ))}

            {/* 6-line TAB */}
            <text x="295" y="24" className="fill-[#D6A85F] text-[10px] font-semibold">GUITAR TAB (6 Senar)</text>
            {[36, 46, 56, 66, 76, 86].map((y, i) => (
              <line key={i} x1="295" y1={y} x2="532" y2={y} stroke="#52525b" strokeWidth="1" />
            ))}
            {[
              [345, 79, '3'],
              [395, 69, '2'],
              [445, 59, '0'],
              [495, 49, '1'],
            ].map(([x, y, num], idx) => (
              <g key={idx}>
                <rect x={Number(x) - 8} y={Number(y) - 9} width="16" height="14" fill="#090909" />
                <text x={Number(x)} y={Number(y)} textAnchor="middle" className="fill-white text-[11px] font-bold">
                  {num}
                </text>
              </g>
            ))}
            <text x="280" y="132" textAnchor="middle" className="fill-[#A1A1AA] text-[11px]">
              Staff Notation menunjukkan tinggi nada &amp; ritme; Guitar TAB menunjukkan posisi senar &amp; fret
            </text>
          </g>
        )}

        {(type === 'chromatic' || type === 'naturals' || type === 'sharp-flat' || type === 'interval' || type === 'scale') && (
          <g>
            <text x="28" y="26" className="fill-[#D6A85F] text-[11px] font-semibold">
              {type === 'scale'
                ? 'Pola Langkah Tangga Nada: W (2 Fret) & H (1 Fret)'
                : type === 'interval'
                  ? 'Jarak Semitone (1 Fret) & Whole Tone (2 Fret)'
                  : '12 Nada Kromatik dalam Satu Oktaf'}
            </text>
            {['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'].map((note, idx) => {
              const isSharp = note.includes('#')
              const isMajorStep = ['C', 'D', 'E', 'F', 'G', 'A', 'B'].includes(note)
              const x = 22 + idx * 43
              return (
                <g key={note}>
                  <rect
                    x={x}
                    y={isSharp ? 44 : 52}
                    width="37"
                    height={isSharp ? 54 : 76}
                    rx="6"
                    fill={
                      type === 'naturals' && isMajorStep
                        ? '#D6A85F'
                        : type === 'sharp-flat' && isSharp
                          ? '#D6A85F'
                          : isSharp
                            ? '#18181b'
                            : '#27272a'
                    }
                    stroke="#D6A85F"
                    strokeOpacity={isSharp ? 0.4 : 0.25}
                  />
                  <text
                    x={x + 18.5}
                    y={isSharp ? 76 : 108}
                    textAnchor="middle"
                    className={`text-[11px] font-bold ${
                      (type === 'naturals' && isMajorStep) || (type === 'sharp-flat' && isSharp)
                        ? 'fill-[#090909]'
                        : 'fill-white'
                    }`}
                  >
                    {note}
                  </text>
                </g>
              )
            })}
            <text x="280" y="152" textAnchor="middle" className="fill-[#A1A1AA] text-[10px]">
              E–F dan B–C berjarak 1 Semitone (H) | Pasangan natural lainnya berjarak 1 Whole Tone (W)
            </text>
          </g>
        )}

        {type === 'circle-fifths' && (
          <g>
            <circle cx="280" cy="86" r="62" fill="none" stroke="#D6A85F" strokeOpacity="0.4" strokeWidth="1.5" />
            {['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F'].map((k, idx) => {
              const angle = ((idx * 30 - 90) * Math.PI) / 180
              const cx = 280 + Math.cos(angle) * 62
              const cy = 86 + Math.sin(angle) * 62
              return (
                <g key={k}>
                  <circle cx={cx} cy={cy} r="12" fill={idx === 0 ? '#D6A85F' : '#171717'} stroke="#D6A85F" strokeWidth="1.2" />
                  <text
                    x={cx}
                    y={cy + 3.5}
                    textAnchor="middle"
                    className={`text-[10px] font-bold ${idx === 0 ? 'fill-[#090909]' : 'fill-white'}`}
                  >
                    {k}
                  </text>
                </g>
              )
            })}
            <text x="280" y="90" textAnchor="middle" className="fill-[#A1A1AA] text-[10px]">
              +5th ↻
            </text>
          </g>
        )}

        {type === 'diatonic' && (
          <g>
            <text x="28" y="28" className="fill-[#D6A85F] text-[11px] font-semibold">
              Diatonic Chords — Major Key (Contoh: C Major)
            </text>
            {[
              { rom: 'I', ch: 'C', fn: 'Tonic' },
              { rom: 'ii', ch: 'Dm', fn: 'Predom' },
              { rom: 'iii', ch: 'Em', fn: 'Tonic' },
              { rom: 'IV', ch: 'F', fn: 'Predom' },
              { rom: 'V', ch: 'G', fn: 'Dominant' },
              { rom: 'vi', ch: 'Am', fn: 'Tonic' },
              { rom: 'vii°', ch: 'Bdim', fn: 'Dominant' },
            ].map((item, idx) => {
              const x = 22 + idx * 74
              return (
                <g key={item.rom}>
                  <rect
                    x={x}
                    y={48}
                    width="66"
                    height="84"
                    rx="8"
                    fill={item.rom === 'I' || item.rom === 'V' ? '#D6A85F' : '#171717'}
                    stroke="#D6A85F"
                    strokeOpacity="0.4"
                  />
                  <text
                    x={x + 33}
                    y={72}
                    textAnchor="middle"
                    className={`text-[11px] font-semibold ${
                      item.rom === 'I' || item.rom === 'V' ? 'fill-[#090909]' : 'fill-[#D6A85F]'
                    }`}
                  >
                    {item.rom}
                  </text>
                  <text
                    x={x + 33}
                    y={96}
                    textAnchor="middle"
                    className={`text-[14px] font-bold ${
                      item.rom === 'I' || item.rom === 'V' ? 'fill-[#090909]' : 'fill-white'
                    }`}
                  >
                    {item.ch}
                  </text>
                  <text
                    x={x + 33}
                    y={118}
                    textAnchor="middle"
                    className={`text-[9px] ${
                      item.rom === 'I' || item.rom === 'V' ? 'fill-[#090909]/80' : 'fill-[#A1A1AA]'
                    }`}
                  >
                    {item.fn}
                  </text>
                </g>
              )
            })}
          </g>
        )}
      </svg>

      <p className="mt-2.5 text-xs text-[#A1A1AA]">{caption}</p>
    </div>
  )
}
