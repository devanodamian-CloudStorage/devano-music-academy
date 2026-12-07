import { useState, useEffect } from 'react';
import { guitarModules } from '../data/guitarData';
import { CheckCircle2, Circle, Guitar } from 'lucide-react';

export default function GuitarAcademyPage() {
  const [activeModId, setActiveModId] = useState(guitarModules[0].id);
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('devano_completed_lessons');
    if (saved) {
      try {
        setCompleted(JSON.parse(saved));
      } catch {
        setCompleted([]);
      }
    }
  }, []);

  const toggleComplete = (id: string) => {
    const next = completed.includes(id)
      ? completed.filter((item) => item !== id)
      : [...completed, id];
    setCompleted(next);
    localStorage.setItem('devano_completed_lessons', JSON.stringify(next));
  };

  const activeMod = guitarModules.find((m) => m.id === activeModId) || guitarModules[0];
  const totalLessons = guitarModules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedGuitar = guitarModules
    .flatMap((m) => m.lessons)
    .filter((l) => completed.includes(l.id)).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
      <div className="border-b border-[#242424] pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D97745]">
            Guitar Learning Center
          </span>
          <h1 className="font-condensed text-5xl sm:text-7xl text-[#F4F1EA]">
            GUITAR ACADEMY
          </h1>
          <p className="text-[#A1A1AA] max-w-2xl">
            Kurikulum gitar sistematis dari pengenalan instrumen hingga teknik ekspresif dan rutinitas latihan.
          </p>
        </div>
        <div className="bg-[#171717] border border-[#242424] px-5 py-3 text-xs">
          <span className="text-[#A1A1AA] uppercase tracking-widest">Progress: </span>
          <span className="text-[#D97745] font-bold">
            {completedGuitar} / {totalLessons} Materi Selesai
          </span>
        </div>
      </div>

      {/* Module Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {guitarModules.map((mod) => {
          const isActive = mod.id === activeModId;
          return (
            <button
              key={mod.id}
              onClick={() => setActiveModId(mod.id)}
              className={`text-left p-4 border transition-colors ${
                isActive
                  ? 'bg-[#171717] border-[#D97745]'
                  : 'bg-[#090909] border-[#242424] hover:border-[#A1A1AA]/50'
              }`}
            >
              <div className="text-[10px] font-mono text-[#D97745] tracking-widest">{mod.number}</div>
              <div className="font-condensed text-xl text-[#F4F1EA] mt-1">{mod.title}</div>
              <div className="text-[11px] text-[#A1A1AA] mt-1">{mod.level}</div>
            </button>
          );
        })}
      </div>

      {/* Active Module Content */}
      <div className="space-y-6">
        <div className="bg-[#171717] border border-[#242424] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-[#D97745]">{activeMod.number} &bull; {activeMod.level}</span>
            <h2 className="font-condensed text-3xl sm:text-4xl text-[#F4F1EA] mt-1">{activeMod.title}</h2>
            <p className="text-sm text-[#A1A1AA] mt-1">{activeMod.summary}</p>
          </div>
          <Guitar className="w-10 h-10 text-[#D97745]/40 shrink-0 hidden sm:block" />
        </div>

        <div className="space-y-6">
          {activeMod.lessons.map((lesson, idx) => {
            const isDone = completed.includes(lesson.id);
            return (
              <div
                key={lesson.id}
                className="bg-[#171717] border border-[#242424] p-6 sm:p-8 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#242424] pb-4">
                  <div>
                    <span className="text-[11px] font-mono text-[#D97745]">
                      LESSON 0{idx + 1}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#F4F1EA] mt-0.5">
                      {lesson.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => toggleComplete(lesson.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest border transition-colors w-fit ${
                      isDone
                        ? 'bg-[#D97745]/15 border-[#D97745] text-[#D97745]'
                        : 'bg-[#090909] border-[#242424] text-[#A1A1AA] hover:text-[#F4F1EA]'
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                    {isDone ? 'Selesai' : 'Tandai Selesai'}
                  </button>
                </div>

                <p className="text-[#A1A1AA] leading-relaxed">{lesson.explanation}</p>

                <div className="bg-[#090909] border border-[#242424] p-4 font-mono text-xs sm:text-sm text-[#D8C9AA] whitespace-pre-wrap">
                  {lesson.visualDiagram}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#090909]/70 border border-[#242424] p-4">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#D97745] mb-1">
                      Contoh
                    </div>
                    <p className="text-sm text-[#A1A1AA]">{lesson.example}</p>
                  </div>
                  <div className="bg-[#090909]/70 border border-[#242424] p-4">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#D97745] mb-1">
                      Penerapan Praktis
                    </div>
                    <p className="text-sm text-[#A1A1AA]">{lesson.practice}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
