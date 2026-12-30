import React, { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-beginners',
    question: 'Apakah pemula yang belum pernah memegang gitar bisa belajar di sini?',
    answer:
      'Tentu bisa! Kategori Guitar Fundamentals disusun khusus untuk pemula—mulai dari pengenalan anatomi gitar, cara menyetem standard tuning (E-A-D-G-B-E), posisi memegang gitar yang nyaman, hingga latihan membaca diagram chord pertama.',
  },
  {
    id: 'faq-experience',
    question: 'Apakah saya perlu memiliki pengalaman teori musik sebelumnya?',
    answer:
      'Tidak perlu. Seluruh materi teori musik di Devano Music Space dimulai dari nol dengan bahasa Indonesia yang ringan dan mudah dipahami, disertai contoh bunyi nyata dan penerapan langsung di fretboard gitar.',
  },
  {
    id: 'faq-theory-questions',
    question: 'Bisakah saya mengajukan pertanyaan tentang teori musik?',
    answer:
      'Sangat bisa. Anda dapat menggunakan halaman Ask Devano, memilih kategori Music Theory (atau kategori lain sesuai topikmu), menuliskan pertanyaanmu, lalu mengirimkannya langsung ke WhatsApp Devano untuk berdiskusi.',
  },
  {
    id: 'faq-consultation',
    question: 'Bisakah saya mengajukan konsultasi belajar gitar atau diskusi musik pribadi?',
    answer:
      'Bisa. Melalui halaman Music Consultation, Anda dapat memilih topik konsultasi (seperti Guitar Consultation, Chord & Progression, atau Music Learning Guidance), menentukan level pengalaman, serta mengajukan preferensi tanggal dan waktu. Permintaan akan dikonfirmasi secara personal oleh Devano via WhatsApp.',
  },
  {
    id: 'faq-contact',
    question: 'Bagaimana cara menghubungi Devano?',
    answer:
      'Anda dapat langsung menghubungi Devano melalui WhatsApp resmi di +62 881-9685-062 (https://wa.me/628819685062) atau melalui halaman Ask Devano, Music Consultation, dan Contact.',
  },
  {
    id: 'faq-free',
    question: 'Apakah seluruh materi pembelajaran dan alat interaktif di website ini gratis?',
    answer:
      'Ya, seluruh modul Learn Music, Music Library, Chord Library, Interactive Fretboard, Scale Explorer, Digital Metronome, Music Dictionary, dan Music Quiz dapat diakses secara gratis sebagai ruang berbagi pengetahuan musik.',
  },
]

export const FaqSection: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  return (
    <section id="faq" className={compact ? '' : 'mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8'}>
      <div className="mb-8 space-y-2">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C4B5FD]">
          <HelpCircle className="h-4 w-4 text-[#8B5CF6]" />
          FREQUENTLY ASKED QUESTIONS
        </span>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Pertanyaan yang Sering Diajukan
        </h2>
        <p className="max-w-2xl text-sm text-[#A1A1AA]">
          Jawaban singkat untuk membantu kamu mengenal cara belajar, bertanya, dan berkonsultasi di Devano Music Space.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id
          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition ${
                isOpen
                  ? 'border-[#8B5CF6]/55 bg-[#16161d]'
                  : 'border-white/10 bg-[#121216] hover:border-white/20'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
              >
                <span className="font-display text-base font-semibold text-white">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#C4B5FD] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#8B5CF6]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-white/10 px-5 pb-5 pt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
