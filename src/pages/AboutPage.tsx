import { motion } from 'framer-motion';
import { Guitar, Music, Mic2, BookOpen, Sparkles, Compass } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contact';

const interests = [
  { name: 'Guitar', icon: Guitar },
  { name: 'Music Theory', icon: BookOpen },
  { name: 'Various Musical Instruments', icon: Music },
  { name: 'Live Performance', icon: Mic2 },
  { name: 'Music Education', icon: Sparkles },
  { name: 'Musical Exploration', icon: Compass },
];

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b border-[#262636] pb-12"
      >
        <div className="lg:col-span-7 space-y-5">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
            About Me
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-6xl text-[#F8FAFC] leading-tight">
            Behind the Music Space.
          </h1>
          <div className="flex flex-wrap gap-2.5 text-xs text-[#C4B5FD]">
            <span className="px-3 py-1.5 rounded-lg bg-[#121218] border border-[#262636]">
              {CONTACT_CONFIG.ownerName}
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-[#121218] border border-[#262636]">
              {CONTACT_CONFIG.school}
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-[#121218] border border-[#262636]">
              Kelas {CONTACT_CONFIG.className}
            </span>
          </div>
          <p className="font-serif italic text-2xl text-[#C4B5FD] border-l-2 border-[#8B5CF6] pl-4">
            "Learn Music. Share Knowledge. Create Your Sound."
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-[#121218] border border-[#262636] rounded-2xl p-2.5 purple-glow">
            <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#07070A]">
              <img
                src="/devano-hero.jpg"
                alt="Devano Damian Herdy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Biography & Motivation */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-2">
          <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">Personal Biography</h2>
          <p className="text-xs uppercase tracking-widest text-[#8B5CF6]">
            Young Musician &amp; Educator
          </p>
        </div>
        <div className="lg:col-span-8 space-y-4 text-[#94A3B8] leading-relaxed text-base">
          <p>
            <strong className="text-[#F8FAFC]">{CONTACT_CONFIG.ownerName}</strong> adalah pelajar di{' '}
            {CONTACT_CONFIG.school} kelas {CONTACT_CONFIG.className} yang memiliki ketertarikan
            mendalam terhadap dunia musik, khususnya permainan gitar dan berbagai instrumen musik.
          </p>
          <p>
            Melalui pengalaman tampil di panggung sekolah seperti{' '}
            <strong className="text-[#F8FAFC]">Spectashow Moklet ke-34</strong> dan{' '}
            <strong className="text-[#F8FAFC]">Antareja Season 4</strong>, Devano terus
            mengembangkan musikalitasnya sekaligus belajar bagaimana musik menghubungkan perasaan
            antar manusia.
          </p>
          <p>
            Motivasi utama membangun <strong className="text-[#F8FAFC]">Devano Music Space</strong>{' '}
            adalah membagikan pengetahuan gitar dan teori musik secara jelas, ramah, dan terstruktur
            agar siapa pun dapat memahami musik dengan lebih mudah.
          </p>
        </div>
      </section>

      {/* Performance Experiences */}
      <section className="space-y-6 border-t border-[#262636] pt-12">
        <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">Performance Experiences</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#121218] border border-[#262636] rounded-xl p-6 space-y-2">
            <span className="text-xs font-mono text-[#8B5CF6]">EXPERIENCE 01</span>
            <h3 className="font-display font-semibold text-xl text-[#F8FAFC]">
              Spectashow Moklet ke-34
            </h3>
            <p className="text-sm text-[#94A3B8]">
              Berpartisipasi dan tampil dalam event Spectashow Moklet ke-34 di lingkungan SMK Telkom
              Malang.
            </p>
          </div>
          <div className="bg-[#121218] border border-[#262636] rounded-xl p-6 space-y-2">
            <span className="text-xs font-mono text-[#8B5CF6]">EXPERIENCE 02</span>
            <h3 className="font-display font-semibold text-xl text-[#F8FAFC]">
              Antareja Season 4
            </h3>
            <p className="text-sm text-[#94A3B8]">
              Menjadi bagian dari penampilan musik pada panggung Antareja Season 4 sebagai bagian dari
              perjalanan bermusik.
            </p>
          </div>
        </div>
      </section>

      {/* Music Interests */}
      <section className="space-y-6 border-t border-[#262636] pt-12">
        <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">Music Interests</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {interests.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="bg-[#121218] border border-[#262636] rounded-xl p-4 flex items-center gap-3"
            >
              <Icon className="w-5 h-5 text-[#8B5CF6] shrink-0" />
              <span className="text-sm font-medium text-[#F8FAFC]">{name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
