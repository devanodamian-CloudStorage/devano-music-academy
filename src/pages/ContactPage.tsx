import { useState } from 'react';
import { Send, Instagram, Youtube, Music2, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-14">
      <div className="border-b border-[#242424] pb-10 space-y-3">
        <span className="text-xs uppercase tracking-[0.25em] text-[#D97745]">
          Contact &amp; Collaboration
        </span>
        <h1 className="font-condensed text-5xl sm:text-7xl text-[#F4F1EA]">
          GET IN TOUCH
        </h1>
        <p className="text-[#A1A1AA] max-w-xl">
          Terbuka untuk kolaborasi musik, diskusi gitar &amp; teori, atau sesi live performance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Identity & Social Placeholders */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#171717] border border-[#242424] p-6 space-y-3">
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#D97745]">Identity</div>
            <h2 className="font-condensed text-3xl text-[#F4F1EA]">DEVANO DAMIAN HERDY</h2>
            <p className="text-sm text-[#D8C9AA]">Founder of Devano Music Academy</p>
            <p className="text-xs uppercase tracking-widest text-[#A1A1AA]">
              SMK Telkom Malang &mdash; X TKJ 2
            </p>
          </div>

          <div className="bg-[#171717] border border-[#242424] p-6 space-y-4">
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#D97745]">
              Social Channels (Placeholder)
            </div>
            <div className="space-y-3 text-sm text-[#A1A1AA]">
              <div className="flex items-center justify-between border-b border-[#242424] pb-2.5">
                <span className="flex items-center gap-2 text-[#F4F1EA]">
                  <Instagram className="w-4 h-4 text-[#D97745]" /> Instagram
                </span>
                <span className="text-xs font-mono">[Instagram Link Placeholder]</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#242424] pb-2.5">
                <span className="flex items-center gap-2 text-[#F4F1EA]">
                  <Youtube className="w-4 h-4 text-[#D97745]" /> YouTube
                </span>
                <span className="text-xs font-mono">[YouTube Link Placeholder]</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#F4F1EA]">
                  <Music2 className="w-4 h-4 text-[#D97745]" /> TikTok
                </span>
                <span className="text-xs font-mono">[TikTok Link Placeholder]</span>
              </div>
            </div>
          </div>

          <div className="bg-[#171717] border border-[#242424] p-6 space-y-2">
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#D97745]">Collaboration</div>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              Tertarik berkolaborasi dalam proyek musik independen, jamming akustik, atau berbagi materi
              edukasi musik? Kirim pesan melalui form di samping.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-[#171717] border border-[#242424] p-6 sm:p-8">
          <h2 className="font-condensed text-3xl text-[#F4F1EA] mb-6">KIRIM PESAN</h2>
          {sent ? (
            <div className="bg-[#090909] border border-[#D97745] p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#D97745] font-semibold">
                <CheckCircle2 className="w-5 h-5" />
                Pesan berhasil dicatat!
              </div>
              <p className="text-sm text-[#A1A1AA]">
                Terima kasih telah menghubungi Devano Music Academy. Anda dapat mengirim pesan lain kapan saja.
              </p>
              <button
                onClick={() => setSent(false)}
                className="text-xs uppercase tracking-widest text-[#D8C9AA] underline"
              >
                Kirim Pesan Lagi
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-1.5">
                  Nama Anda
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan nama..."
                  className="w-full bg-[#090909] border border-[#242424] px-4 py-3 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D97745]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-1.5">
                  Topik / Kolaborasi
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Contoh: Kolaborasi Live Music / Pertanyaan Gitar"
                  className="w-full bg-[#090909] border border-[#242424] px-4 py-3 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D97745]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-1.5">
                  Pesan
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tulis pesan Anda di sini..."
                  className="w-full bg-[#090909] border border-[#242424] px-4 py-3 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D97745]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D97745] text-[#090909] text-xs font-semibold uppercase tracking-widest hover:bg-[#D8C9AA] transition-colors"
              >
                <Send className="w-4 h-4" />
                Kirim Pesan
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
