import React from 'react'
import { useSearchParams } from 'react-router-dom'
import { BookA, Compass, Gauge, Guitar, Music, Sliders } from 'lucide-react'
import { InteractiveFretboardTool } from '../components/tools/InteractiveFretboardTool'
import { ChordExplorerTool } from '../components/tools/ChordExplorerTool'
import { ScaleExplorerTool } from '../components/tools/ScaleExplorerTool'
import { DigitalMetronomeTool } from '../components/tools/DigitalMetronomeTool'
import { MusicDictionaryTool } from '../components/tools/MusicDictionaryTool'

type ToolTabId =
  | 'fretboard'
  | 'chord-explorer'
  | 'scale-explorer'
  | 'metronome'
  | 'dictionary'

const TOOL_TABS: Array<{
  id: ToolTabId
  label: string
  subtitle: string
  icon: React.ComponentType<{ className?: string }>
}> = [
  {
    id: 'fretboard',
    label: 'A. Interactive Fretboard',
    subtitle: '6 Senar · 15 Fret · Tuning Interval',
    icon: Guitar,
  },
  {
    id: 'chord-explorer',
    label: 'B. Chord Explorer',
    subtitle: 'Diagram Jari & Visualisasi Fretboard',
    icon: Music,
  },
  {
    id: 'scale-explorer',
    label: 'C. Scale Explorer',
    subtitle: 'Major, Minor, Pentatonic, Blues',
    icon: Compass,
  },
  {
    id: 'metronome',
    label: 'D. Digital Metronome',
    subtitle: 'BPM, Beat Visual & Tap Tempo',
    icon: Gauge,
  },
  {
    id: 'dictionary',
    label: 'E. Music Dictionary',
    subtitle: 'Kamus Istilah Musik Lengkap',
    icon: BookA,
  },
]

export const InteractiveToolsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const tabParam = searchParams.get('tab') as ToolTabId | null
  const activeTab: ToolTabId = TOOL_TABS.some((t) => t.id === tabParam)
    ? (tabParam as ToolTabId)
    : 'fretboard'

  const handleTabChange = (id: ToolTabId) => {
    setSearchParams({ tab: id })
  }

  return (
    <div className="studio-grid-bg min-h-screen">
      <section className="border-b border-white/10 bg-[#0d0d12]/90">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C4B5FD]">
              <Sliders className="h-4 w-4 text-[#8B5CF6]" />
              INTERACTIVE MUSIC TOOLS
            </span>
            <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
              Studio Alat Musik Digital
            </h1>
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              Praktikkan pemahaman teori dan permainan gitar secara langsung melalui lima alat interaktif dengan suara nyata berbasis Web Audio API.
            </p>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {TOOL_TABS.map((tab) => {
              const Icon = tab.icon
              const isSelected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition cursor-pointer ${
                    isSelected
                      ? 'border-[#8B5CF6] bg-[#1a1a24] shadow-lg shadow-[#8B5CF6]/15'
                      : 'border-white/10 bg-[#121217] hover:border-white/25'
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      isSelected ? 'text-[#C4B5FD]' : 'text-[#A1A1AA]'
                    }`}
                  />
                  <div className="mt-3">
                    <p className="font-display text-sm font-bold text-white">
                      {tab.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#A1A1AA]">{tab.subtitle}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {activeTab === 'fretboard' && <InteractiveFretboardTool />}
        {activeTab === 'chord-explorer' && <ChordExplorerTool />}
        {activeTab === 'scale-explorer' && <ScaleExplorerTool />}
        {activeTab === 'metronome' && <DigitalMetronomeTool />}
        {activeTab === 'dictionary' && <MusicDictionaryTool />}
      </section>
    </div>
  )
}

export default InteractiveToolsPage
