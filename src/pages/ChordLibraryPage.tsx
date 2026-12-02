import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search, Music } from 'lucide-react'
import { CHORD_LIBRARY, type ChordQuality } from '../data/chordsData'
import { ChordDiagram } from '../components/ChordDiagram'

const QUALITY_FILTERS: Array<'All' | ChordQuality> = [
  'All',
  'Major',
  'Minor',
  'Dominant 7th',
  'Major 7th',
  'Minor 7th',
  'Suspended',
  'Barre',
  'Diminished & Augmented',
]

const ROOT_FILTERS = ['All', 'C', 'D', 'E', 'F', 'G', 'A', 'B']

export const ChordLibraryPage: React.FC = () => {
  const [search, setSearch] = useState('')
  const [qualityFilter, setQualityFilter] = useState<'All' | ChordQuality>('All')
  const [rootFilter, setRootFilter] = useState('All')

  const filteredChords = useMemo(() => {
    const q = search.trim().toLowerCase()
    return CHORD_LIBRARY.filter((chord) => {
      const matchesQuality = qualityFilter === 'All' || chord.quality === qualityFilter
      const matchesRoot = rootFilter === 'All' || chord.root === rootFilter
      const matchesSearch =
        !q ||
        chord.name.toLowerCase().includes(q) ||
        chord.symbol.toLowerCase().includes(q) ||
        chord.notes.some((n) => n.toLowerCase().includes(q)) ||
        chord.quality.toLowerCase().includes(q)
      return matchesQuality && matchesRoot && matchesSearch
    })
  }, [search, qualityFilter, rootFilter])

  return (
    <div className="studio-grid-bg min-h-screen">
      <section className="border-b border-white/10 bg-[#0c0c0c]/90">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D6A85F]">
                <Music className="h-4 w-4" />
                GUITAR CHORD ARCHIVE
              </span>
              <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
                Chord Library
              </h1>
              <p className="text-base leading-relaxed text-[#A1A1AA]">
                Katalog diagram posisi jari chord gitar lengkap dengan nada penyusun, rumus interval, dan tombol Play untuk mendengarkan bunyi strumming aslinya.
              </p>
            </div>
            <Link
              to="/tools?tab=chord-explorer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D6A85F] px-5 py-2.5 text-xs font-bold text-[#090909] transition hover:bg-[#e5be7e]"
            >
              Visualisasi di Chord Explorer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Search & Filters */}
          <div className="mt-10 space-y-4 rounded-3xl border border-white/10 bg-[#121212] p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari chord (mis. Cmaj7, F, Bm, Minor)..."
                  className="w-full rounded-xl border border-white/10 bg-[#090909] py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#71717a] focus:border-[#D6A85F] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-xs text-[#A1A1AA]">Root:</span>
                {ROOT_FILTERS.map((root) => (
                  <button
                    key={root}
                    type="button"
                    onClick={() => setRootFilter(root)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      rootFilter === root
                        ? 'bg-[#D6A85F] text-[#090909]'
                        : 'bg-[#171717] text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {root}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
              {QUALITY_FILTERS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setQualityFilter(q)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    qualityFilter === q
                      ? 'border-[#D6A85F] bg-[#D6A85F]/15 text-[#D6A85F]'
                      : 'border-white/10 bg-[#171717] text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="mb-6 text-xs text-[#A1A1AA]">
          Menampilkan <strong className="text-white">{filteredChords.length}</strong> chord
        </p>

        {filteredChords.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#121212] p-12 text-center">
            <p className="font-display text-lg font-bold text-white">
              Chord tidak ditemukan
            </p>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Coba ubah kata kunci pencarian atau reset filter root/jenis chord.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setQualityFilter('All')
                setRootFilter('All')
              }}
              className="mt-4 rounded-full bg-[#D6A85F] px-5 py-2 text-xs font-bold text-[#090909] cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredChords.map((chord) => (
              <div key={chord.id} className="flex flex-col">
                <ChordDiagram chord={chord} />
                <div className="mt-2 rounded-2xl border border-white/5 bg-[#101010] px-4 py-3 text-xs text-[#A1A1AA]">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="font-semibold text-[#D6A85F]">{chord.quality}</span>
                    <span>{chord.difficulty}</span>
                  </div>
                  <p className="leading-relaxed">{chord.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
