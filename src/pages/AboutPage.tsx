import { motion } from 'framer-motion';
import { Guitar, Music, Mic2, Compass, BookOpen, Sparkles, Radio } from 'lucide-react';
import SoundWave from '../components/SoundWave';

const passions = [
  { name: 'Guitar', icon: Guitar },
  { name: 'Music Theory', icon: BookOpen },
  { name: 'Music Composition', icon: Music },
  { name: 'Live Music', icon: Mic2 },
  { name: 'Street Music Culture', icon: Radio },
  { name: 'Music Education', icon: Sparkles },
  { name: 'Music Performance', icon: Compass },
];

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6 border-b border-[#242424] pb-12"
      >
        <div className="text-xs uppercase tracking-[0.25em] text-[#D97745]">
          Editorial Profile &bull; Founder
        </div>
        <h1 className="font-condensed text-5xl sm:text-7xl text-[#F4F1EA] leading-none">
          DEVANO DAMIAN HERDY
        </h1>
        <div className="flex flex-wrap gap-3 text-xs uppercase tracking-widest text-[#D8C9AA]">
          <span className="px-3 py-1.5 bg-[#171717] border border-[#242424]">Pelajar SMK</span>
          <span className="px-3 py-1.5 bg-[#171717] border border-[#242424]">SMK Telkom Malang</span>
          <span className="px-3 py-1.5 bg-[#171717] border border-[#242424]">Kelas X TKJ 2</span>
          <span className="px-3 py-1.5 bg-[#171717] border border-[#D97745]/50 text-[#D97745]">
            Founder of Devano Music Academy
          </span>
        </div>

        <blockquote className="font-serif italic text-2xl sm:text-4xl text-[#F4F1EA] border-l-2 border-[#D97745] pl-6 py-2">
          "Not just a student. Not just a guitarist. A young musician learning, creating, and living through music."
        </blockquote>
      </motion.div>

      {/* Editorial Narrative */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-4">
          <h2 className="font-condensed text-3xl text-[#F4F1EA]">ABOUT DEVANO</h2>
          <p className="text-xs uppercase tracking-widest text-[#A1A1AA]">
            From Street Sounds to Musical Understanding
          </p>
          <SoundWave />
        </div>
        <div className="lg:col-span-8 space-y-5 text-[#A1A1AA] text-base sm:text-lg leading-relaxed">
          <p>
            Berawal dari ketertarikan terhadap musik, Devano Damian Herdy terus mengembangkan dirinya
            sebagai seorang musisi muda.
          </p>
          <p>
            Dekat dengan kultur musik jalanan, festival, komunitas musik, dan suasana live performance,
            Devano percaya bahwa pengalaman bermusik tidak hanya ditemukan di studio atau ruang latihan,
            tetapi juga di setiap panggung dan kesempatan untuk memainkan musik.
          </p>
          <p>
            Dari pengalaman tampil di lingkungan sekolah hingga live music di tempat-tempat kopi,
            setiap kesempatan menjadi bagian dari perjalanan musikalnya.
          </p>
          <p>
            Melalui <span className="text-[#F4F1EA] font-semibold">DEVANO MUSIC ACADEMY</span>, Devano ingin
            membagikan pengetahuan yang telah dipelajarinya tentang gitar dan teori musik kepada lebih banyak orang.
          </p>
          <p className="text-[#D8C9AA] font-serif italic text-xl">
            Karena baginya, musik bukan hanya tentang memainkan nada, tetapi juga memahami cerita, harmoni,
            ritme, dan emosi di balik setiap suara.
          </p>
        </div>
      </section>

      {/* Passions */}
      <section className="border-t border-[#242424] pt-12 space-y-6">
        <h2 className="font-condensed text-3xl text-[#F4F1EA]">CORE PASSIONS</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {passions.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="bg-[#171717] border border-[#242424] p-5 flex items-center gap-3 hover:border-[#D97745] transition-colors"
            >
              <Icon className="w-5 h-5 text-[#D97745] shrink-0" />
              <span className="text-sm font-medium text-[#F4F1EA]">{name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
