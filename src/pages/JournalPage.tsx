import { useState, useEffect } from 'react';
import { Plus, BookOpen, Trash2 } from 'lucide-react';

interface JournalArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
}

const initialArticles: JournalArticle[] = [
  {
    id: 'art-1',
    category: 'Street Culture',
    title: 'Mengapa Musik Jalanan Mengajarkan Kejujuran Bermusik',
    excerpt: 'Tanpa efek berlebihan, hanya gitar, ritme, dan koneksi langsung dengan pendengar.',
    content:
      'Bermain di ruang terbuka atau tempat kopi menuntut musisi untuk mengandalkan dinamika tangan dan penghayatan lagu. Dari sana, kita belajar bahwa teknik terbaik adalah teknik yang mampu menyampaikan rasa.',
  },
  {
    id: 'art-2',
    category: 'Guitar Tips',
    title: 'Pentingnya Memahami Triad Sebelum Menghafal Ratusan Shape Chord',
    excerpt: 'Menguasai 3 nada dasar (1-3-5) membuka seluruh fretboard gitar.',
    content:
      'Banyak pemula terjebak menghafal bentuk jari tanpa tahu nada apa yang sedang ditekan. Dengan memahami triad, Anda bisa membentuk chord yang sama di berbagai posisi neck dengan warna suara yang berbeda.',
  },
  {
    id: 'art-3',
    category: 'Live Experience',
    title: 'Catatan Persiapan Sebelum Naik ke Panggung Sekolah',
    excerpt: 'Refleksi dari pengalaman tampil di lingkungan SMK Telkom Malang.',
    content:
      'Kesiapan mental dimulai dari latihan yang terstruktur. Menyetem gitar dengan teliti, menjaga tempo tetap tenang saat adrenalin naik, dan menikmati setiap ketukan bersama teman satu panggung adalah kunci utama.',
  },
];

export default function JournalPage() {
  const [articles, setArticles] = useState<JournalArticle[]>(initialArticles);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Guitar Tips');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('devano_journal_articles');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setArticles(parsed);
      } catch {
        // fallback to initial
      }
    }
  }, []);

  const saveArticles = (list: JournalArticle[]) => {
    setArticles(list);
    localStorage.setItem('devano_journal_articles', JSON.stringify(list));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    const newArt: JournalArticle = {
      id: `art-${Date.now()}`,
      category,
      title: title.trim(),
      excerpt: excerpt.trim() || content.trim().slice(0, 90) + '...',
      content: content.trim(),
    };
    saveArticles([newArt, ...articles]);
    setTitle('');
    setExcerpt('');
    setContent('');
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    saveArticles(articles.filter((a) => a.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#242424] pb-10">
        <div className="space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D97745]">
            Independent Music Magazine
          </span>
          <h1 className="font-condensed text-5xl sm:text-7xl text-[#F4F1EA]">MUSIC JOURNAL</h1>
          <p className="text-[#A1A1AA] max-w-xl">
            Catatan perjalanan bermusik, pengalaman live performance, tips gitar, dan pembahasan teori musik.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-5 py-3 bg-[#D97745] text-[#090909] text-xs font-semibold uppercase tracking-widest hover:bg-[#D8C9AA] transition-colors w-fit"
        >
          <Plus className="w-4 h-4" />
          {showForm ? 'Tutup Form' : 'Tulis Artikel Baru'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="bg-[#171717] border border-[#D97745]/60 p-6 space-y-4">
          <h2 className="font-condensed text-2xl text-[#F4F1EA]">TAMBAH ARTIKEL JOURNAL</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Judul Artikel"
              className="bg-[#090909] border border-[#242424] px-4 py-2.5 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D97745]"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-[#090909] border border-[#242424] px-4 py-2.5 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D97745]"
            >
              <option>Guitar Tips</option>
              <option>Music Theory</option>
              <option>Live Experience</option>
              <option>Street Culture</option>
              <option>Festival Notes</option>
            </select>
          </div>
          <input
            type="text"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Ringkasan singkat (opsional)"
            className="w-full bg-[#090909] border border-[#242424] px-4 py-2.5 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D97745]"
          />
          <textarea
            required
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Isi artikel..."
            className="w-full bg-[#090909] border border-[#242424] px-4 py-2.5 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D97745]"
          />
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#D97745] text-[#090909] text-xs font-semibold uppercase tracking-widest hover:bg-[#D8C9AA]"
          >
            Publikasikan Artikel
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((art) => (
          <article
            key={art.id}
            className="bg-[#171717] border border-[#242424] p-6 flex flex-col justify-between hover:border-[#D97745]/60 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#D97745] font-semibold">
                  {art.category}
                </span>
                <button
                  onClick={() => handleDelete(art.id)}
                  className="text-[#A1A1AA] hover:text-red-400"
                  title="Hapus artikel"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <h2 className="font-display text-xl font-semibold text-[#F4F1EA] leading-snug">
                {art.title}
              </h2>
              <p className="font-serif italic text-base text-[#D8C9AA]">{art.excerpt}</p>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">{art.content}</p>
            </div>
            <div className="pt-5 mt-5 border-t border-[#242424] flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#A1A1AA]">
              <BookOpen className="w-3.5 h-3.5 text-[#D97745]" />
              Devano Music Journal
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
