import React, { useState } from 'react'
import { CheckCircle2, Mail, Send, Share2, User } from 'lucide-react'
import { BRAND_IDENTITY, CREATOR_PROFILE } from '../data/brand'

interface SocialPlaceholder {
  platform: string
  statusText: string
  hint: string
}

const SOCIAL_PLACEHOLDERS: SocialPlaceholder[] = [
  {
    platform: 'Instagram',
    statusText: 'Tautan akun Instagram akan ditambahkan',
    hint: 'Placeholder siap diisi URL resmi Instagram',
  },
  {
    platform: 'YouTube',
    statusText: 'Tautan kanal YouTube akan ditambahkan',
    hint: 'Placeholder siap diisi URL kanal musik resmi',
  },
  {
    platform: 'TikTok',
    statusText: 'Tautan akun TikTok akan ditambahkan',
    hint: 'Placeholder siap diisi URL akun TikTok resmi',
  },
  {
    platform: 'Email',
    statusText: 'Alamat email resmi akan ditambahkan',
    hint: 'Placeholder siap diisi kontak email resmi',
  },
]

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('')
  const [senderContact, setSenderContact] = useState('')
  const [topic, setTopic] = useState('Pertanyaan Materi Gitar & Teori')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return
    setSent(true)
  }

  return (
    <div className="studio-grid-bg min-h-screen">
      <section className="border-b border-white/10 bg-[#0c0c0c]/90">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D6A85F]">
              <Mail className="h-4 w-4" />
              CONTACT FOUNDER
            </span>
            <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
              Hubungi {CREATOR_PROFILE.fullName}
            </h1>
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              Kirimkan pertanyaan seputar materi gitar, teori musik, masukan pengembangan platform, atau kolaborasi edukasi musik untuk {BRAND_IDENTITY.name}.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Creator Contact Card & Social Placeholders */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-[#121212] p-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D6A85F]/35 bg-[#D6A85F]/10 text-[#D6A85F]">
                  <User className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold text-white">
                    {CREATOR_PROFILE.fullName}
                  </h2>
                  <p className="text-xs text-[#D6A85F]">
                    {CREATOR_PROFILE.position} · {CREATOR_PROFILE.school}
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#A1A1AA]">
                {CREATOR_PROFILE.shortSummary}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#121212] p-7">
              <div className="mb-4 flex items-center gap-2">
                <Share2 className="h-4 w-4 text-[#D6A85F]" />
                <h3 className="font-display text-lg font-bold text-white">
                  Social Media Links
                </h3>
              </div>
              <p className="mb-4 text-xs text-[#A1A1AA]">
                Slot tautan media sosial disiapkan khusus agar dapat diisi tautan resmi di masa mendatang tanpa mengarang informasi pribadi.
              </p>
              <div className="space-y-2.5">
                {SOCIAL_PLACEHOLDERS.map((item) => (
                  <div
                    key={item.platform}
                    className="rounded-2xl border border-dashed border-white/15 bg-[#0d0d0d] px-4 py-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-white">
                        {item.platform}
                      </span>
                      <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] text-[#D6A85F]">
                        Placeholder
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#A1A1AA]">{item.statusText}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#121212] p-7 sm:p-9">
              <h2 className="font-display text-2xl font-bold text-white">
                Formulir Pesan
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Tulis pesanmu di bawah ini untuk {CREATOR_PROFILE.fullName}.
              </p>

              {sent ? (
                <div className="mt-8 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-6 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                  <h3 className="font-display text-xl font-bold text-white">
                    Pesan Siap Dikirim!
                  </h3>
                  <p className="text-sm text-[#A1A1AA]">
                    Terima kasih, <strong className="text-white">{name}</strong>. Pesan mengenai{' '}
                    <strong className="text-[#D6A85F]">{topic}</strong> telah tercatat secara lokal pada formulir halaman ini.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      setName('')
                      setSenderContact('')
                      setMessage('')
                    }}
                    className="mt-2 rounded-full bg-[#D6A85F] px-6 py-2.5 text-xs font-bold text-[#090909] cursor-pointer"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Masukkan namamu"
                        className="w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-sm text-white placeholder-[#71717a] focus:border-[#D6A85F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-info"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]"
                      >
                        Kontak Pengirim (Opsional)
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        value={senderContact}
                        onChange={(e) => setSenderContact(e.target.value)}
                        placeholder="Email / Instagram kamu"
                        className="w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-sm text-white placeholder-[#71717a] focus:border-[#D6A85F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]"
                    >
                      Topik Pesan
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#D6A85F] focus:outline-none"
                    >
                      <option value="Pertanyaan Materi Gitar & Teori">
                        Pertanyaan Materi Gitar &amp; Teori
                      </option>
                      <option value="Saran Fitur & Pembelajaran">
                        Saran Fitur &amp; Pembelajaran
                      </option>
                      <option value="Apresiasi & Kolaborasi Musik">
                        Apresiasi &amp; Kolaborasi Musik
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]"
                    >
                      Isi Pesan
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tuliskan pesan, pertanyaan, atau masukanmu di sini..."
                      className="w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-sm text-white placeholder-[#71717a] focus:border-[#D6A85F] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#D6A85F] px-7 py-3.5 text-sm font-bold text-[#090909] transition hover:bg-[#e5be7e] cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Kirim Pesan
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
