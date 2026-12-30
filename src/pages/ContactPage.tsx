import { useState } from 'react';
import { MessageSquare, Instagram, Mail, Youtube, Send, CheckCircle2 } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contact';
import { faqItems } from '../data/faqData';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
      <div className="border-b border-[#262636] pb-8 space-y-3">
        <span className="text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
          Contact
        </span>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#F8FAFC]">
          Get in Touch
        </h1>
        <p className="text-[#94A3B8] max-w-xl">
          Hubungi {CONTACT_CONFIG.ownerName} untuk diskusi musik, pertanyaan belajar, atau
          kolaborasi.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#121218] border border-[#262636] rounded-2xl p-6 space-y-4">
            <div className="text-xs uppercase tracking-widest text-[#8B5CF6] font-semibold">
              Direct WhatsApp
            </div>
            <div className="font-display font-bold text-2xl text-[#F8FAFC]">
              +{CONTACT_CONFIG.whatsappNumber}
            </div>
            <a
              href={CONTACT_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#8B5CF6] text-white text-sm font-semibold hover:bg-[#7C3AED] transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              Chat via WhatsApp
            </a>
          </div>

          <div className="bg-[#121218] border border-[#262636] rounded-2xl p-6 space-y-4">
            <div className="text-xs uppercase tracking-widest text-[#C4B5FD] font-semibold">
              Configurable Social Channels
            </div>
            <div className="space-y-3 text-sm text-[#94A3B8]">
              <div className="flex items-center justify-between border-b border-[#262636] pb-2.5">
                <span className="flex items-center gap-2 text-[#F8FAFC]">
                  <Instagram className="w-4 h-4 text-[#8B5CF6]" /> {CONTACT_CONFIG.socials.instagram.label}
                </span>
                <span className="text-xs">{CONTACT_CONFIG.socials.instagram.handle}</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#262636] pb-2.5">
                <span className="flex items-center gap-2 text-[#F8FAFC]">
                  <Mail className="w-4 h-4 text-[#8B5CF6]" /> {CONTACT_CONFIG.socials.email.label}
                </span>
                <span className="text-xs">{CONTACT_CONFIG.socials.email.handle}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#F8FAFC]">
                  <Youtube className="w-4 h-4 text-[#8B5CF6]" /> {CONTACT_CONFIG.socials.youtube.label}
                </span>
                <span className="text-xs">{CONTACT_CONFIG.socials.youtube.handle}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#121218] border border-[#262636] rounded-2xl p-6 sm:p-8">
          <h2 className="font-display font-bold text-2xl text-[#F8FAFC] mb-5">Kirim Pesan</h2>
          {sent ? (
            <div className="bg-[#07070A] border border-[#8B5CF6] rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#C4B5FD] font-semibold">
                <CheckCircle2 className="w-5 h-5 text-[#8B5CF6]" />
                Pesan berhasil dicatat!
              </div>
              <p className="text-sm text-[#94A3B8]">
                Untuk respons lebih cepat, Anda juga dapat langsung menghubungi melalui WhatsApp.
              </p>
              <button
                onClick={() => setSent(false)}
                className="text-xs text-[#C4B5FD] underline"
              >
                Kirim Pesan Lain
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#C4B5FD] mb-1.5">
                  Nama Anda
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan nama..."
                  className="w-full bg-[#07070A] border border-[#262636] rounded-lg px-4 py-3 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#C4B5FD] mb-1.5">
                  Pesan
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tulis pesan Anda di sini..."
                  className="w-full bg-[#07070A] border border-[#262636] rounded-lg px-4 py-3 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#8B5CF6] text-white text-sm font-semibold hover:bg-[#7C3AED] transition-colors"
              >
                <Send className="w-4 h-4" />
                Kirim Pesan
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Full FAQ Section */}
      <section className="border-t border-[#262636] pt-14 space-y-6">
        <div className="space-y-1">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
            FAQ
          </span>
          <h2 className="font-display font-bold text-3xl text-[#F8FAFC]">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqItems.map((item) => (
            <div
              key={item.q}
              className="bg-[#121218] border border-[#262636] rounded-xl p-5 space-y-2"
            >
              <div className="font-semibold text-[#F8FAFC] text-sm">{item.q}</div>
              <p className="text-sm text-[#94A3B8] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
