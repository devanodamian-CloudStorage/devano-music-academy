import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { libraryArticles, LibraryArticle } from '../data/libraryData';
import { Search, BookOpen, ArrowLeft, Sparkles } from 'lucide-react';

const CATEGORIES = ['All', 'Guitar', 'Music Theory', 'Arrangement', 'Live Experience'] as const;

export default function MusicLibraryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<LibraryArticle | null>(null);

  useEffect(() => {
    const artId = searchParams.get('article');
    if (artId) {
      const found = libraryArticles.find((a) => a.id === artId);
      if (found) setSelectedArticle(found);
    }
  }, [searchParams]);

  const openArticle = (art: LibraryArticle) => {
    setSelectedArticle(art);
    setSearchParams({ article: art.id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeArticle = () => {
    setSelectedArticle(null);
    setSearchParams({});
  };

  const filtered = libraryArticles.filter((a) => {
    const matchCat = category === 'All' || a.category === category;
    const matchSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.summary.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  if (selectedArticle) {
    const related = libraryArticles.filter((a) => selectedArticle.relatedIds.includes(a.id));
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
        <button
          onClick={closeArticle}
          className="inline-flex items-center gap-2 text-sm text-[#C4B5FD] hover:text-[#8B5CF6]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Music Library
        </button>

        <article className="bg-[#121218] border border-[#262636] rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 text-xs">
            <span className="px-2.5 py-1 rounded bg-[#8B5CF6]/15 text-[#C4B5FD] font-semibold">
              {selectedArticle.category}
            </span>
            <span className="text-[#94A3B8]">{selectedArticle.readTime}</span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F8FAFC] leading-tight">
            {selectedArticle.title}
          </h1>
          <p className="font-serif italic text-xl text-[#C4B5FD] border-l-2 border-[#8B5CF6] pl-4">
            {selectedArticle.summary}
          </p>
          <div className="space-y-4 pt-2 text-[#F8FAFC]/90 leading-relaxed text-base sm:text-lg">
            {selectedArticle.content.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </article>

        {related.length > 0 && (
          <div className="space-y-4">
            <h2 className="font-display font-semibold text-xl text-[#F8FAFC]">Artikel Terkait</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((rel) => (
                <button
                  key={rel.id}
                  onClick={() => openArticle(rel)}
                  className="text-left bg-[#121218] border border-[#262636] rounded-xl p-5 hover:border-[#8B5CF6] transition-colors"
                >
                  <div className="text-xs text-[#8B5CF6] font-semibold">{rel.category}</div>
                  <div className="font-semibold text-[#F8FAFC] mt-1">{rel.title}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
      <div className="border-b border-[#262636] pb-8 space-y-3">
        <span className="text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
          Educational Articles
        </span>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#F8FAFC]">
          MUSIC LIBRARY
        </h1>
        <p className="text-[#94A3B8] max-w-2xl">
          Kumpulan artikel edukasi tentang gitar, teori musik, aransemen, dan pengalaman bermusik.
        </p>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors ${
                category === cat
                  ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                  : 'bg-[#121218] text-[#94A3B8] border-[#262636] hover:text-[#F8FAFC]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari artikel..."
            className="w-full bg-[#121218] border border-[#262636] rounded-lg pl-9 pr-4 py-2 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
          />
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((art) => (
          <button
            key={art.id}
            onClick={() => openArticle(art)}
            className="text-left bg-[#121218] border border-[#262636] rounded-xl p-6 flex flex-col justify-between hover:border-[#8B5CF6] transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#8B5CF6] font-semibold flex items-center gap-1">
                  {art.featured && <Sparkles className="w-3 h-3" />}
                  {art.category}
                </span>
                <span className="text-[#94A3B8]">{art.readTime}</span>
              </div>
              <h2 className="font-display font-semibold text-xl text-[#F8FAFC] leading-snug">
                {art.title}
              </h2>
              <p className="text-sm text-[#94A3B8] leading-relaxed">{art.summary}</p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#262636] flex items-center gap-2 text-xs text-[#C4B5FD]">
              <BookOpen className="w-3.5 h-3.5" /> Baca Selengkapnya
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
