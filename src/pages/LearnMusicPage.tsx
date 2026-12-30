import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { learnCategories } from '../data/learnData';
import { CheckCircle2, Circle, ChevronLeft, ChevronRight, Target, Sliders } from 'lucide-react';

export default function LearnMusicPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || learnCategories[0].id;
  const [activeCatId, setActiveCatId] = useState(
    learnCategories.some((c) => c.id === initialCat) ? initialCat : learnCategories[0].id
  );
  const activeCat = learnCategories.find((c) => c.id === activeCatId) || learnCategories[0];
  const [activeLessonId, setActiveLessonId] = useState(activeCat.lessons[0].id);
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

  const selectCategory = (catId: string) => {
    const cat = learnCategories.find((c) => c.id === catId);
    if (!cat) return;
    setActiveCatId(catId);
    setActiveLessonId(cat.lessons[0].id);
    setSearchParams({ cat: catId });
  };

  const toggleComplete = (id: string) => {
    const next = completed.includes(id)
      ? completed.filter((i) => i !== id)
      : [...completed, id];
    setCompleted(next);
    localStorage.setItem('devano_completed_lessons', JSON.stringify(next));
  };

  const allLessons = learnCategories.flatMap((c) =>
    c.lessons.map((l) => ({ ...l, catId: c.id, catTitle: c.title }))
  );
  const currentIdx = allLessons.findIndex((l) => l.id === activeLessonId);
  const currentLesson = allLessons[currentIdx] || allLessons[0];
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextLesson = currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;

  const jumpToLesson = (lessonId: string) => {
    const target = allLessons.find((l) => l.id === lessonId);
    if (!target) return;
    setActiveCatId(target.catId);
    setActiveLessonId(target.id);
    setSearchParams({ cat: target.catId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isDone = completed.includes(currentLesson.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
      <div className="border-b border-[#262636] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
            Education Center
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#F8FAFC]">
            LEARN MUSIC
          </h1>
          <p className="text-[#94A3B8] max-w-2xl text-sm sm:text-base">
            Kurikulum terstruktur dari dasar gitar, teori musik, chord, tangga nada, teknik, hingga
            aransemen lagu.
          </p>
        </div>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#121218] border border-[#262636] text-xs font-medium text-[#C4B5FD] hover:border-[#8B5CF6] w-fit"
        >
          <Sliders className="w-4 h-4" /> Buka Interactive Tools
        </Link>
      </div>

      {/* Category Tabs (A - F) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {learnCategories.map((cat) => {
          const active = cat.id === activeCatId;
          return (
            <button
              key={cat.id}
              onClick={() => selectCategory(cat.id)}
              className={`text-left p-4 rounded-xl border transition-all ${
                active
                  ? 'bg-[#8B5CF6]/15 border-[#8B5CF6] text-[#F8FAFC]'
                  : 'bg-[#121218] border-[#262636] text-[#94A3B8] hover:border-[#8B5CF6]/50'
              }`}
            >
              <div className="text-[11px] font-mono text-[#C4B5FD]">Kategori {cat.code}</div>
              <div className="font-display font-semibold text-sm mt-1 text-[#F8FAFC]">
                {cat.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Lesson List + Active Lesson Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-4 space-y-3">
          <div className="text-xs uppercase tracking-widest text-[#94A3B8] px-1">
            Daftar Materi &bull; {activeCat.title}
          </div>
          {activeCat.lessons.map((lesson) => {
            const active = lesson.id === currentLesson.id;
            const done = completed.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                onClick={() => setActiveLessonId(lesson.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                  active
                    ? 'bg-[#181822] border-[#8B5CF6]'
                    : 'bg-[#121218] border-[#262636] hover:border-[#8B5CF6]/50'
                }`}
              >
                <div>
                  <div className="text-sm font-semibold text-[#F8FAFC]">{lesson.title}</div>
                  <div className="text-[11px] text-[#C4B5FD] mt-1">{lesson.level}</div>
                </div>
                {done && <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 bg-[#121218] border border-[#262636] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#262636] pb-5">
            <div>
              <span className="inline-block text-[11px] font-medium px-2.5 py-0.5 rounded bg-[#8B5CF6]/15 text-[#C4B5FD] mb-2">
                {currentLesson.catTitle} &bull; {currentLesson.level}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC]">
                {currentLesson.title}
              </h2>
            </div>
            <button
              onClick={() => toggleComplete(currentLesson.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border transition-colors w-fit ${
                isDone
                  ? 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-[#C4B5FD]'
                  : 'bg-[#181822] border-[#262636] text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
              {isDone ? 'Selesai Dipelajari' : 'Tandai Selesai'}
            </button>
          </div>

          {/* Learning Objectives */}
          <div className="bg-[#07070A] border border-[#262636] rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#C4B5FD] font-semibold">
              <Target className="w-4 h-4 text-[#8B5CF6]" /> Tujuan Pembelajaran
            </div>
            <ul className="list-disc list-inside text-sm text-[#94A3B8] space-y-1">
              {currentLesson.objectives.map((obj, i) => (
                <li key={i}>{obj}</li>
              ))}
            </ul>
          </div>

          {/* Explanation */}
          <div className="space-y-2">
            <h3 className="text-xs uppercase tracking-widest text-[#8B5CF6] font-semibold">
              Penjelasan Materi
            </h3>
            <p className="text-[#F8FAFC]/90 leading-relaxed text-sm sm:text-base">
              {currentLesson.explanation}
            </p>
          </div>

          {/* Diagram */}
          <div className="bg-[#07070A] border border-[#262636] rounded-xl p-4 font-mono text-xs sm:text-sm text-[#C4B5FD] whitespace-pre-wrap">
            {currentLesson.diagram}
          </div>

          {/* Practical Example */}
          <div className="bg-[#181822] border border-[#262636] rounded-xl p-4 space-y-1">
            <div className="text-xs uppercase tracking-widest text-[#8B5CF6] font-semibold">
              Contoh Praktis
            </div>
            <p className="text-sm text-[#94A3B8] leading-relaxed">{currentLesson.example}</p>
          </div>

          {/* Related Lessons */}
          {currentLesson.relatedIds.length > 0 && (
            <div className="pt-2 space-y-2">
              <div className="text-xs uppercase tracking-widest text-[#94A3B8]">Materi Terkait</div>
              <div className="flex flex-wrap gap-2">
                {currentLesson.relatedIds.map((rid) => {
                  const rel = allLessons.find((l) => l.id === rid);
                  if (!rel) return null;
                  return (
                    <button
                      key={rid}
                      onClick={() => jumpToLesson(rid)}
                      className="px-3 py-1.5 rounded-lg bg-[#181822] border border-[#262636] text-xs text-[#C4B5FD] hover:border-[#8B5CF6]"
                    >
                      {rel.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Previous / Next Navigation */}
          <div className="pt-6 border-t border-[#262636] flex items-center justify-between gap-4">
            {prevLesson ? (
              <button
                onClick={() => jumpToLesson(prevLesson.id)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{prevLesson.title}</span>
              </button>
            ) : (
              <div />
            )}
            {nextLesson && (
              <button
                onClick={() => jumpToLesson(nextLesson.id)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#C4B5FD] hover:text-[#8B5CF6] text-right"
              >
                <span>{nextLesson.title}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
