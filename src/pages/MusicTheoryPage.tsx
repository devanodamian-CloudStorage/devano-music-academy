import { useState, useEffect } from 'react';
import { theorySections } from '../data/theoryData';
import { CheckCircle2, Circle, BookOpen } from 'lucide-react';

export default function MusicTheoryPage() {
  const [activeSecId, setActiveSecId] = useState(theorySections[0].id);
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

  const activeSec = theorySections.find((s) => s.id === activeSecId) || theorySections[0];
  const totalTopics = theorySections.reduce((acc, s) => acc + s.topics.length, 0);
  const completedTheory = theorySections
    .flatMap((s) => s.topics)
    .filter((t) => completed.includes(t.id)).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
      <div className="border-b border-[#242424] pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D97745]">
            Systematic Musicology
          </span>
          <h1 className="font-condensed text-5xl sm:text-7xl text-[#F4F1EA]">
            MUSIC THEORY ACADEMY
          </h1>
          <p className="text-[#A1A1AA] max-w-2xl">
            Memahami harmoni, tangga nada, interval, dan struktur komposisi secara akurat dan aplikatif pada gitar.
          </p>
        </div>
        <div className="bg-[#171717] border border-[#242424] px-5 py-3 text-xs">
          <span className="text-[#A1A1AA] uppercase tracking-widest">Progress: </span>
          <span className="text-[#D97745] font-bold">
            {completedTheory} / {totalTopics} Topik Selesai
          </span>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {theorySections.map((sec) => {
          const isActive = sec.id === activeSecId;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveSecId(sec.id)}
              className={`text-left p-4 border transition-colors ${
                isActive
                  ? 'bg-[#171717] border-[#D97745]'
                  : 'bg-[#090909] border-[#242424] hover:border-[#A1A1AA]/50'
              }`}
            >
              <div className="text-[10px] font-mono text-[#D97745]">{sec.code}</div>
              <div className="font-condensed text-lg text-[#F4F1EA] mt-1 leading-tight">{sec.title}</div>
            </button>
          );
        })}
      </div>

      {/* Active Section */}
      <div className="space-y-6">
        <div className="bg-[#171717] border border-[#242424] p-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-mono text-[#D97745]">SECTION {activeSec.code}</span>
            <h2 className="font-condensed text-3xl sm:text-4xl text-[#F4F1EA] mt-1">{activeSec.title}</h2>
            <p className="text-sm text-[#A1A1AA] mt-1">{activeSec.subtitle}</p>
          </div>
          <BookOpen className="w-9 h-9 text-[#D97745]/40 hidden sm:block" />
        </div>

        <div className="space-y-8">
          {activeSec.topics.map((topic) => {
            const isDone = completed.includes(topic.id);
            return (
              <div key={topic.id} className="bg-[#171717] border border-[#242424] p-6 sm:p-8 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#242424] pb-4">
                  <h3 className="font-display text-2xl font-semibold text-[#F4F1EA]">{topic.title}</h3>
                  <button
                    onClick={() => toggleComplete(topic.id)}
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#D97745] mb-1">Pengertian</div>
                    <p className="text-sm text-[#F4F1EA]/90 leading-relaxed">{topic.pengertian}</p>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#D97745] mb-1">Penjelasan</div>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">{topic.penjelasan}</p>
                  </div>
                </div>

                <div className="bg-[#090909] border border-[#242424] p-4 space-y-2">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#D97745]">Pola / Rumus & Ilustrasi</div>
                  <div className="font-mono text-xs sm:text-sm text-[#F4F1EA]">{topic.rumus}</div>
                  <div className="font-mono text-xs text-[#D8C9AA]">{topic.ilustrasi}</div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#090909]/70 border border-[#242424] p-4">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#D97745] mb-1">Contoh</div>
                    <p className="text-sm text-[#A1A1AA]">{topic.contoh}</p>
                  </div>
                  <div className="bg-[#090909]/70 border border-[#242424] p-4">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#D97745] mb-1">Penerapan Pada Gitar</div>
                    <p className="text-sm text-[#A1A1AA]">{topic.penerapanGitar}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#242424]">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#D8C9AA]">Kesimpulan: </span>
                    <span className="text-sm text-[#A1A1AA]">{topic.kesimpulan}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#D97745]">Latihan: </span>
                    <span className="text-sm text-[#F4F1EA]/90">{topic.latihan}</span>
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
