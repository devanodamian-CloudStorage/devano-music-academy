import { useState, useEffect, useRef } from 'react';
import { Play, Square, Search, Award, RotateCcw, Volume2 } from 'lucide-react';
import { guitarModules } from '../data/guitarData';
import { theorySections } from '../data/theoryData';

const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const STRINGS = [
  { name: 'e (1)', openMidi: 64 },
  { name: 'B (2)', openMidi: 59 },
  { name: 'G (3)', openMidi: 55 },
  { name: 'D (4)', openMidi: 50 },
  { name: 'A (5)', openMidi: 45 },
  { name: 'E (6)', openMidi: 40 },
];

function playTone(freq: number, duration = 0.45) {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(0.25, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

const CHORDS: Record<string, { notes: string[]; frets: string; fingers: string }> = {
  'C Major': { notes: ['C', 'E', 'G'], frets: 'X 3 2 0 1 0', fingers: '- 3 2 - 1 -' },
  'G Major': { notes: ['G', 'B', 'D'], frets: '3 2 0 0 0 3', fingers: '2 1 - - - 3' },
  'D Major': { notes: ['D', 'F#', 'A'], frets: 'X X 0 2 3 2', fingers: '- - - 1 3 2' },
  'A Minor': { notes: ['A', 'C', 'E'], frets: 'X 0 2 2 1 0', fingers: '- - 2 3 1 -' },
  'E Minor': { notes: ['E', 'G', 'B'], frets: '0 2 2 0 0 0', fingers: '- 2 3 - - -' },
  'F Major (Barre)': { notes: ['F', 'A', 'C'], frets: '1 3 3 2 1 1', fingers: '1 3 4 2 1 1' },
  'Cmaj7': { notes: ['C', 'E', 'G', 'B'], frets: 'X 3 2 0 0 0', fingers: '- 3 2 - - -' },
  'Am7': { notes: ['A', 'C', 'E', 'G'], frets: 'X 0 2 0 1 0', fingers: '- - 2 - 1 -' },
  'G7': { notes: ['G', 'B', 'D', 'F'], frets: '3 2 0 0 0 1', fingers: '3 2 - - - 1' },
  'Dsus4': { notes: ['D', 'G', 'A'], frets: 'X X 0 2 3 3', fingers: '- - - 1 3 4' },
};

const SCALES: Record<string, number[]> = {
  'Major (Ionian)': [0, 2, 4, 5, 7, 9, 11],
  'Natural Minor (Aeolian)': [0, 2, 3, 5, 7, 8, 10],
  'Minor Pentatonic': [0, 3, 5, 7, 10],
  'Blues Scale': [0, 3, 5, 6, 7, 10],
  'Dorian Mode': [0, 2, 3, 5, 7, 9, 10],
};

const DICTIONARY = [
  { term: 'Arpeggio', def: 'Memainkan nada-nada penyusun sebuah chord satu per satu secara berurutan.' },
  { term: 'Barre Chord', def: 'Teknik menekan beberapa senar sekaligus dengan satu jari (biasanya telunjuk) sebagai pengganti nut.' },
  { term: 'BPM', def: 'Beats Per Minute — satuan untuk mengukur kecepatan tempo musik.' },
  { term: 'Diatonic', def: 'Nada atau chord yang berasal secara alami dari satu tangga nada tertentu.' },
  { term: 'Enharmonic', def: 'Dua nama nada yang berbeda untuk bunyi yang sama, seperti C# dan Db.' },
  { term: 'Fretboard', def: 'Permukaan depan leher gitar tempat jari menekan senar untuk mengubah tinggi nada.' },
  { term: 'Interval', def: 'Jarak tinggi nada (pitch) antara dua nada.' },
  { term: 'Palm Muting', def: 'Teknik meredam senar menggunakan sisi telapak tangan kanan di dekat bridge untuk suara perkusif.' },
  { term: 'Semitone', def: 'Jarak nada terkecil dalam musik Barat, setara dengan 1 fret pada gitar.' },
  { term: 'Triad', def: 'Chord tiga nada yang terdiri dari Root (1), Third (3), dan Fifth (5).' },
];

const QUIZ = [
  {
    q: 'Apa urutan nada Standard Tuning gitar dari senar 6 (paling tebal) ke senar 1?',
    options: ['E - A - D - G - B - E', 'E - B - G - D - A - E', 'D - A - D - G - B - E', 'C - G - D - A - E - B'],
    answer: 0,
  },
  {
    q: 'Berapa jarak 1 fret pada gitar dalam teori interval?',
    options: ['1 Whole Tone', '1 Semitone', '1 Octave', '1 Fifth'],
    answer: 1,
  },
  {
    q: 'Nada penyusun chord C Major Triad adalah...',
    options: ['C - Eb - G', 'C - D - G', 'C - E - G', 'C - E - B'],
    answer: 2,
  },
  {
    q: 'Tangga nada Minor Pentatonic memiliki rumus interval...',
    options: ['1 - 2 - 3 - 5 - 6', '1 - b3 - 4 - 5 - b7', '1 - 3 - 4 - 5 - 7', '1 - b3 - 4 - b5 - 5 - b7'],
    answer: 1,
  },
  {
    q: 'Dalam Circle of Fifths, bergerak 1 langkah searah jarum jam dari C Major menghasilkan key...',
    options: ['F Major (1b)', 'D Major (2#)', 'G Major (1#)', 'A Major (3#)'],
    answer: 2,
  },
];

type ToolTab = 'fretboard' | 'chords' | 'scales' | 'metronome' | 'dictionary' | 'quiz' | 'progress';

export default function ToolsPage() {
  const [tab, setTab] = useState<ToolTab>('fretboard');
  const [lastNote, setLastNote] = useState<string>('Klik fret mana saja untuk mendengar nadanya');

  // Chord & Scale state
  const [selectedChord, setSelectedChord] = useState('C Major');
  const [scaleRoot, setScaleRoot] = useState('A');
  const [selectedScale, setSelectedScale] = useState('Minor Pentatonic');

  // Metronome state
  const [bpm, setBpm] = useState(90);
  const [isPlaying, setIsPlaying] = useState(false);
  const [beat, setBeat] = useState(0);
  const timerRef = useRef<number | null>(null);

  // Dictionary state
  const [search, setSearch] = useState('');

  // Quiz & Progress state
  const [quizIdx, setQuizIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [bestScore, setBestScore] = useState<number>(0);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  useEffect(() => {
    const savedBest = localStorage.getItem('devano_quiz_best');
    if (savedBest) setBestScore(Number(savedBest));
    const savedLessons = localStorage.getItem('devano_completed_lessons');
    if (savedLessons) {
      try {
        setCompletedLessons(JSON.parse(savedLessons));
      } catch {
        setCompletedLessons([]);
      }
    }
  }, [tab]);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    const intervalMs = (60 / bpm) * 1000;
    timerRef.current = window.setInterval(() => {
      setBeat((b) => {
        const next = (b + 1) % 4;
        playTone(next === 0 ? 880 : 520, 0.06);
        return next;
      });
    }, intervalMs);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, bpm]);

  const rootIdx = NOTES.indexOf(scaleRoot);
  const scaleNotes = SCALES[selectedScale].map((interval) => NOTES[(rootIdx + interval) % 12]);

  const handleQuizAnswer = (optIdx: number) => {
    const isCorrect = optIdx === QUIZ[quizIdx].answer;
    const nextScore = isCorrect ? score + 1 : score;
    setScore(nextScore);
    if (quizIdx + 1 < QUIZ.length) {
      setQuizIdx(quizIdx + 1);
    } else {
      setQuizDone(true);
      if (nextScore > bestScore) {
        setBestScore(nextScore);
        localStorage.setItem('devano_quiz_best', String(nextScore));
      }
    }
  };

  const resetQuiz = () => {
    setQuizIdx(0);
    setScore(0);
    setQuizDone(false);
  };

  const totalCurriculum =
    guitarModules.reduce((a, m) => a + m.lessons.length, 0) +
    theorySections.reduce((a, s) => a + s.topics.length, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
      <div className="border-b border-[#242424] pb-8 space-y-3">
        <span className="text-xs uppercase tracking-[0.25em] text-[#D97745]">
          Interactive Practice Lab
        </span>
        <h1 className="font-condensed text-5xl sm:text-7xl text-[#F4F1EA]">
          INTERACTIVE MUSIC TOOLS
        </h1>
        <p className="text-[#A1A1AA] max-w-2xl">
          Eksplorasi fretboard, chord, tangga nada, metronome digital, kamus musik, dan kuis interaktif.
        </p>
      </div>

      {/* Tool Selector */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['fretboard', 'Fretboard 12-Fret'],
            ['chords', 'Chord Explorer'],
            ['scales', 'Scale Explorer'],
            ['metronome', 'Digital Metronome'],
            ['dictionary', 'Music Dictionary'],
            ['quiz', 'Music Quiz'],
            ['progress', 'Progress Tracker'],
          ] as [ToolTab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-4 py-2.5 text-xs uppercase tracking-widest border transition-colors ${
              tab === key
                ? 'bg-[#D97745] text-[#090909] border-[#D97745] font-semibold'
                : 'bg-[#171717] text-[#A1A1AA] border-[#242424] hover:text-[#F4F1EA]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 1. FRETBOARD */}
      {tab === 'fretboard' && (
        <div className="bg-[#171717] border border-[#242424] p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="font-condensed text-3xl text-[#F4F1EA]">INTERACTIVE GUITAR FRETBOARD</h2>
            <div className="flex items-center gap-2 text-xs font-mono text-[#D97745]">
              <Volume2 className="w-4 h-4" />
              {lastNote}
            </div>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="min-w-[780px] space-y-2">
              <div className="grid grid-cols-14 gap-1 text-[10px] font-mono text-[#A1A1AA] text-center">
                <div>Str</div>
                {Array.from({ length: 13 }, (_, f) => (
                  <div key={f} className={f === 0 ? 'text-[#D97745]' : ''}>
                    {f === 0 ? 'Open' : `F${f}`}
                  </div>
                ))}
              </div>
              {STRINGS.map((str) => (
                <div key={str.name} className="grid grid-cols-14 gap-1 items-center">
                  <div className="text-xs font-mono text-[#D8C9AA]">{str.name}</div>
                  {Array.from({ length: 13 }, (_, fret) => {
                    const midi = str.openMidi + fret;
                    const noteName = NOTES[midi % 12];
                    const freq = 440 * Math.pow(2, (midi - 69) / 12);
                    return (
                      <button
                        key={fret}
                        onClick={() => {
                          playTone(freq);
                          setLastNote(`Senar ${str.name} • Fret ${fret} = Nada ${noteName}`);
                        }}
                        className={`h-9 text-xs font-mono border transition-colors ${
                          fret === 0
                            ? 'bg-[#242424] border-[#D97745]/50 text-[#F4F1EA] hover:bg-[#D97745] hover:text-[#090909]'
                            : 'bg-[#090909] border-[#242424] text-[#A1A1AA] hover:border-[#D97745] hover:text-[#F4F1EA]'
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

      {/* 2. CHORD EXPLORER */}
      {tab === 'chords' && (
        <div className="bg-[#171717] border border-[#242424] p-6 space-y-6">
          <h2 className="font-condensed text-3xl text-[#F4F1EA]">CHORD EXPLORER</h2>
          <div className="flex flex-wrap gap-2">
            {Object.keys(CHORDS).map((c) => (
              <button
                key={c}
                onClick={() => setSelectedChord(c)}
                className={`px-3 py-2 text-xs border ${
                  selectedChord === c
                    ? 'bg-[#D97745] text-[#090909] border-[#D97745] font-semibold'
                    : 'bg-[#090909] text-[#A1A1AA] border-[#242424]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#090909] border border-[#242424] p-5">
              <div className="text-[10px] uppercase tracking-widest text-[#D97745]">Chord</div>
              <div className="font-condensed text-4xl text-[#F4F1EA] mt-1">{selectedChord}</div>
            </div>
            <div className="bg-[#090909] border border-[#242424] p-5">
              <div className="text-[10px] uppercase tracking-widest text-[#D97745]">Nada Penyusun</div>
              <div className="font-mono text-xl text-[#D8C9AA] mt-2">
                {CHORDS[selectedChord].notes.join(' - ')}
              </div>
            </div>
            <div className="bg-[#090909] border border-[#242424] p-5 font-mono">
              <div className="text-[10px] uppercase tracking-widest text-[#D97745]">Fret & Jari (6→1)</div>
              <div className="text-lg text-[#F4F1EA] mt-2">Fret: {CHORDS[selectedChord].frets}</div>
              <div className="text-sm text-[#A1A1AA] mt-1">Jari: {CHORDS[selectedChord].fingers}</div>
            </div>
          </div>
        </div>
      )}

      {/* 3. SCALE EXPLORER */}
      {tab === 'scales' && (
        <div className="bg-[#171717] border border-[#242424] p-6 space-y-6">
          <h2 className="font-condensed text-3xl text-[#F4F1EA]">SCALE EXPLORER</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-2">
                Root Note
              </label>
              <select
                value={scaleRoot}
                onChange={(e) => setScaleRoot(e.target.value)}
                className="w-full bg-[#090909] border border-[#242424] px-4 py-2.5 text-sm text-[#F4F1EA]"
              >
                {NOTES.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-2">
                Scale Type
              </label>
              <select
                value={selectedScale}
                onChange={(e) => setSelectedScale(e.target.value)}
                className="w-full bg-[#090909] border border-[#242424] px-4 py-2.5 text-sm text-[#F4F1EA]"
              >
                {Object.keys(SCALES).map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="bg-[#090909] border border-[#242424] p-6">
            <div className="text-xs uppercase tracking-widest text-[#D97745] mb-3">
              {scaleRoot} {selectedScale}
            </div>
            <div className="flex flex-wrap gap-3">
              {scaleNotes.map((n, i) => (
                <span
                  key={i}
                  className={`px-4 py-2 font-mono text-lg border ${
                    i === 0
                      ? 'bg-[#D97745] text-[#090909] border-[#D97745] font-bold'
                      : 'bg-[#171717] text-[#F4F1EA] border-[#242424]'
                  }`}
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. DIGITAL METRONOME */}
      {tab === 'metronome' && (
        <div className="bg-[#171717] border border-[#242424] p-6 sm:p-8 space-y-6 max-w-xl">
          <h2 className="font-condensed text-3xl text-[#F4F1EA]">DIGITAL METRONOME</h2>
          <div className="flex items-baseline gap-3">
            <span className="font-condensed text-6xl text-[#D97745]">{bpm}</span>
            <span className="text-xs uppercase tracking-widest text-[#A1A1AA]">BPM</span>
          </div>
          <input
            type="range"
            min={40}
            max={200}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="w-full accent-[#D97745]"
          />
          <div className="flex items-center gap-3">
            {[0, 1, 2, 3].map((b) => (
              <div
                key={b}
                className={`w-4 h-4 rounded-full border transition-all ${
                  isPlaying && beat === b
                    ? 'bg-[#D97745] border-[#D97745] scale-125'
                    : 'bg-[#090909] border-[#242424]'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#D97745] text-[#090909] text-xs font-semibold uppercase tracking-widest hover:bg-[#D8C9AA]"
          >
            {isPlaying ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? 'Stop Metronome' : 'Start Metronome'}
          </button>
        </div>
      )}

      {/* 5. MUSIC DICTIONARY */}
      {tab === 'dictionary' && (
        <div className="bg-[#171717] border border-[#242424] p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-condensed text-3xl text-[#F4F1EA]">MUSIC DICTIONARY</h2>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3 top-3" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari istilah musik..."
                className="w-full bg-[#090909] border border-[#242424] pl-9 pr-4 py-2 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D97745]"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DICTIONARY.filter(
              (d) =>
                d.term.toLowerCase().includes(search.toLowerCase()) ||
                d.def.toLowerCase().includes(search.toLowerCase())
            ).map((item) => (
              <div key={item.term} className="bg-[#090909] border border-[#242424] p-4">
                <div className="font-display font-semibold text-[#D97745]">{item.term}</div>
                <p className="text-sm text-[#A1A1AA] mt-1">{item.def}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. MUSIC QUIZ */}
      {tab === 'quiz' && (
        <div className="bg-[#171717] border border-[#242424] p-6 sm:p-8 max-w-2xl space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-condensed text-3xl text-[#F4F1EA]">INTERACTIVE MUSIC QUIZ</h2>
            <span className="text-xs font-mono text-[#D8C9AA]">Best: {bestScore}/{QUIZ.length}</span>
          </div>
          {!quizDone ? (
            <div className="space-y-4">
              <div className="text-xs font-mono text-[#D97745]">
                Pertanyaan {quizIdx + 1} dari {QUIZ.length}
              </div>
              <p className="text-lg text-[#F4F1EA] font-medium">{QUIZ[quizIdx].q}</p>
              <div className="space-y-2">
                {QUIZ[quizIdx].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuizAnswer(idx)}
                    className="w-full text-left p-3.5 bg-[#090909] border border-[#242424] hover:border-[#D97745] text-sm text-[#F4F1EA] transition-colors"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#D97745]">
                <Award className="w-8 h-8" />
                <span className="font-condensed text-4xl">
                  SKOR: {score} / {QUIZ.length}
                </span>
              </div>
              <button
                onClick={resetQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D97745] text-[#090909] text-xs font-semibold uppercase tracking-widest"
              >
                <RotateCcw className="w-4 h-4" />
                Ulangi Quiz
              </button>
            </div>
          )}
        </div>
      )}

      {/* 7. PROGRESS TRACKER */}
      {tab === 'progress' && (
        <div className="bg-[#171717] border border-[#242424] p-6 sm:p-8 max-w-2xl space-y-6">
          <h2 className="font-condensed text-3xl text-[#F4F1EA]">LEARNING PROGRESS TRACKER</h2>
          <div className="space-y-2">
            <div className="flex justify-between text-xs uppercase tracking-widest">
              <span className="text-[#A1A1AA]">Total Materi Selesai</span>
              <span className="text-[#D97745] font-bold">
                {completedLessons.length} / {totalCurriculum}
              </span>
            </div>
            <div className="w-full h-3 bg-[#090909] border border-[#242424]">
              <div
                className="h-full bg-[#D97745] transition-all"
                style={{
                  width: `${Math.min(100, Math.round((completedLessons.length / totalCurriculum) * 100))}%`,
                }}
              />
            </div>
          </div>
          <div className="text-sm text-[#A1A1AA]">
            Skor Quiz Terbaik: <span className="text-[#F4F1EA] font-semibold">{bestScore} / {QUIZ.length}</span>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem('devano_completed_lessons');
              setCompletedLessons([]);
            }}
            className="text-xs uppercase tracking-widest text-red-400 hover:underline"
          >
            Reset Progress Materi
          </button>
        </div>
      )}
    </div>
  );
}
