import { useState } from 'react';
import { MessageCircleQuestion, Send, Info } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contact';

const QUESTION_CATEGORIES = [
  'Guitar',
  'Music Theory',
  'Chords and Progressions',
  'Playing Techniques',
  'Music Arrangement',
  'Music Experience',
  'Other',
];

export default function AskDevanoPage() {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(QUESTION_CATEGORIES[0]);
  const [question, setQuestion] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !question.trim()) {
      setError('Mohon lengkapi nama dan pertanyaan Anda terlebih dahulu.');
      return;
    }
    setError('');

    const message = `Halo Devano!

Saya ingin bertanya tentang musik.

Nama: ${name.trim()}

Kategori: ${category}

Pertanyaan:
${question.trim()}

Saya menemukan website Devano Music Space dan ingin berdiskusi lebih lanjut.`;

    const url = `${CONTACT_CONFIG.whatsappUrl}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
      <div className="border-b border-[#262636] pb-8 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
          <MessageCircleQuestion className="w-4 h-4" /> Ask Devano
        </div>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#F8FAFC]">
          Have Something to Ask About Music?
        </h1>
        <p className="text-[#94A3B8] max-w-2xl leading-relaxed">
          Music is a journey of learning and exploration. If you have questions about guitar, music
          theory, chords, techniques, or anything related to music, feel free to ask.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-[#121218] border border-[#262636] rounded-2xl p-6 sm:p-8 space-y-5 purple-glow"
      >
        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/40 text-sm text-red-300">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs uppercase tracking-widest text-[#C4B5FD] mb-2">
            Nama Anda *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan nama lengkap atau panggilan..."
            className="w-full bg-[#07070A] border border-[#262636] rounded-lg px-4 py-3 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-[#C4B5FD] mb-2">
            Kategori Pertanyaan *
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-[#07070A] border border-[#262636] rounded-lg px-4 py-3 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
          >
            {QUESTION_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-[#C4B5FD] mb-2">
            Pertanyaan atau Pesan *
          </label>
          <textarea
            required
            rows={5}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Tuliskan pertanyaan Anda seputar gitar, teori musik, atau teknik bermain..."
            className="w-full bg-[#07070A] border border-[#262636] rounded-lg px-4 py-3 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
          />
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#8B5CF6] text-white text-sm font-semibold hover:bg-[#7C3AED] transition-colors"
        >
          <Send className="w-4 h-4" />
          Send Question via WhatsApp
        </button>

        <div className="flex items-start gap-2.5 pt-2 text-xs text-[#94A3B8]">
          <Info className="w-4 h-4 text-[#C4B5FD] shrink-0 mt-0.5" />
          <span>
            Setelah menekan tombol di atas, aplikasi WhatsApp akan terbuka dengan pesan yang sudah
            terformat. Anda dapat meninjau kembali lalu menekan kirim secara langsung di WhatsApp.
          </span>
        </div>
      </form>
    </div>
  );
}
