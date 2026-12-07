import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Upload, Guitar, BookOpen, Sliders, Disc3, Mail, Sparkles } from 'lucide-react';
import SoundWave from '../components/SoundWave';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55 },
};

export default function HomePage() {
  const [heroPhoto, setHeroPhoto] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('devano_hero_photo');
    if (saved) setHeroPhoto(saved);
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setHeroPhoto(result);
      localStorage.setItem('devano_hero_photo', result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="overflow-hidden">
      {/* 1. HERO INTRODUCTION */}
      <section className="relative min-h-[88vh] flex items-center border-b border-[#242424] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-3 px-3 py-1.5 bg-[#171717] border border-[#242424] text-[11px] uppercase tracking-[0.22em] text-[#D8C9AA]">
                <span className="w-2 h-2 rounded-full bg-[#D97745]" />
                DEVANO DAMIAN HERDY &bull; STUDENT. GUITARIST. MUSIC ENTHUSIAST.
              </div>

              <h1 className="font-condensed text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.94] text-[#F4F1EA]">
                BUILT BY MUSIC.
                <br />
                <span className="text-[#D97745]">INSPIRED BY THE STREETS.</span>
              </h1>

              <p className="font-serif italic text-2xl sm:text-3xl text-[#D8C9AA]">
                "Learn Guitar. Understand Music. Find Your Own Sound."
              </p>

              <p className="text-base sm:text-lg text-[#A1A1AA] max-w-xl leading-relaxed">
                Perjalanan seorang musisi muda yang menggabungkan pengalaman live performance,
                kultur musik independen, dan pembelajaran gitar dalam satu platform.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/guitar-academy"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D97745] text-[#090909] font-semibold text-xs uppercase tracking-widest hover:bg-[#D8C9AA] transition-colors"
                >
                  EXPLORE THE ACADEMY
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/journey"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#171717] border border-[#242424] text-[#F4F1EA] font-semibold text-xs uppercase tracking-widest hover:border-[#D97745] transition-colors"
                >
                  DISCOVER MY JOURNEY
                </Link>
              </div>
            </motion.div>

            {/* Editorial Portrait Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative bg-[#171717] border border-[#242424] p-3">
                <div className="aspect-[4/5] bg-[#090909] border border-[#242424] relative overflow-hidden flex flex-col items-center justify-center text-center">
                  {heroPhoto ? (
                    <img
                      src={heroPhoto}
                      alt="Devano Damian Herdy"
                      className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                    />
                  ) : (
                    <div className="p-8 space-y-4">
                      <div className="w-16 h-16 mx-auto rounded-full bg-[#171717] border border-[#242424] flex items-center justify-center">
                        <Upload className="w-6 h-6 text-[#D97745]" />
                      </div>
                      <div className="font-condensed text-2xl tracking-wider text-[#F4F1EA]">
                        DEVANO DAMIAN HERDY
                      </div>
                      <p className="text-xs text-[#A1A1AA] max-w-xs mx-auto leading-relaxed">
                        Unggah foto asli Devano untuk melengkapi komposisi editorial hero section.
                        Foto tersimpan otomatis di browser Anda.
                      </p>
                      <label className="inline-block cursor-pointer px-4 py-2 bg-[#242424] hover:bg-[#D97745] hover:text-[#090909] text-xs uppercase tracking-widest transition-colors">
                        Upload Foto Devano
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  )}

                  {heroPhoto && (
                    <label className="absolute bottom-3 right-3 cursor-pointer px-3 py-1.5 bg-[#090909]/85 border border-[#242424] text-[10px] uppercase tracking-widest text-[#F4F1EA] hover:border-[#D97745]">
                      Ganti Foto
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
                <div className="pt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                  <span>SMK TELKOM MALANG &bull; X TKJ 2</span>
                  <span className="text-[#D97745]">FOUNDER</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT THE FOUNDER */}
      <motion.section {...fadeUp} className="py-20 border-b border-[#242424] bg-[#171717]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xs uppercase tracking-[0.22em] text-[#D97745]">01 / About The Founder</span>
            <h2 className="font-condensed text-4xl sm:text-5xl text-[#F4F1EA]">
              DEVANO DAMIAN HERDY
            </h2>
            <p className="text-xs uppercase tracking-widest text-[#D8C9AA]">
              Pelajar SMK Telkom Malang &bull; Kelas X TKJ 2
            </p>
            <SoundWave className="pt-2" />
          </div>
          <div className="lg:col-span-8 space-y-5">
            <blockquote className="font-serif italic text-2xl sm:text-3xl text-[#F4F1EA] border-l-2 border-[#D97745] pl-5">
              "Not just a student. Not just a guitarist. A young musician learning, creating, and living through music."
            </blockquote>
            <p className="text-[#A1A1AA] leading-relaxed">
              Dekat dengan kultur musik jalanan, festival, komunitas musik, dan suasana live performance,
              Devano percaya bahwa pengalaman bermusik tidak hanya ditemukan di studio atau ruang latihan,
              tetapi di setiap panggung dan kesempatan untuk memainkan musik.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D97745] hover:text-[#D8C9AA]"
            >
              Baca Profil Lengkap <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* 3 & 4. MY MUSICAL JOURNEY & FEATURED PERFORMANCES */}
      <motion.section {...fadeUp} className="py-20 border-b border-[#242424]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-[#D97745]">02 / Stage & Streets</span>
              <h2 className="font-condensed text-4xl sm:text-5xl text-[#F4F1EA] mt-1">
                FEATURED PERFORMANCES & JOURNEY
              </h2>
            </div>
            <Link
              to="/journey"
              className="text-xs uppercase tracking-widest text-[#D8C9AA] hover:text-[#D97745] inline-flex items-center gap-1"
            >
              Lihat Timeline Lengkap <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: 'EXP 01',
                title: 'Spectashow Moklet ke-34',
                desc: 'Menjadi bagian dari pengalaman tampil dalam event Spectashow Moklet ke-34 di SMK Telkom Malang.',
              },
              {
                num: 'EXP 02',
                title: 'Antareja Season 4',
                desc: 'Salah satu pengalaman bermusik Devano di panggung Antareja Season 4, bagian dari perkembangan musikalnya.',
              },
              {
                num: 'EXP 03',
                title: 'Live Music & Coffee Culture',
                desc: 'Mengisi live music di beberapa tempat kopi sebagai ruang eksplorasi musik dan interaksi dengan pendengar.',
              },
              {
                num: 'EXP 04',
                title: 'Music Festivals',
                desc: 'Mengikuti berbagai kegiatan festival musik untuk mengenal atmosfer pertunjukan dan komunitas musik.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="bg-[#171717] border border-[#242424] p-6 flex flex-col justify-between hover:border-[#D97745]/70 transition-colors"
              >
                <div>
                  <span className="text-[11px] font-mono text-[#D97745] tracking-widest">{item.num}</span>
                  <h3 className="font-display text-xl font-semibold text-[#F4F1EA] mt-2">{item.title}</h3>
                  <p className="text-sm text-[#A1A1AA] mt-3 leading-relaxed">{item.desc}</p>
                </div>
                <Link
                  to="/journey"
                  className="mt-6 text-[11px] uppercase tracking-widest text-[#D8C9AA] hover:text-[#D97745] inline-flex items-center gap-1"
                >
                  Dokumentasi <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 5, 6, 7. ACADEMY & INTERACTIVE TOOLS */}
      <motion.section {...fadeUp} className="py-20 border-b border-[#242424] bg-[#171717]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#D97745]">03 / The Academy</span>
            <h2 className="font-condensed text-4xl sm:text-5xl text-[#F4F1EA] mt-1">
              LEARN GUITAR. UNDERSTAND THEORY.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Link
              to="/guitar-academy"
              className="group bg-[#171717] border border-[#242424] p-8 hover:border-[#D97745] transition-colors"
            >
              <Guitar className="w-8 h-8 text-[#D97745] mb-5" />
              <h3 className="font-condensed text-3xl text-[#F4F1EA] group-hover:text-[#D97745] transition-colors">
                GUITAR LEARNING CENTER
              </h3>
              <p className="text-sm text-[#A1A1AA] mt-3 leading-relaxed">
                5 Modul terstruktur dari pengenalan anatomi gitar, chord, teknik ekspresif, hingga rutinitas latihan harian.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D8C9AA]">
                Buka 5 Modul <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link
              to="/music-theory"
              className="group bg-[#171717] border border-[#242424] p-8 hover:border-[#D97745] transition-colors"
            >
              <BookOpen className="w-8 h-8 text-[#D97745] mb-5" />
              <h3 className="font-condensed text-3xl text-[#F4F1EA] group-hover:text-[#D97745] transition-colors">
                MUSIC THEORY ACADEMY
              </h3>
              <p className="text-sm text-[#A1A1AA] mt-3 leading-relaxed">
                Kurikulum teori musik lengkap: 12 nada, interval, scales, triads, Circle of Fifths, hingga songwriting.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D8C9AA]">
                Pelajari Teori <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link
              to="/tools"
              className="group bg-[#171717] border border-[#242424] p-8 hover:border-[#D97745] transition-colors"
            >
              <Sliders className="w-8 h-8 text-[#D97745] mb-5" />
              <h3 className="font-condensed text-3xl text-[#F4F1EA] group-hover:text-[#D97745] transition-colors">
                INTERACTIVE MUSIC TOOLS
              </h3>
              <p className="text-sm text-[#A1A1AA] mt-3 leading-relaxed">
                Fretboard interaktif 12 fret, Chord & Scale Explorer, Digital Metronome, Music Dictionary, & Quiz.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D8C9AA]">
                Coba Tools <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* 8 & 9. LATEST MUSIC NOTES & CONTACT */}
      <motion.section {...fadeUp} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#171717] border border-[#242424] p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D97745]">
                <Disc3 className="w-4 h-4" />
                04 / Latest Music Notes
              </div>
              <h3 className="font-condensed text-3xl sm:text-4xl text-[#F4F1EA] mt-3">
                MUSIC JOURNAL & EDITORIAL NOTES
              </h3>
              <p className="text-sm text-[#A1A1AA] mt-3 leading-relaxed">
                Catatan perjalanan bermusik, refleksi panggung live music, tips gitar, dan pembahasan teori musik
                dengan gaya majalah musik independen.
              </p>
            </div>
            <Link
              to="/journal"
              className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D8C9AA] hover:text-[#D97745]"
            >
              Baca Music Journal <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-[#171717] border border-[#242424] p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D97745]">
                <Sparkles className="w-4 h-4" />
                05 / Contact & Collaboration
              </div>
              <h3 className="font-condensed text-3xl sm:text-4xl text-[#F4F1EA] mt-3">
                FROM THE STREETS, TO THE STAGE, TO THE CLASSROOM.
              </h3>
              <p className="text-sm text-[#A1A1AA] mt-3 leading-relaxed">
                Terbuka untuk diskusi musik, kolaborasi live session, atau belajar gitar dan teori bersama.
              </p>
            </div>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 px-5 py-3 bg-[#D97745] text-[#090909] font-semibold text-xs uppercase tracking-widest w-fit hover:bg-[#D8C9AA] transition-colors"
            >
              <Mail className="w-4 h-4" />
              Hubungi Devano
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
