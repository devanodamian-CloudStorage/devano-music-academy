import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, HelpCircle } from 'lucide-react'
import { LIBRARY_ARTICLES } from '../data/articlesData'

export default function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const article = LIBRARY_ARTICLES.find((a) => a.slug === slug)

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-white">
          Artikel tidak ditemukan
        </h1>
        <p className="text-sm text-[#A1A1AA]">
          Artikel yang kamu tuju tidak tersedia di Music Library.
        </p>
        <Link
          to="/library"
          className="inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-6 py-3 text-xs font-bold text-white"
        >
          Kembali ke Music Library
        </Link>
      </div>
    )
  }

  const related = article.relatedSlugs
    .map((s) => LIBRARY_ARTICLES.find((a) => a.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  return (
    <div className="studio-grid-bg min-h-screen">
      <section className="border-b border-white/10 bg-[#0d0d12]/90">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            to="/library"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#C4B5FD] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Music Library
          </Link>

          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 px-3 py-0.5 font-semibold text-[#C4B5FD]">
                {article.category}
              </span>
              <span className="text-[#A1A1AA]">{article.readTime}</span>
              <span className="text-[#A1A1AA]">· Oleh {article.author}</span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
              {article.title}
            </h1>

            <p className="font-editorial text-2xl italic leading-relaxed text-[#C4B5FD]">
              {article.excerpt}
            </p>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-6 text-base leading-[1.85] text-[#E2E8F0] sm:text-lg">
          {article.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="rounded-3xl border border-[#8B5CF6]/35 bg-[#151520] p-6 sm:p-7">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
            <BookOpen className="h-4 w-4 text-[#8B5CF6]" />
            <span>Intisari Artikel</span>
          </div>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
            {article.keyTakeaways.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Ask Devano CTA */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-[#141418] p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#8B5CF6]" />
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Ingin Berdiskusi Tentang Topik Ini?
              </h2>
              <p className="text-sm text-[#A1A1AA]">
                Kirim pertanyaanmu langsung ke Devano melalui halaman Ask Devano.
              </p>
            </div>
          </div>
          <Link
            to="/ask"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#8B5CF6] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#7C3AED]"
          >
            Ask Devano <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="space-y-4 border-t border-white/10 pt-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
              Artikel Terkait
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/library/${rel.slug}`}
                  className="rounded-2xl border border-white/10 bg-[#141418] p-5 transition hover:border-[#8B5CF6]/55"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C4B5FD]">
                    {rel.category}
                  </span>
                  <p className="mt-1.5 font-display text-base font-bold text-white">
                    {rel.title}
                  </p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">{rel.readTime}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  )
}
