import { useState } from 'react';
import { Volume2, Guitar } from 'lucide-react';
import ChordDiagram from '../components/ChordDiagram';
import {
  basicOpenChords,
  barreChords,
  advancedChords,
  pentatonicPositions,
} from '../data/chordFretboardData';

const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const STRINGS = [
  { name: 'e (1)', openMidi: 64, thickness: 'h-[1px]' },
  { name: 'B (2)', openMidi: 59, thickness: 'h-[1.3px]' },
  { name: 'G (3)', openMidi: 55, thickness: 'h-[1.7px]' },
  { name: 'D (4)', openMidi: 50, thickness: 'h-[2.2px]' },
  { name: 'A (5)', openMidi: 45, thickness: 'h-[2.7px]' },
  { name: 'E (6)', openMidi: 40, thickness: 'h-[3.2px]' },
];

const INLAY_FRETS = [3, 5, 7, 9, 12];

const PATTERNS: Record<string, number[]> = {
  'Major Triad (1-3-5)': [0, 4, 7],
  'Minor Triad (1-b3-5)': [0, 3, 7],
  'Power Chord (1-5)': [0, 7],
  'Dominant 7 (1-3-5-b7)': [0, 4, 7, 10],
  'Major 7 (1-3-5-7)': [0, 4, 7, 11],
  'Major Scale': [0, 2, 4, 5, 7, 9, 11],
  'Natural Minor Scale': [0, 2, 3, 5, 7, 8, 10],
  'Minor Pentatonic': [0, 3, 5, 7, 10],
  'Major Pentatonic': [0, 2, 4, 7, 9],
};

function getIntervalColor(semitones: number): string {
  if (semitones === 0) return 'bg-red-500 border-red-200 text-white'; // Root
  if (semitones === 3 || semitones === 4) return 'bg-blue-500 border-blue-200 text-white'; // 3rd
  if (semitones === 7) return 'bg-emerald-500 border-emerald-200 text-white'; // 5th
  if (semitones === 10 || semitones === 11) return 'bg-yellow-400 border-yellow-200 text-neutral-950'; // 7th
  return 'bg-purple-500 border-purple-200 text-white'; // Other scale/extension
}

function playTone(freq: number) {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(0.22, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.45);
}

type AcademyTab = 'fretboard' | 'basic' | 'barre' | 'power' | 'advanced' | 'pentatonic';

export default function GuitarChordAcademyPage() {
  const [tab, setTab] = useState<AcademyTab>('fretboard');
  const [rootNote, setRootNote] = useState('A');
  const [patternName, setPatternName] = useState('Minor Pentatonic');
  const [lastPlayed, setLastPlayed] = useState('Klik fret mana saja untuk mendengar nadanya');
  const [powerFret, setPowerFret] = useState(3);
  const [pentType, setPentType] = useState<'Minor' | 'Major'>('Minor');
  const [pentPos, setPentPos] = useState(0);

  const rootIdx = NOTES.indexOf(rootNote);
  const activeIntervals = PATTERNS[patternName] || [];
  const activeNotes = activeIntervals.map((i) => NOTES[(rootIdx + i) % 12]);

  // Pentatonic box ranges (approximate fret windows for A Minor / C Major)
  const pentBoxes = [
    { min: 5, max: 8 },
    { min: 7, max: 10 },
    { min: 9, max: 12 },
    { min: 0, max: 3 },
    { min: 2, max: 5 },
  ];
  const currentPentBox = pentBoxes[pentPos] || pentBoxes[0];
  const pentRoot = pentType === 'Minor' ? 'A' : 'C';
  const pentIntervals = pentType === 'Minor' ? [0, 3, 5, 7, 10] : [0, 2, 4, 7, 9];
  const pentRootIdx = NOTES.indexOf(pentRoot);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
      <div className="border-b border-[#262636] pb-8 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
          <Guitar className="w-4 h-4" /> Realistic Guitar Interface
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#F8FAFC]">
          GUITAR CHORD &amp; FRETBOARD ACADEMY
        </h1>
        <p className="text-[#94A3B8] max-w-2xl">
          Visualisasi papan gitar rosewood realistis dengan 6 senar metalik, fret silver, inlay
          mother-of-pearl, dan pewarnaan jari &amp; interval yang akurat.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['fretboard', 'Interactive Fretboard'],
            ['basic', 'Basic Open Chords'],
            ['barre', 'Barre Chords'],
            ['power', 'Power Chords'],
            ['advanced', 'Advanced Chords'],
            ['pentatonic', 'Pentatonic Academy'],
          ] as [AcademyTab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-4 py-2.5 rounded-lg text-xs font-medium border transition-colors ${
              tab === key
                ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                : 'bg-[#121218] text-[#94A3B8] border-[#262636] hover:text-[#F8FAFC]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 1. INTERACTIVE REALISTIC FRETBOARD */}
      {tab === 'fretboard' && (
        <div className="bg-[#121218] border border-[#262636] rounded-2xl p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#C4B5FD] mb-2">
                Pilih Nada Dasar (Root Note)
              </label>
              <select
                value={rootNote}
                onChange={(e) => setRootNote(e.target.value)}
                className="w-full bg-[#07070A] border border-[#262636] rounded-lg px-4 py-2.5 text-sm text-[#F8FAFC]"
              >
                {NOTES.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#C4B5FD] mb-2">
                Pilih Chord / Skala
              </label>
              <select
                value={patternName}
                onChange={(e) => setPatternName(e.target.value)}
                className="w-full bg-[#07070A] border border-[#262636] rounded-lg px-4 py-2.5 text-sm text-[#F8FAFC]"
              >
                {Object.keys(PATTERNS).map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Interval Legend */}
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-[#F8FAFC]">
                <span className="w-3 h-3 rounded-full bg-red-500" /> Root ({rootNote})
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#F8FAFC]">
                <span className="w-3 h-3 rounded-full bg-blue-500" /> 3rd
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#F8FAFC]">
                <span className="w-3 h-3 rounded-full bg-emerald-500" /> 5th
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#F8FAFC]">
                <span className="w-3 h-3 rounded-full bg-yellow-400" /> 7th
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#F8FAFC]">
                <span className="w-3 h-3 rounded-full bg-purple-500" /> Scale / Ext ({activeNotes.join(' - ')})
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[#C4B5FD]">
              <Volume2 className="w-4 h-4 text-[#8B5CF6]" />
              {lastPlayed}
            </div>
          </div>

          {/* Rosewood Horizontal Fretboard */}
          <div className="overflow-x-auto pb-3">
            <div className="min-w-[880px]">
              {/* Fret Numbers */}
              <div className="grid grid-cols-14 text-[10px] font-mono text-[#94A3B8] text-center mb-1.5">
                <div>Str</div>
                {Array.from({ length: 13 }, (_, f) => (
                  <div key={f} className={INLAY_FRETS.includes(f) ? 'text-[#C4B5FD] font-bold' : ''}>
                    {f === 0 ? 'Nut' : f}
                  </div>
                ))}
              </div>

              {/* Wood Neck Container */}
              <div
                className="rounded-xl border-2 border-[#1A0D08] shadow-2xl overflow-hidden relative"
                style={{
                  background:
                    'repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 2px, transparent 2px, transparent 8px), linear-gradient(180deg, #3E2216 0%, #2B160E 50%, #1C0E08 100%)',
                }}
              >
                {STRINGS.map((str, sIdx) => (
                  <div key={str.name} className="grid grid-cols-14 items-center h-11 relative">
                    {/* String Label */}
                    <div className="text-xs font-mono text-[#C4B5FD] text-center bg-[#07070A]/80 h-full flex items-center justify-center border-r border-[#262636]">
                      {str.name}
                    </div>

                    {Array.from({ length: 13 }, (_, fret) => {
                      const midi = str.openMidi + fret;
                      const noteIdx = midi % 12;
                      const noteName = NOTES[noteIdx];
                      const semitoneFromRoot = (noteIdx - rootIdx + 12) % 12;
                      const isInPattern = activeIntervals.includes(semitoneFromRoot);
                      const freq = 440 * Math.pow(2, (midi - 69) / 12);
                      const showSingleInlay = sIdx === 2 && [3, 5, 7, 9].includes(fret);
                      const showDoubleInlay = (sIdx === 1 || sIdx === 4) && fret === 12;

                      return (
                        <div
                          key={fret}
                          className={`h-full relative flex items-center justify-center ${
                            fret === 0
                              ? 'bg-[#EDE4D3]/15 border-r-4 border-[#EDE4D3]'
                              : 'border-r-2 border-[#C8CDD6]/75'
                          }`}
                        >
                          {/* Pearl Inlay */}
                          {(showSingleInlay || showDoubleInlay) && (
                            <span className="absolute w-3 h-3 rounded-full bg-gradient-to-br from-white via-[#E2E8F0] to-[#94A3B8] opacity-55 pointer-events-none" />
                          )}

                          {/* Metallic String Line */}
                          <div
                            className={`w-full ${str.thickness} bg-gradient-to-b from-[#F8FAFC] via-[#CBD5E1] to-[#64748B] shadow-[0_1px_2px_rgba(0,0,0,0.8)]`}
                          />

                          {/* Interactive Note Button */}
                          <button
                            onClick={() => {
                              playTone(freq);
                              setLastPlayed(`Senar ${str.name} • Fret ${fret} = ${noteName}`);
                            }}
                            className={`absolute w-7 h-7 rounded-full text-[11px] font-mono font-bold border transition-transform hover:scale-110 z-10 flex items-center justify-center ${
                              isInPattern
                                ? getIntervalColor(semitoneFromRoot)
                                : 'bg-transparent border-transparent text-transparent hover:bg-[#07070A]/80 hover:text-[#F8FAFC] hover:border-[#262636]'
                            }`}
                          >
                            {noteName}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. BASIC OPEN CHORDS */}
      {tab === 'basic' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-4 text-xs bg-[#121218] border border-[#262636] rounded-xl p-4">
            <span className="text-[#94A3B8] font-semibold">Warna Jari:</span>
            <span className="text-blue-400">● Jari 1 (Telunjuk)</span>
            <span className="text-emerald-400">● Jari 2 (Tengah)</span>
            <span className="text-yellow-400">● Jari 3 (Manis)</span>
            <span className="text-purple-400">● Jari 4 (Kelingking)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {basicOpenChords.map((chord) => (
              <div
                key={chord.id}
                className="bg-[#121218] border border-[#262636] rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start"
              >
                <ChordDiagram chord={chord} />
                <div className="space-y-3 text-sm">
                  <h2 className="font-display font-bold text-xl text-[#F8FAFC]">{chord.name}</h2>
                  <div className="text-xs font-mono text-[#C4B5FD]">
                    Formula: {chord.formula} &bull; Nada: {chord.notes.join(' - ')}
                  </div>
                  <p className="text-[#94A3B8] leading-relaxed">{chord.howToPlay}</p>
                  <div className="bg-[#07070A] border border-[#262636] rounded-lg p-3 text-xs text-[#C4B5FD]">
                    <strong>Tips Bersih:</strong> {chord.cleanTip}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. BARRE CHORDS */}
      {tab === 'barre' && (
        <div className="space-y-8">
          <div className="bg-[#121218] border border-[#262636] rounded-2xl p-6 space-y-3 text-sm text-[#94A3B8] leading-relaxed">
            <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">
              Memahami Barre Chords (Chord Palang)
            </h2>
            <p>
              Jari telunjuk (biru) ditampilkan sebagai palang penuh melintasi beberapa senar. Kuasai{' '}
              <strong className="text-[#C4B5FD]">E Shape</strong> (root di senar 6) dan{' '}
              <strong className="text-[#C4B5FD]">A Shape</strong> (root di senar 5) untuk
              memindahkan chord ke fret mana saja.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {barreChords.map((chord) => (
              <div
                key={chord.id}
                className="bg-[#121218] border border-[#262636] rounded-2xl p-5 flex flex-col items-center text-center space-y-4"
              >
                <ChordDiagram chord={chord} />
                <div className="space-y-1.5 text-xs">
                  <div className="font-mono text-[#C4B5FD]">
                    {chord.formula} &bull; {chord.notes.join(' - ')}
                  </div>
                  <p className="text-[#94A3B8]">{chord.howToPlay}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. POWER CHORDS */}
      {tab === 'power' && (
        <div className="bg-[#121218] border border-[#262636] rounded-2xl p-6 space-y-5">
          <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">
            Power Chords (Rock, Punk &amp; Alternative)
          </h2>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Power chord hanya terdiri dari <strong className="text-[#F8FAFC]">Root (1)</strong> dan{' '}
            <strong className="text-[#F8FAFC]">Fifth (5)</strong>, sehingga tidak memiliki karakter
            Major atau Minor. Geser posisi fret di bawah untuk melihat perubahan nama chord:
          </p>
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#C4B5FD] uppercase tracking-widest">
              Posisi Fret: Fret {powerFret}
            </span>
            <span className="font-mono text-[#F8FAFC]">
              Senar E = {NOTES[(4 + powerFret) % 12]}5 &bull; Senar A = {NOTES[(9 + powerFret) % 12]}5
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={powerFret}
            onChange={(e) => setPowerFret(Number(e.target.value))}
            className="w-full accent-[#8B5CF6]"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
            <div className="bg-[#07070A] border border-[#262636] rounded-xl p-4">
              <div className="text-[#8B5CF6] font-bold mb-1">
                E-String Power Chord ({NOTES[(4 + powerFret) % 12]}5)
              </div>
              <div className="text-[#F8FAFC]">
                Senar 6: Fret {powerFret} | Senar 5: Fret {powerFret + 2} | Senar 4: Fret{' '}
                {powerFret + 2}
              </div>
            </div>
            <div className="bg-[#07070A] border border-[#262636] rounded-xl p-4">
              <div className="text-[#8B5CF6] font-bold mb-1">
                A-String Power Chord ({NOTES[(9 + powerFret) % 12]}5)
              </div>
              <div className="text-[#F8FAFC]">
                Senar 5: Fret {powerFret} | Senar 4: Fret {powerFret + 2} | Senar 3: Fret{' '}
                {powerFret + 2}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. ADVANCED CHORD LIBRARY */}
      {tab === 'advanced' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {advancedChords.map((chord) => (
            <div
              key={chord.id}
              className="bg-[#121218] border border-[#262636] rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start"
            >
              <ChordDiagram chord={chord} />
              <div className="space-y-2.5 text-sm">
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#8B5CF6]/15 text-[#C4B5FD]">
                  {chord.category}
                </span>
                <h2 className="font-display font-bold text-xl text-[#F8FAFC]">{chord.name}</h2>
                <div className="text-xs font-mono text-[#C4B5FD]">
                  {chord.formula} &bull; {chord.notes.join(' - ')}
                </div>
                {chord.character && (
                  <p className="text-xs text-[#94A3B8]">
                    <strong className="text-[#F8FAFC]">Karakter:</strong> {chord.character}
                  </p>
                )}
                {chord.progression && (
                  <p className="text-xs font-mono text-[#8B5CF6]">Progresi: {chord.progression}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 6. PENTATONIC SCALE ACADEMY */}
      {tab === 'pentatonic' && (
        <div className="space-y-8">
          <div className="bg-[#121218] border border-[#262636] rounded-2xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">
                  Pentatonic Fretboard Visualizer ({pentRoot} {pentType} Pentatonic)
                </h2>
                <p className="text-xs text-[#94A3B8] mt-1">
                  Pilih Minor atau Major Pentatonic serta Position 1–5 untuk melihat pola sebenarnya
                  di atas papan kayu rosewood.
                </p>
              </div>
              <div className="flex gap-2">
                {(['Minor', 'Major'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setPentType(t)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium border ${
                      pentType === t
                        ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                        : 'bg-[#07070A] text-[#94A3B8] border-[#262636]'
                    }`}
                  >
                    {t} Pentatonic
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {pentatonicPositions.map((p, idx) => (
                <button
                  key={p.pos}
                  onClick={() => setPentPos(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs border ${
                    pentPos === idx
                      ? 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-[#C4B5FD]'
                      : 'bg-[#07070A] border-[#262636] text-[#94A3B8]'
                  }`}
                >
                  Position {idx + 1}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="min-w-[820px]">
                <div className="grid grid-cols-14 text-[10px] font-mono text-[#94A3B8] text-center mb-1">
                  <div>Str</div>
                  {Array.from({ length: 13 }, (_, f) => (
                    <div key={f}>{f === 0 ? 'Nut' : f}</div>
                  ))}
                </div>
                <div
                  className="rounded-xl border-2 border-[#1A0D08] overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(180deg, #3E2216 0%, #2B160E 50%, #1C0E08 100%)',
                  }}
                >
                  {STRINGS.map((str) => (
                    <div key={str.name} className="grid grid-cols-14 items-center h-10 relative">
                      <div className="text-xs font-mono text-[#C4B5FD] text-center bg-[#07070A]/80 h-full flex items-center justify-center border-r border-[#262636]">
                        {str.name}
                      </div>
                      {Array.from({ length: 13 }, (_, fret) => {
                        const midi = str.openMidi + fret;
                        const noteIdx = midi % 12;
                        const noteName = NOTES[noteIdx];
                        const semitone = (noteIdx - pentRootIdx + 12) % 12;
                        const inBox = fret >= currentPentBox.min && fret <= currentPentBox.max;
                        const isPentNote = pentIntervals.includes(semitone) && inBox;
                        const isRoot = semitone === 0 && isPentNote;
                        return (
                          <div
                            key={fret}
                            className={`h-full relative flex items-center justify-center ${
                              fret === 0
                                ? 'bg-[#EDE4D3]/15 border-r-4 border-[#EDE4D3]'
                                : 'border-r-2 border-[#C8CDD6]/70'
                            }`}
                          >
                            <div
                              className={`w-full ${str.thickness} bg-gradient-to-b from-[#F8FAFC] via-[#CBD5E1] to-[#64748B]`}
                            />
                            {isPentNote && (
                              <span
                                className={`absolute w-6 h-6 rounded-full text-[10px] font-mono font-bold flex items-center justify-center z-10 border ${
                                  isRoot
                                    ? 'bg-red-500 border-red-200 text-white'
                                    : 'bg-[#8B5CF6] border-purple-200 text-white'
                                }`}
                              >
                                {noteName}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
