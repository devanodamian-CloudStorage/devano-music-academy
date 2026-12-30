import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  MessageCircleQuestion,
  CalendarClock,
  Sliders,
  Sparkles,
  Music,
  User,
  Mail,
} from 'lucide-react';
import { learnCategories } from '../data/learnData';
import { libraryArticles } from '../data/libraryData';
import { faqItems } from '../data/faqData';
import { CONTACT_CONFIG } from '../config/contact';
import SoundWave from '../components/SoundWave';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5 },
};

export default function HomePage() {
  const featuredArticles = libraryArticles.slice(0, 3);
  const featuredTopics = learnCategories.slice(0, 6);

  return (
    <div className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[84vh] flex items-center border-b border-[#262636] py-16 lg:py-24">
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            background:
              'radial-gradient(circle at 75% 25%, rgba(139, 92, 246, 0.22), transparent 55%)',
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#121218] border border-[#262636] text-xs tracking-wider text-[#C4B5FD]">
                <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                DEVANO MUSIC SPACE &bull; {CONTACT_CONFIG.ownerName}
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-[#F8FAFC]">
                Discover the Art of{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#C4B5FD]">
                  Music.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#94A3B8] max-w-xl leading-relaxed">
                Explore music theory, learn guitar, understand musical techniques, and share your
                questions in a space created for music enthusiasts.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/learn"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#8B5CF6] text-white font-semibold text-sm hover:bg-[#7C3AED] transition-colors purple-glow"
                >
                  Explore Music
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/ask"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#121218] border border-[#262636] text-[#F8FAFC] font-semibold text-sm hover:border-[#8B5CF6] transition-colors"
                >
                  <MessageCircleQuestion className="w-4 h-4 text-[#C4B5FD]" />
                  Ask Devano
                </Link>
              </div>
            </motion.div>

            {/* Creator Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="bg-[#121218] border border-[#262636] rounded-2xl p-3 purple-glow">
                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#07070A] border border-[#262636]">
                  <img
                    src="/devano-hero.jpg"
                    alt="Devano Damian Herdy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between text-xs text-[#94A3B8]">
                  <span>{CONTACT_CONFIG.school} &bull; {CONTACT_CONFIG.className}</span>
                  <span className="text-[#C4B5FD] font-medium">Creator</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION TO DEVANO MUSIC SPACE */}
      <motion.section {...fadeUp} className="py-20 border-b border-[#262636] bg-[#121218]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
              Welcome to the Space
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F8FAFC]">
              Learn Music. Share Knowledge. Create Your Sound.
            </h2>
            <SoundWave className="pt-2" />
          </div>
          <div className="lg:col-span-7 space-y-4 text-[#94A3B8] leading-relaxed">
            <p>
              <strong className="text-[#F8FAFC]">Devano Music Space</strong> adalah platform edukasi
              musik dan ruang diskusi yang dibangun oleh {CONTACT_CONFIG.ownerName} untuk siapa saja
              yang ingin belajar gitar, memahami teori musik, dan mendiskusikan tantangan belajar
              musik secara terbuka.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#181822] border border-[#262636] text-xs font-medium text-[#C4B5FD] hover:border-[#8B5CF6]"
              >
                <Sliders className="w-3.5 h-3.5" />
                Buka Interactive Tools
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 3. FEATURED MUSIC LESSONS & POPULAR TOPICS */}
      <motion.section {...fadeUp} className="py-20 border-b border-[#262636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
                Education Center
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F8FAFC] mt-1">
                Featured Lessons &amp; Popular Topics
              </h2>
            </div>
            <Link
              to="/learn"
              className="text-sm font-medium text-[#C4B5FD] hover:text-[#8B5CF6] inline-flex items-center gap-1"
            >
              Lihat Semua Materi <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredTopics.map((cat) => (
              <Link
                key={cat.id}
                to={`/learn?cat=${cat.id}`}
                className="group bg-[#121218] border border-[#262636] rounded-xl p-6 hover:border-[#8B5CF6] transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#8B5CF6]/15 text-[#C4B5FD]">
                    Kategori {cat.code}
                  </span>
                  <Music className="w-4 h-4 text-[#94A3B8] group-hover:text-[#8B5CF6]" />
                </div>
                <h3 className="font-display font-semibold text-xl text-[#F8FAFC] mt-4 group-hover:text-[#C4B5FD] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">{cat.description}</p>
                <div className="mt-4 text-xs text-[#C4B5FD] font-medium">
                  {cat.lessons.length} Pelajaran &rarr;
                </div>
              </Link>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 4. LATEST EDUCATIONAL ARTICLES */}
      <motion.section {...fadeUp} className="py-20 border-b border-[#262636] bg-[#121218]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
                Music Library
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F8FAFC] mt-1">
                Latest Educational Articles
              </h2>
            </div>
            <Link
              to="/library"
              className="text-sm font-medium text-[#C4B5FD] hover:text-[#8B5CF6] inline-flex items-center gap-1"
            >
              Jelajahi Library <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((art) => (
              <Link
                key={art.id}
                to={`/library?article=${art.id}`}
                className="bg-[#121218] border border-[#262636] rounded-xl p-6 flex flex-col justify-between hover:border-[#8B5CF6] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#8B5CF6] font-semibold">{art.category}</span>
                    <span className="text-[#94A3B8]">{art.readTime}</span>
                  </div>
                  <h3 className="font-display font-semibold text-lg text-[#F8FAFC] leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{art.summary}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#C4B5FD]">
                  <BookOpen className="w-3.5 h-3.5" /> Baca Artikel
                </span>
              </Link>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 5. CONSULTATION & CREATOR PROFILE PREVIEW */}
      <motion.section {...fadeUp} className="py-20 border-b border-[#262636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#121218] border border-[#262636] rounded-2xl p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B5CF6] font-semibold">
                <CalendarClock className="w-4 h-4" /> Music Consultation
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC]">
                Let's Grow Your Musical Knowledge Together.
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Punya kesulitan memahami chord progression, teknik gitar, atau teori musik? Ajukan
                sesi diskusi atau konsultasi langsung melalui WhatsApp.
              </p>
            </div>
            <Link
              to="/consultation"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#8B5CF6] text-white text-sm font-semibold w-fit hover:bg-[#7C3AED] transition-colors"
            >
              Request Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-[#121218] border border-[#262636] rounded-2xl p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C4B5FD] font-semibold">
                <User className="w-4 h-4" /> About The Creator
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC]">
                {CONTACT_CONFIG.ownerName}
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Pelajar {CONTACT_CONFIG.school} ({CONTACT_CONFIG.className}) yang aktif mendalami
                gitar, teori musik, dan berpengalaman tampil di Spectashow Moklet 34 serta Antareja
                Season 4.
              </p>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#C4B5FD] hover:text-[#8B5CF6]"
            >
              Kenali Lebih Dekat <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* 6. FAQ PREVIEW & CONTACT */}
      <motion.section {...fadeUp} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B5CF6] font-semibold">
              <Sparkles className="w-4 h-4" /> FAQ
            </div>
            <h2 className="font-display font-bold text-3xl text-[#F8FAFC]">
              Pertanyaan yang Sering Diajukan
            </h2>
            <div className="space-y-3 pt-2">
              {faqItems.slice(0, 3).map((item) => (
                <div
                  key={item.q}
                  className="bg-[#121218] border border-[#262636] rounded-xl p-5 space-y-1.5"
                >
                  <div className="font-semibold text-[#F8FAFC] text-sm">{item.q}</div>
                  <p className="text-sm text-[#94A3B8]">{item.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#121218] border border-[#262636] rounded-2xl p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B5CF6] font-semibold">
                <Mail className="w-4 h-4" /> Contact
              </div>
              <h3 className="font-display font-bold text-3xl text-[#F8FAFC]">
                Hubungi Devano
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Ingin bertanya seputar musik, berdiskusi, atau berkolaborasi? Silakan hubungi melalui
                halaman Contact atau WhatsApp resmi.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="px-5 py-3 rounded-lg bg-[#8B5CF6] text-white text-sm font-semibold hover:bg-[#7C3AED] transition-colors"
              >
                Buka Halaman Contact
              </Link>
              <a
                href={CONTACT_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-lg bg-[#181822] border border-[#262636] text-sm font-semibold text-[#F8FAFC] hover:border-[#8B5CF6] transition-colors"
              >
                Chat WhatsApp
              </a>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
