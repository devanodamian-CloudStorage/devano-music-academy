import { useState } from 'react';
import { CalendarClock, Send, Info } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contact';

const CONSULTATION_TOPICS = [
  'Guitar Consultation',
  'Music Theory Consultation',
  'Chord and Progression Discussion',
  'Playing Technique Discussion',
  'Music Learning Guidance',
  'Music Arrangement Discussion',
];

const EXPERIENCE_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export default function ConsultationPage() {
  const [fullName, setFullName] = useState('');
  const [topic, setTopic] = useState(CONSULTATION_TOPICS[0]);
  const [level, setLevel] = useState(EXPERIENCE_LEVELS[0]);
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !description.trim() || !date || !time) {
      setError('Mohon lengkapi seluruh data konsultasi termasuk preferensi tanggal dan waktu.');
      return;
    }
    setError('');

    const message = `Halo Devano!

Saya ingin mengajukan permohonan konsultasi musik melalui Devano Music Space.

Nama Lengkap: ${fullName.trim()}
Topik Konsultasi: ${topic}
Level Pengalaman: ${level}
Preferensi Tanggal: ${date}
Preferensi Waktu: ${time}

Kebutuhan Konsultasi:
${description.trim()}

Mohon konfirmasinya apakah jadwal tersebut tersedia. Terima kasih!`;

    const url = `${CONTACT_CONFIG.whatsappUrl}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
      <div className="border-b border-[#262636] pb-8 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
          <CalendarClock className="w-4 h-4" /> Music Consultation
        </div>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#F8FAFC]">
          Let's Grow Your Musical Knowledge Together.
        </h1>
        <p className="text-[#94A3B8] max-w-2xl leading-relaxed">
          Get in touch to discuss your musical interests, learning challenges, and questions about
          music.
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
            Nama Lengkap *
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Masukkan nama lengkap Anda..."
            className="w-full bg-[#07070A] border border-[#262636] rounded-lg px-4 py-3 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#C4B5FD] mb-2">
              Topik Konsultasi *
            </label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-[#07070A] border border-[#262636] rounded-lg px-4 py-3 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
            >
              {CONSULTATION_TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest text-[#C4B5FD] mb-2">
              Level Pengalaman Musik *
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full bg-[#07070A] border border-[#262636] rounded-lg px-4 py-3 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
            >
              {EXPERIENCE_LEVELS.map((lv) => (
                <option key={lv} value={lv}>
                  {lv}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#C4B5FD] mb-2">
              Preferensi Tanggal *
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-[#07070A] border border-[#262636] rounded-lg px-4 py-3 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#C4B5FD] mb-2">
              Preferensi Waktu *
            </label>
            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full bg-[#07070A] border border-[#262636] rounded-lg px-4 py-3 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-[#C4B5FD] mb-2">
            Deskripsi Kebutuhan Konsultasi *
          </label>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ceritakan apa yang ingin Anda diskusikan atau kesulitan yang sedang dihadapi..."
            className="w-full bg-[#07070A] border border-[#262636] rounded-lg px-4 py-3 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
          />
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#8B5CF6] text-white text-sm font-semibold hover:bg-[#7C3AED] transition-colors"
        >
          <Send className="w-4 h-4" />
          Request Consultation via WhatsApp
        </button>

        <div className="flex items-start gap-2.5 pt-2 text-xs text-[#94A3B8]">
          <Info className="w-4 h-4 text-[#C4B5FD] shrink-0 mt-0.5" />
          <span>
            Pengajuan ini bersifat permohonan jadwal. Sesi konsultasi baru akan terkonfirmasi setelah
            Devano menyetujui dan mengonfirmasi ketersediaan waktu secara personal melalui WhatsApp.
          </span>
        </div>
      </form>
    </div>
  );
}
