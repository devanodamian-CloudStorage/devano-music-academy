import React, { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Menu, Music2, X } from 'lucide-react'
import { GUITAR_MODULES } from '../data/guitarLessons'
import { MUSIC_THEORY_MODULES } from '../data/musicTheory'
import { useProgress } from '../context/ProgressContext'

interface DropdownItem {
  label: string
  sublabel?: string
  to: string
}

interface NavEntry {
  label: string
  to: string
  dropdown?: DropdownItem[]
}

const TOOL_LINKS: DropdownItem[] = [
  { label: 'Interactive Fretboard', sublabel: '6 Senar × 15 Fret + Audio', to: '/tools?tab=fretboard' },
  { label: 'Chord Explorer', sublabel: 'Struktur & Diagram Jari', to: '/tools?tab=chord-explorer' },
  { label: 'Scale Explorer', sublabel: 'Major, Minor, Pentatonic, Blues', to: '/tools?tab=scale-explorer' },
  { label: 'Digital Metronome', sublabel: 'BPM 40–240 + Visual Beat', to: '/tools?tab=metronome' },
  { label: 'Music Dictionary', sublabel: 'Kamus Istilah Musik', to: '/tools?tab=dictionary' },
]

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const navRef = useRef<HTMLElement | null>(null)
  const { overallPercentage } = useProgress()

  const navEntries: NavEntry[] = [
    { label: 'Home', to: '/' },
    { label: 'About Devano', to: '/about' },
    {
      label: 'Guitar Lessons',
      to: '/guitar',
      dropdown: GUITAR_MODULES.map((m) => ({
        label: `${m.number} — ${m.title}`,
        sublabel: m.subtitle,
        to: `/guitar?module=${m.id}`,
      })),
    },
    {
      label: 'Music Theory',
      to: '/theory',
      dropdown: MUSIC_THEORY_MODULES.map((m) => ({
        label: `${m.number} — ${m.title}`,
        sublabel: m.subtitle,
        to: `/theory?module=${m.id}`,
      })),
    },
    { label: 'Chord Library', to: '/chords' },
    {
      label: 'Interactive Tools',
      to: '/tools',
      dropdown: TOOL_LINKS,
    },
    { label: 'Music Quiz', to: '/quiz' },
    { label: 'Contact', to: '/contact' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [location.pathname, location.search])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const isRouteActive = (to: string) => {
    if (to === '/') return location.pathname === '/'
    return location.pathname.startsWith(to)
  }

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#090909]/92 backdrop-blur-xl shadow-2xl shadow-black/50'
          : 'border-b border-white/5 bg-[#090909]/80 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="DEVANO MUSIC ACADEMY Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6A85F]/40 bg-[#171717] text-[#D6A85F] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#D6A85F]">
            <Music2 className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-[0.14em] text-white sm:text-base">
              DEVANO MUSIC ACADEMY
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#D6A85F]">
              By Devano Damian Herdy
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main Navigation">
          {navEntries.map((entry) => {
            const active = isRouteActive(entry.to)
            if (!entry.dropdown) {
              return (
                <NavLink
                  key={entry.to}
                  to={entry.to}
                  className={`rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                    active
                      ? 'bg-[#D6A85F]/12 text-[#D6A85F]'
                      : 'text-[#A1A1AA] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {entry.label}
                </NavLink>
              )
            }

            const isOpen = openDropdown === entry.label
            return (
              <div
                key={entry.to}
                className="relative"
                onMouseEnter={() => setOpenDropdown(entry.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => navigate(entry.to)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#D6A85F]/12 text-[#D6A85F]'
                        : 'text-[#A1A1AA] hover:bg-white/5 hover:text-white'
                    }`}
                    aria-expanded={isOpen}
                  >
                    <span>{entry.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#D6A85F]' : ''
                      }`}
                    />
                  </button>
                </div>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-2 w-80 z-50">
                    <div className="rounded-2xl border border-white/12 bg-[#121212]/98 p-2 shadow-2xl shadow-black/80 backdrop-blur-xl">
                      <Link
                        to={entry.to}
                        className="mb-1 block rounded-xl border border-[#D6A85F]/20 bg-[#D6A85F]/8 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#D6A85F] transition hover:bg-[#D6A85F]/15"
                      >
                        Buka Semua {entry.label} →
                      </Link>
                      <div className="space-y-0.5">
                        {entry.dropdown.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            className="block rounded-xl px-3.5 py-2 transition hover:bg-white/6"
                          >
                            <span className="block text-xs font-semibold text-white">
                              {sub.label}
                            </span>
                            {sub.sublabel && (
                              <span className="block text-[11px] text-[#A1A1AA] line-clamp-1">
                                {sub.sublabel}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        {/* Right Progress Pill + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/quiz#progress"
            title="Lihat progres belajar & riwayat kuis"
            className="hidden items-center gap-2 rounded-full border border-white/12 bg-[#171717] px-3 py-1.5 text-xs transition hover:border-[#D6A85F]/50 sm:inline-flex"
          >
            <span className="h-2 w-2 rounded-full bg-[#D6A85F]" />
            <span className="text-[#A1A1AA]">Progress</span>
            <span className="font-display font-semibold text-white">{overallPercentage}%</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#171717] text-white transition hover:border-[#D6A85F]/60 xl:hidden cursor-pointer"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0d0d0d] px-4 py-4 xl:hidden max-h-[82vh] overflow-y-auto">
          <div className="mb-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#171717] px-3.5 py-2.5 text-xs">
            <span className="text-[#A1A1AA]">Progres Kurikulum Kamu</span>
            <Link to="/quiz#progress" className="font-display font-bold text-[#D6A85F]">
              {overallPercentage}% Selesai →
            </Link>
          </div>
          <nav className="space-y-1" aria-label="Mobile Navigation">
            {navEntries.map((entry) => {
              const active = isRouteActive(entry.to)
              const expanded = mobileExpanded === entry.label

              if (!entry.dropdown) {
                return (
                  <Link
                    key={entry.to}
                    to={entry.to}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'bg-[#D6A85F]/15 text-[#D6A85F]'
                        : 'text-white/90 hover:bg-white/5'
                    }`}
                  >
                    {entry.label}
                  </Link>
                )
              }

              return (
                <div key={entry.to} className="rounded-xl border border-white/8 bg-[#121212]">
                  <div className="flex items-center justify-between px-3.5 py-2.5">
                    <Link
                      to={entry.to}
                      className={`text-sm font-medium ${
                        active ? 'text-[#D6A85F]' : 'text-white/90'
                      }`}
                    >
                      {entry.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded((prev) =>
                          prev === entry.label ? null : entry.label,
                        )
                      }
                      className="rounded-lg p-1 text-[#A1A1AA] hover:bg-white/10 hover:text-white cursor-pointer"
                      aria-label={`Toggle submenu ${entry.label}`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          expanded ? 'rotate-180 text-[#D6A85F]' : ''
                        }`}
                      />
                    </button>
                  </div>
                  {expanded && (
                    <div className="space-y-1 border-t border-white/8 px-3 py-2">
                      {entry.dropdown.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          className="block rounded-lg px-2.5 py-1.5 text-xs text-[#A1A1AA] hover:bg-white/5 hover:text-white"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
