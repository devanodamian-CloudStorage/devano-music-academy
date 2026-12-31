interface ChordDiagramProps {
  chord: {
    name: string;
    baseFret?: number;
    frets: (number | 'x' | -1)[];
    fingers: (number | 0 | 'x' | -1)[];
  };
  compact?: boolean;
}

export function ChordDiagram({ chord }: ChordDiagramProps) {
  const startFret = chord.baseFret && chord.baseFret > 1 ? chord.baseFret : 1;
  const fretCount = 5;
  const stringNames = ['E', 'A', 'D', 'G', 'B', 'e'];

  return (
    <div className="bg-[#07070A] border border-[#262636] rounded-xl p-4 inline-flex flex-col items-center">
      <div className="text-xs font-semibold text-[#F8FAFC] mb-2">{chord.name}</div>
      <div className="relative">
        {/* Top markers: X or O */}
        <div className="grid grid-cols-6 gap-3 w-36 text-center text-[10px] font-mono mb-1">
          {chord.frets.map((f, i) => (
            <div key={i} className={f === 'x' ? 'text-red-400' : f === 0 ? 'text-[#C4B5FD]' : 'text-transparent'}>
              {f === 'x' ? 'X' : f === 0 ? 'O' : '.'}
            </div>
          ))}
        </div>

        {/* Fretboard Grid */}
        <div className="relative w-36 border-t-4 border-[#F8FAFC]">
          {startFret > 1 && (
            <span className="absolute -left-6 top-1 text-[10px] font-mono text-[#C4B5FD]">
              {startFret}fr
            </span>
          )}
          {Array.from({ length: fretCount }, (_, row) => {
            const currentFret = startFret + row;
            return (
              <div key={row} className="grid grid-cols-6 h-7 border-b border-[#262636] relative">
                {chord.frets.map((f, strIdx) => {
                  const isPressed = typeof f === 'number' && f === currentFret;
                  const finger = chord.fingers[strIdx];
                  return (
                    <div
                      key={strIdx}
                      className="border-r last:border-r-0 border-[#262636] flex items-center justify-center relative"
                    >
                      {isPressed && (
                        <span className="w-5 h-5 rounded-full bg-[#8B5CF6] text-white text-[10px] font-bold flex items-center justify-center z-10 shadow">
                          {finger !== 0 && finger !== 'x' ? finger : ''}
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
        <div className="grid grid-cols-6 gap-3 w-36 text-center text-[10px] font-mono text-[#94A3B8] mt-1.5">
          {stringNames.map((s, i) => (
            <div key={i}>{s}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ChordDiagram;
