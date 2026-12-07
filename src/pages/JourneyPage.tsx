import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Upload, Trash2, Film, Image as ImageIcon, Sparkles } from 'lucide-react';

interface ExperienceItem {
  id: string;
  code: string;
  title: string;
  category: string;
  description: string;
  highlight: string;
  reflection: string;
}

interface MediaDoc {
  id: string;
  expId: string;
  type: 'image' | 'video';
  src: string;
  caption: string;
}

const experiences: ExperienceItem[] = [
  {
    id: 'exp-01',
    code: 'EXPERIENCE 01',
    title: 'SPECTASHOW MOKLET 34',
    category: 'School Stage • SMK Telkom Malang',
    description:
      'Menjadi bagian dari pengalaman tampil dalam event Spectashow Moklet ke-34 di SMK Telkom Malang.',
    highlight: 'Penampilan panggung di lingkungan SMK Telkom Malang.',
    reflection:
      'Setiap panggung sekolah melatih mentalitas tampil, komunikasi musikal, dan keberanian membawakan karya di depan publik.',
  },
  {
    id: 'exp-02',
    code: 'EXPERIENCE 02',
    title: 'ANTAREJA SEASON 4',
    category: 'School Stage • SMK Telkom Malang',
    description:
      'Salah satu pengalaman bermusik Devano di panggung Antareja Season 4, yang menjadi bagian dari perjalanan dan perkembangan musikalnya.',
    highlight: 'Eksplorasi performa panggung pada gelaran Antareja Season 4.',
    reflection:
      'Dari persiapan hingga turun panggung, pengalaman ini memperluas perspektif tentang dinamika pertunjukan live.',
  },
  {
    id: 'exp-03',
    code: 'EXPERIENCE 03',
    title: 'LIVE MUSIC & COFFEE CULTURE',
    category: 'Intimate Stage • Coffee Spaces',
    description:
      'Selain tampil di lingkungan sekolah, Devano juga pernah mendapatkan kesempatan untuk mengisi live music di beberapa tempat kopi. Pengalaman ini menjadi bagian dari eksplorasi musik dan interaksi dengan berbagai suasana serta pendengar.',
    highlight: 'Interaksi musikal yang intim bersama pendengar di ruang-ruang kopi.',
    reflection:
      'Bermain di tempat kopi mengajarkan kepekaan terhadap suasana ruangan, dinamika volume, dan koneksi langsung dengan audiens.',
  },
  {
    id: 'exp-04',
    code: 'EXPERIENCE 04',
    title: 'MUSIC FESTIVALS',
    category: 'Independent & Street Culture',
    description:
      'Festival musik menjadi salah satu ruang bagi Devano untuk terus mengeksplorasi dunia musik, mengenal atmosfer pertunjukan, dan mengembangkan pengalaman sebagai seorang musisi muda.',
    highlight: 'Menyerap atmosfer pertunjukan, komunitas, dan energi festival musik.',
    reflection:
      'Festival adalah ruang belajar terbuka: mengamati tata panggung, karakter musisi lain, dan semangat musik independen.',
  },
];

export default function JourneyPage() {
  const [selectedExp, setSelectedExp] = useState<string>('exp-01');
  const [mediaDocs, setMediaDocs] = useState<MediaDoc[]>([]);
  const [caption, setCaption] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('devano_journey_media');
    if (saved) {
      try {
        setMediaDocs(JSON.parse(saved));
      } catch {
        setMediaDocs([]);
      }
    }
  }, []);

  const saveMedia = (items: MediaDoc[]) => {
    setMediaDocs(items);
    localStorage.setItem('devano_journey_media', JSON.stringify(items));
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const isVideo = file.type.startsWith('video/');
    const reader = new FileReader();
    reader.onload = () => {
      const newDoc: MediaDoc = {
        id: `${Date.now()}`,
        expId: selectedExp,
        type: isVideo ? 'video' : 'image',
        src: reader.result as string,
        caption: caption.trim() || file.name,
      };
      saveMedia([newDoc, ...mediaDocs]);
      setCaption('');
    };
    reader.readAsDataURL(file);
  };

  const removeMedia = (id: string) => {
    saveMedia(mediaDocs.filter((m) => m.id !== id));
  };

  const activeExp = experiences.find((e) => e.id === selectedExp) || experiences[0];
  const filteredMedia = mediaDocs.filter((m) => m.expId === selectedExp);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
      <div className="border-b border-[#242424] pb-10 space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] text-[#D97745]">
          Personal Portfolio &bull; Stage Archive
        </span>
        <h1 className="font-condensed text-5xl sm:text-7xl text-[#F4F1EA]">
          MY MUSICAL JOURNEY
        </h1>
        <p className="text-[#A1A1AA] max-w-2xl">
          Dokumentasi perjalanan Devano Damian Herdy dari panggung sekolah hingga ruang-ruang live music
          dan atmosfer festival.
        </p>
      </div>

      {/* Interactive Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-3">
          {experiences.map((exp) => {
            const active = exp.id === selectedExp;
            return (
              <button
                key={exp.id}
                onClick={() => setSelectedExp(exp.id)}
                className={`w-full text-left p-5 border transition-all ${
                  active
                    ? 'bg-[#171717] border-[#D97745]'
                    : 'bg-[#090909] border-[#242424] hover:border-[#A1A1AA]/50'
                }`}
              >
                <div className="text-[11px] font-mono text-[#D97745] tracking-widest">{exp.code}</div>
                <div className="font-condensed text-2xl text-[#F4F1EA] mt-1">{exp.title}</div>
                <div className="text-xs text-[#A1A1AA] mt-1">{exp.category}</div>
              </button>
            );
          })}
        </div>

        {/* Active Experience Detail & Documentation */}
        <motion.div
          key={activeExp.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-7 bg-[#171717] border border-[#242424] p-6 sm:p-8 space-y-6"
        >
          <div>
            <span className="text-xs font-mono text-[#D97745] tracking-widest">{activeExp.code}</span>
            <h2 className="font-condensed text-4xl text-[#F4F1EA] mt-1">{activeExp.title}</h2>
            <p className="text-xs uppercase tracking-widest text-[#D8C9AA] mt-1">{activeExp.category}</p>
          </div>

          <p className="text-[#F4F1EA]/90 leading-relaxed text-base">{activeExp.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-[#090909] border border-[#242424] p-4">
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#D97745] mb-1">Event Highlight</div>
              <p className="text-sm text-[#A1A1AA]">{activeExp.highlight}</p>
            </div>
            <div className="bg-[#090909] border border-[#242424] p-4">
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#D97745] mb-1">Personal Reflection</div>
              <p className="text-sm text-[#A1A1AA]">{activeExp.reflection}</p>
            </div>
          </div>

          {/* Upload Documentation */}
          <div className="border-t border-[#242424] pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#F4F1EA] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D97745]" />
                Performance Documentation (Foto / Video)
              </h3>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Keterangan singkat dokumentasi..."
                className="flex-1 bg-[#090909] border border-[#242424] px-3 py-2 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D97745]"
              />
              <label className="cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#D97745] text-[#090909] text-xs font-semibold uppercase tracking-widest hover:bg-[#D8C9AA] transition-colors">
                <Upload className="w-4 h-4" />
                Unggah Foto/Video
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleUpload}
                  className="hidden"
                />
              </label>
            </div>

            {filteredMedia.length === 0 ? (
              <div className="bg-[#090909] border border-dashed border-[#242424] p-8 text-center text-xs text-[#A1A1AA]">
                Belum ada dokumentasi yang diunggah untuk {activeExp.title}. Gunakan tombol di atas untuk
                menambahkan foto atau video asli.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredMedia.map((doc) => (
                  <div key={doc.id} className="bg-[#090909] border border-[#242424] overflow-hidden group">
                    <div className="aspect-video bg-black relative">
                      {doc.type === 'video' ? (
                        <video src={doc.src} controls className="w-full h-full object-cover" />
                      ) : (
                        <img src={doc.src} alt={doc.caption} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="p-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs text-[#D8C9AA] truncate">
                        {doc.type === 'video' ? (
                          <Film className="w-3.5 h-3.5 text-[#D97745] shrink-0" />
                        ) : (
                          <ImageIcon className="w-3.5 h-3.5 text-[#D97745] shrink-0" />
                        )}
                        <span className="truncate">{doc.caption}</span>
                      </div>
                      <button
                        onClick={() => removeMedia(doc.id)}
                        className="text-[#A1A1AA] hover:text-red-400 p-1"
                        title="Hapus"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
