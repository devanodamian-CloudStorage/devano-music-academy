import React, { useMemo, useState } from 'react'
import { CalendarClock, ExternalLink, Info, MessageCircle } from 'lucide-react'
import {
  buildConsultationWhatsAppUrl,
  CONSULTATION_TOPICS,
  CONTACT_CONFIG,
  EXPERIENCE_LEVELS,
} from '../config/siteConfig'

export default function MusicConsultationPage() {
  const [fullName, setFullName] = useState('')
  const [topic, setTopic] = useState<string>(CONSULTATION_TOPICS[0])
  const [experienceLevel, setExperienceLevel] = useState<string>(EXPERIENCE_LEVELS[0])
  const [needsDescription, setNeedsDescription] = useState('')
  const [preferredDate, setPreferredDate] = useState('')
  const [preferredTime, setPreferredTime] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null)

  const previewText = useMemo(() => {
    return [
      'Halo Devano!',
      '',
      'Saya ingin mengajukan permintaan konsultasi musik melalui Devano Music Space.',
      '',
      `Nama Lengkap: ${fullName.trim() || '[Full Name]'}`,
      `Topik Konsultasi: ${topic}`,
      `Level Pengalaman Musik: ${experienceLevel}`,
      `Preferensi Tanggal: ${preferredDate || '[Tanggal belum dipilih]'}`,
      `Preferensi Waktu: ${preferredTime || '[Waktu belum dipilih]'}`,
      '',
      'Deskripsi Kebutuhan Konsultasi:',
      needsDescription.trim() || '[Deskripsi kebutuhan konsultasi]',
      '',
      'Mohon konfirmasinya apakah jadwal tersebut memungkinkan. Terima kasih!',
    ].join('\n')
  }, [fullName, topic, experienceLevel, preferredDate, preferredTime, needsDescription])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName.trim()) {
      setError('Mohon isi nama lengkap Anda.')
      return
    }
    if (!preferredDate) {
      setError('Mohon pilih preferensi tanggal konsultasi.')
      return
    }
    if (!preferredTime) {
      setError('Mohon pilih preferensi waktu konsultasi.')
      return
    }
    if (!needsDescription.trim() || needsDescription.trim().length < 8) {
      setError('Mohon jelaskan kebutuhan konsultasi Anda minimal 8 karakter.')
      return
    }

    setError(null)
    const waUrl = buildConsultationWhatsAppUrl({
      fullName,
      topic,
      experienceLevel,
      needsDescription,
      preferredDate,
      preferredTime,
    })
    setPreparedUrl(waUrl)
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="studio-grid-bg min-h-screen">
      {/* Header */}
      <section className="border-b border-white/10 bg-[#0d0d12]/90">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C4B5FD]">
              <CalendarClock className="h-4 w-4 text-[#8B5CF6]" />
              MUSIC CONSULTATION
            </span>
            <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
              Let&apos;s Grow Your Musical Knowledge Together.
            </h1>
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              Get in touch to discuss your musical interests, learning challenges, and questions about music.
            </p>
          </div>

          {/* Clickable Consultation Topic Cards */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CONSULTATION_TOPICS.map((item) => {
              const selected = topic === item
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTopic(item)}
                  className={`rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition cursor-pointer ${
                    selected
                      ? 'border-[#8B5CF6] bg-[#8B5CF6]/18 text-[#C4B5FD]'
                      : 'border-white/10 bg-[#141418] text-white/85 hover:border-white/25'
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Consultation Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-3xl border border-white/10 bg-[#141418] p-6 sm:p-9"
            >
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Formulir Pengajuan Konsultasi
                </h2>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                  Pengajuan ini bersifat permintaan diskusi yang akan dikonfirmasi ketersediaan waktunya secara langsung oleh Devano via WhatsApp.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-2xl border border-rose-500/50 bg-rose-500/12 px-4 py-3 text-sm text-rose-200"
                >
                  {error}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="consult-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]"
                  >
                    Nama Lengkap *
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nama lengkap Anda"
                    className="w-full rounded-xl border border-white/12 bg-[#090909] px-4 py-3 text-sm text-white placeholder-[#71717a] focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="consult-level"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]"
                  >
                    Level Pengalaman Musik *
                  </label>
                  <select
                    id="consult-level"
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full rounded-xl border border-white/12 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
                  >
                    {EXPERIENCE_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="consult-topic"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]"
                >
                  Topik Konsultasi *
                </label>
                <select
                  id="consult-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-white/12 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
                >
                  {CONSULTATION_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="consult-date"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]"
                  >
                    Preferensi Tanggal *
                  </label>
                  <input
                    id="consult-date"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-white/12 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="consult-time"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]"
                  >
                    Preferensi Waktu *
                  </label>
                  <input
                    id="consult-time"
                    type="time"
                    required
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full rounded-xl border border-white/12 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="consult-desc"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]"
                >
                  Deskripsi Kebutuhan Konsultasi *
                </label>
                <textarea
                  id="consult-desc"
                  required
                  rows={4}
                  value={needsDescription}
                  onChange={(e) => setNeedsDescription(e.target.value)}
                  placeholder="Jelaskan tantangan belajarmu, bagian teori/teknik gitar yang ingin dibahas, atau target yang ingin kamu capai..."
                  className="w-full rounded-xl border border-white/12 bg-[#090909] px-4 py-3 text-sm text-white placeholder-[#71717a] focus:border-[#8B5CF6] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#8B5CF6] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#7C3AED] purple-glow sm:w-auto cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                Request Consultation via WhatsApp
              </button>

              {preparedUrl && (
                <div className="rounded-2xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/12 p-4 text-xs leading-relaxed text-[#E2E8F0]">
                  <p className="font-semibold text-[#C4B5FD]">
                    Permintaan konsultasi telah diformat untuk WhatsApp!
                  </p>
                  <p className="mt-1 text-[#A1A1AA]">
                    Jadwal belum otomatis terkonfirmasi sampai Devano membalas dan menyetujui secara langsung via WhatsApp. Silakan kirim pesan pada tab WhatsApp yang terbuka atau klik:
                  </p>
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#C4B5FD] underline"
                  >
                    Buka WhatsApp ({CONTACT_CONFIG.whatsappDisplay}) <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </form>
          </div>

          {/* Preview & Policy */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-[#141418] p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B5FD]">
                <Info className="h-4 w-4 text-[#8B5CF6]" />
                <span>Pratinjau Pengajuan WhatsApp</span>
              </div>
              <pre className="whitespace-pre-wrap rounded-2xl border border-white/10 bg-[#090909] p-4 font-sans text-xs leading-relaxed text-[#CBD5E1]">
                {previewText}
              </pre>
              <div className="rounded-2xl border border-white/10 bg-[#0d0d12] p-4 text-xs leading-relaxed text-[#A1A1AA]">
                <strong className="text-white">Catatan Jadwal:</strong> Website ini tidak menjanjikan ketersediaan slot secara otomatis. Permintaan konsultasi tetap berstatus <em>request</em> hingga Devano mengonfirmasinya secara pribadi melalui WhatsApp.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
