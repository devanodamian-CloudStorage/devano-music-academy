import React, { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { MUSIC_DICTIONARY, type MusicDictionaryEntry } from '../../data/dictionaryData'

const DICT_CATEGORIES: Array<'All' | MusicDictionaryEntry['category']> = [
  'All',
  'Basic Theory',
  'Scales & Notes',
  'Harmony & Chords',
  'Guitar Technique',
  'Rhythm & Tempo',
]

export const MusicDictionaryTool: React.FC = () => {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<'All' | MusicDictionaryEntry['category']>('All')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MUSIC_DICTIONARY.filter((entry) => {
      const catMatch = category === 'All' || entry.category === category
      const textMatch =
        !q ||
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q)
      return catMatch && textMatch
    })
  }, [query, category])

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 space-y-4">
        <div className="relative max-w-lg">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari istilah musik (mis. Arpeggio, Cadence, Enharmonic, Timbre)..."
            className="w-full rounded-xl border border-white/10 bg-[#090909] py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#71717a] focus:border-[#D6A85F] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {DICT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                category === cat
                  ? 'border-[#D6A85F] bg-[#D6A85F]/15 text-[#D6A85F]'
                  : 'border-white/10 bg-[#171717] text-[#A1A1AA] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-[#A1A1AA]">
        Menampilkan <strong className="text-white">{results.length}</strong> istilah musik
      </p>

      {results.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#121212] p-10 text-center">
          <p className="font-display text-lg font-bold text-white">
            Istilah tidak ditemukan
          </p>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Coba kata kunci lain atau pilih kategori “All”.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {results.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121212] p-5 transition hover:border-[#D6A85F]/45"
            >
              <div>
                <span className="inline-block rounded-full bg-[#D6A85F]/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#D6A85F]">
                  {item.category}
                </span>
                <h3 className="mt-2.5 font-display text-lg font-bold text-white">
                  {item.term}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.definition}
                </p>
              </div>
              {item.example && (
                <p className="mt-3 border-t border-white/8 pt-2.5 text-xs text-white/75">
                  <strong className="text-[#D6A85F]">Contoh: </strong>
                  {item.example}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
