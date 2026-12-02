import React from 'react'
import { Link } from 'react-router-dom'
import { Music2 } from 'lucide-react'
import { BRAND_IDENTITY } from '../data/brand'

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#090909] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6A85F]/40 bg-[#171717] text-[#D6A85F]">
                <Music2 className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold tracking-[0.14em] text-white">
                  {BRAND_IDENTITY.name}
                </h3>
                <p className="text-xs text-[#A1A1AA]">
                  Created and Developed by {BRAND_IDENTITY.founder}.
                </p>
              </div>
            </div>
            <p className="font-editorial text-xl italic text-[#D6A85F]">
              {BRAND_IDENTITY.footerQuote}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
              {BRAND_IDENTITY.brandDescription}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
              Kurikulum
            </p>
            <ul className="space-y-2 text-sm text-[#A1A1AA]">
              <li>
                <Link to="/guitar" className="transition hover:text-white">
                  Guitar Lessons (5 Modules)
                </Link>
              </li>
              <li>
                <Link to="/theory" className="transition hover:text-white">
                  Music Theory (6 Modules)
                </Link>
              </li>
              <li>
                <Link to="/chords" className="transition hover:text-white">
                  Chord Library
                </Link>
              </li>
              <li>
                <Link to="/quiz" className="transition hover:text-white">
                  Music Quiz & Progress
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6A85F]">
              Eksplorasi & Profil
            </p>
            <ul className="space-y-2 text-sm text-[#A1A1AA]">
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Devano & My Musical Journey
                </Link>
              </li>
              <li>
                <Link to="/tools?tab=fretboard" className="transition hover:text-white">
                  Interactive Guitar Fretboard
                </Link>
              </li>
              <li>
                <Link to="/tools?tab=chord-explorer" className="transition hover:text-white">
                  Chord & Scale Explorer
                </Link>
              </li>
              <li>
                <Link to="/tools?tab=metronome" className="transition hover:text-white">
                  Digital Metronome & Dictionary
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact Founder
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>{BRAND_IDENTITY.copyright}</p>
          <p className="tracking-wide text-white/60">
            Guitar Education · Music Theory · Interactive Studio Tools
          </p>
        </div>
      </div>
    </footer>
  )
}
