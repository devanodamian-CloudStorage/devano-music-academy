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
  { name: 'e (1)', openMidi: 64 },
  { name: 'B (2)', openMidi: 59 },
  { name: 'G (3)', openMidi: 55 },
  { name: 'D (4)', openMidi: 50 },
  { name: 'A (5)', openMidi: 45 },
  { name: 'E (6)', openMidi: 40 },
];

const PATTERNS: Record<string, number[]> = {
  'Major Triad (1-3-5)': [0, 4, 7],
  'Minor Triad (1-b3-5)': [0, 3, 7],
  'Power Chord (1-5)': [0, 7],
  'Major Scale': [0, 2, 4, 5, 7, 9, 11],
  'Natural Minor Scale': [0, 2, 3, 5, 7, 8, 10],
  'Minor Pentatonic': [0, 3, 5, 7, 10],
  'Major Pentatonic': [0, 2, 4, 7, 9],
};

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

type AcademyTab =
  | 'fretboard'
  | 'basic'
  | 'barre'
  | 'power'
  | 'advanced'
  | 'pentatonic';

export default function GuitarChordAcademyPage() {
  const [tab, setTab] = useState<AcademyTab>('fretboard');
  const [rootNote, setRootNote] = useState('A');
  const [patternName, setPatternName] = useState('Minor Pentatonic');
  const [lastPlayed, setLastPlayed] = useState('Klik fret mana saja untuk mendengar nadanya');
  const [powerFret, setPowerFret] = useState(3);

  const rootIdx = NOTES.indexOf(rootNote);
  const activeIntervals = PATTERNS[patternName] || [];
  const activeNotes = activeIntervals.map((i) => NOTES[(rootIdx + i) % 12]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
      <div className="border-b border-[#262636] pb-8 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
          <Guitar className="w-4 h-4" /> Interactive Learning Center
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#F8FAFC]">
          GUITAR CHORD &amp; FRETBOARD ACADEMY
        </h1>
        <p className="text-[#94A3B8] max-w-2xl">
          Pelajari Basic Open Chords, Barre Chords, Power Chords, Advanced Chords, Fretboard 12
          Fret, hingga Pentatonic Scale secara sistematis.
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

      {/* 1. INTERACTIVE FRETBOARD */}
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

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-[#F8FAFC]">
                <span className="w-3 h-3 rounded-full bg-[#8B5CF6]" /> Root Note ({rootNote})
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#C4B5FD]">
                <span className="w-3 h-3 rounded-full bg-[#C4B5FD]/30 border border-[#C4B5FD]" />{' '}
                Interval Lainnya ({activeNotes.join(' - ')})
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[#C4B5FD]">
              <Volume2 className="w-4 h-4 text-[#8B5CF6]" />
              {lastPlayed}
            </div>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="min-w-[780px] space-y-2">
              <div className="grid grid-cols-14 gap-1 text-[10px] font-mono text-[#94A3B8] text-center">
                <div>Str</div>
                {Array.from({ length: 13 }, (_, f) => (
                  <div key={f} className={f === 0 ? 'text-[#8B5CF6] font-bold' : ''}>
                    {f === 0 ? 'Open' : `F${f}`}
                  </div>
                ))}
              </div>
              {STRINGS.map((str) => (
                <div key={str.name} className="grid grid-cols-14 gap-1 items-center">
                  <div className="text-xs font-mono text-[#C4B5FD]">{str.name}</div>
                  {Array.from({ length: 13 }, (_, fret) => {
                    const midi = str.openMidi + fret;
                    const noteName = NOTES[midi % 12];
                    const isRoot = noteName === rootNote;
                    const isInPattern = activeNotes.includes(noteName);
                    const freq = 440 * Math.pow(2, (midi - 69) / 12);
                    return (
                      <button
                        key={fret}
                        onClick={() => {
                          playTone(freq);
                          setLastPlayed(`Senar ${str.name} • Fret ${fret} = ${noteName}`);
                        }}
                        className={`h-9 rounded text-xs font-mono border transition-all ${
                          isRoot
                            ? 'bg-[#8B5CF6] border-[#8B5CF6] text-white font-bold'
                            : isInPattern
                            ? 'bg-[#8B5CF6]/20 border-[#C4B5FD]/60 text-[#F8FAFC]'
                            : 'bg-[#07070A] border-[#262636] text-[#94A3B8]/50 hover:text-[#F8FAFC]'
                        }`}
                      >
                        {noteName}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. BASIC OPEN CHORDS */}
      {tab === 'basic' && (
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
      )}

      {/* 3. BARRE CHORDS */}
      {tab === 'barre' && (
        <div className="space-y-8">
          <div className="bg-[#121218] border border-[#262636] rounded-2xl p-6 space-y-3 text-sm text-[#94A3B8] leading-relaxed">
            <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">
              Memahami Barre Chords (Chord Palang)
            </h2>
            <p>
              <strong className="text-[#F8FAFC]">Barre Chord</strong> menggunakan jari telunjuk
              untuk menekan beberapa senar sekaligus sebagai pengganti <em>nut</em>. Dengan menguasai{' '}
              <strong className="text-[#C4B5FD]">E Shape</strong> (root di senar 6) dan{' '}
              <strong className="text-[#C4B5FD]">A Shape</strong> (root di senar 5), Anda dapat
              menggeser bentuk chord ke fret mana saja untuk menghasilkan chord berbeda.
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
        <div className="space-y-8">
          <div className="bg-[#121218] border border-[#262636] rounded-2xl p-6 space-y-4">
            <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">
              Power Chords (Rock, Punk &amp; Alternative)
            </h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Power chord hanya terdiri dari <strong className="text-[#F8FAFC]">Root (1)</strong> dan{' '}
              <strong className="text-[#F8FAFC]">Fifth (5)</strong> (serta opsional{' '}
              <strong className="text-[#F8FAFC]">Octave (8)</strong>). Karena tidak memiliki nada
              ke-3 (3 atau b3), power chord bersifat <strong className="text-[#C4B5FD]">netral</strong>{' '}
              (tidak Major maupun Minor) sehingga terdengar padat dan bertenaga saat memakai
              distorsi.
            </p>
            <div className="pt-2 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#C4B5FD] uppercase tracking-widest">
                  Geser Posisi Fret: Fret {powerFret}
                </span>
                <span className="font-mono text-[#F8FAFC]">
                  Senar E = {NOTES[(4 + powerFret) % 12]}5 &bull; Senar A ={' '}
                  {NOTES[(9 + powerFret) % 12]}5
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-mono text-xs">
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
                  <p className="text-xs font-mono text-[#8B5CF6]">
                    Progresi: {chord.progression}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 6. PENTATONIC SCALE ACADEMY */}
      {tab === 'pentatonic' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#121218] border border-[#262636] rounded-2xl p-6 space-y-3">
              <span className="text-xs font-mono text-[#8B5CF6]">KATEGORI A</span>
              <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">Minor Pentatonic</h2>
              <div className="text-xs font-mono text-[#C4B5FD]">
                Rumus: 1 - b3 - 4 - 5 - b7 &bull; A Minor Pentatonic: A - C - D - E - G
              </div>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Skala paling populer untuk improvisasi rock, blues, dan pop karena bebas dari nada
                yang berbenturan keras.
              </p>
            </div>
            <div className="bg-[#121218] border border-[#262636] rounded-2xl p-6 space-y-3">
              <span className="text-xs font-mono text-[#8B5CF6]">KATEGORI B</span>
              <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">Major Pentatonic</h2>
              <div className="text-xs font-mono text-[#C4B5FD]">
                Rumus: 1 - 2 - 3 - 5 - 6 &bull; C Major Pentatonic: C - D - E - G - A
              </div>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Memberikan nuansa cerah, hangat, dan melodius. C Major Pentatonic memiliki nada yang
                sama dengan A Minor Pentatonic.
              </p>
            </div>
          </div>

          <div className="bg-[#121218] border border-[#262636] rounded-2xl p-6 space-y-4">
            <h3 className="font-display font-bold text-xl text-[#F8FAFC]">
              Pentatonic Five Positions (A Minor / C Major)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pentatonicPositions.map((p) => (
                <div
                  key={p.pos}
                  className="bg-[#07070A] border border-[#262636] rounded-xl p-4 space-y-1.5"
                >
                  <div className="font-semibold text-sm text-[#C4B5FD]">{p.pos}</div>
                  <div className="text-xs text-[#8B5CF6]">{p.frets}</div>
                  <div className="font-mono text-xs text-[#94A3B8]">{p.notes}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
