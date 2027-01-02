interface ChordDiagramProps {
  chord: {
    name: string;
    baseFret?: number;
    frets: (number | 'x' | -1)[];
    fingers: (number | 0 | 'x' | -1)[];
    barre?: { fret: number; fromString: number; toString: number };
  };
  compact?: boolean;
}

const FINGER_COLORS: Record<number, string> = {
  1: 'bg-blue-500 text-white border-blue-300',
  2: 'bg-emerald-500 text-white border-emerald-300',
  3: 'bg-yellow-400 text-neutral-950 border-yellow-200',
  4: 'bg-purple-500 text-white border-purple-300',
};

const STRING_WIDTHS = ['w-[2.5px]', 'w-[2px]', 'w-[1.75px]', 'w-[1.5px]', 'w-[1.25px]', 'w-[1px]'];

export function ChordDiagram({ chord }: ChordDiagramProps) {
  const startFret = chord.baseFret && chord.baseFret > 1 ? chord.baseFret : 1;
  const fretCount = 5;
  const stringNames = ['E', 'A', 'D', 'G', 'B', 'e'];

  return (
    <div className="bg-[#121218] border border-[#262636] rounded-2xl p-4 inline-flex flex-col items-center shadow-xl">
      <div className="text-xs font-semibold text-[#F8FAFC] mb-2 tracking-wide">{chord.name}</div>

      <div className="relative">
        {/* Top markers: X or O */}
        <div className="grid grid-cols-6 w-40 text-center text-[11px] font-mono mb-1.5">
          {chord.frets.map((f, i) => (
            <div
              key={i}
              className={
                f === 'x' || f === -1
                  ? 'text-red-400 font-bold'
                  : f === 0
                  ? 'text-emerald-400 font-bold'
                  : 'text-transparent'
              }
            >
              {f === 'x' || f === -1 ? 'X' : f === 0 ? 'O' : '.'}
            </div>
          ))}
        </div>

        {/* Rosewood Fretboard Neck */}
        <div
          className="relative w-40 rounded-b-md overflow-hidden shadow-inner border-x border-b border-[#1A0D08]"
          style={{
            background:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 2px, transparent 2px, transparent 7px), linear-gradient(180deg, #3A1F14 0%, #2B160E 55%, #1E0F09 100%)',
          }}
        >
          {/* Bone Nut at Fret 1 */}
          {startFret === 1 ? (
            <div className="h-2 w-full bg-gradient-to-b from-[#F5EFE6] to-[#D6CBB8] border-b border-[#1A0D08]" />
          ) : (
            <div className="h-1 w-full bg-[#C0C4CC]/60" />
          )}

          {startFret > 1 && (
            <span className="absolute left-1 top-1.5 text-[9px] font-mono bg-[#07070A]/80 text-[#C4B5FD] px-1 rounded z-20">
              {startFret}fr
            </span>
          )}

          {Array.from({ length: fretCount }, (_, row) => {
            const currentFret = startFret + row;
            const hasBarre = chord.barre && chord.barre.fret === currentFret;

            return (
              <div
                key={row}
                className="grid grid-cols-6 h-8 relative border-b-2 border-[#C8CDD6]/80 shadow-[0_1px_2px_rgba(0,0,0,0.65)]"
              >
                {/* Continuous Barre Bar */}
                {hasBarre && chord.barre && (
                  <div
                    className="absolute top-1.5 h-5 rounded-full bg-blue-500/90 border border-blue-200 z-10 flex items-center justify-center text-[10px] font-bold text-white shadow-md"
                    style={{
                      left: `${((6 - chord.barre.fromString) / 6) * 100 + 4}%`,
                      right: `${((chord.barre.toString - 1) / 6) * 100 + 4}%`,
                    }}
                  >
                    1
                  </div>
                )}

                {chord.frets.map((f, strIdx) => {
                  const isPressed = typeof f === 'number' && f === currentFret;
                  const finger = chord.fingers[strIdx];
                  const fingerNum = typeof finger === 'number' ? finger : 0;
                  const colorClass =
                    FINGER_COLORS[fingerNum] || 'bg-[#8B5CF6] text-white border-purple-300';

                  return (
                    <div key={strIdx} className="flex items-center justify-center relative">
                      {/* Metallic String */}
                      <div
                        className={`h-full ${STRING_WIDTHS[strIdx]} bg-gradient-to-r from-[#8E949E] via-[#F1F5F9] to-[#64748B] shadow-[1px_0_2px_rgba(0,0,0,0.7)]`}
                      />
                      {/* Finger Dot */}
                      {isPressed && !(hasBarre && fingerNum === 1) && (
                        <span
                          className={`absolute w-5 h-5 rounded-full border text-[10px] font-bold flex items-center justify-center z-20 shadow-md ${colorClass}`}
                        >
                          {fingerNum > 0 ? fingerNum : ''}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Bottom String Names */}
        <div className="grid grid-cols-6 w-40 text-center text-[10px] font-mono text-[#94A3B8] mt-1.5">
          {stringNames.map((s, i) => (
            <div key={i}>{s}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ChordDiagram;
