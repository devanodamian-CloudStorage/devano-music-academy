// Web Audio API Studio Synthesis Engine for DEVANO MUSIC ACADEMY

class StudioAudioEngine {
  private ctx: AudioContext | null = null

  public getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  /**
   * Plucked acoustic/electric guitar tone using warm harmonic partials + lowpass envelope
   */
  public playGuitarNote(frequency: number, duration = 1.4, delaySeconds = 0, gainLevel = 0.24): void {
    const ctx = this.getContext()
    if (!ctx || !Number.isFinite(frequency) || frequency <= 0) return

    const startTime = ctx.currentTime + delaySeconds
    const masterGain = ctx.createGain()
    const filter = ctx.createBiquadFilter()

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(Math.min(4800, frequency * 7), startTime)
    filter.frequency.exponentialRampToValueAtTime(Math.max(420, frequency * 1.8), startTime + duration * 0.75)
    filter.Q.value = 1.2

    masterGain.gain.setValueAtTime(0.0001, startTime)
    masterGain.gain.linearRampToValueAtTime(gainLevel, startTime + 0.012)
    masterGain.gain.exponentialRampToValueAtTime(gainLevel * 0.45, startTime + 0.18)
    masterGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

    // Fundamental + warm harmonics for natural string timbre
    const partials: Array<{ ratio: number; amp: number; type: OscillatorType }> = [
      { ratio: 1, amp: 0.65, type: 'triangle' },
      { ratio: 2, amp: 0.28, type: 'sine' },
      { ratio: 3, amp: 0.14, type: 'sawtooth' },
      { ratio: 4, amp: 0.06, type: 'sine' },
    ]

    partials.forEach((p) => {
      const osc = ctx.createOscillator()
      const partialGain = ctx.createGain()
      osc.type = p.type
      osc.frequency.setValueAtTime(frequency * p.ratio, startTime)
      partialGain.gain.setValueAtTime(p.amp, startTime)
      osc.connect(partialGain)
      partialGain.connect(filter)
      osc.start(startTime)
      osc.stop(startTime + duration + 0.05)
    })

    filter.connect(masterGain)
    masterGain.connect(ctx.destination)
  }

  /**
   * Play a guitar chord as a natural downstroke strum
   */
  public playChordStrum(frequencies: number[], strumStepMs = 38): void {
    const valid = frequencies.filter((f) => Number.isFinite(f) && f > 0)
    const perNoteGain = Math.min(0.22, 0.72 / Math.max(1, valid.length))
    valid.forEach((freq, idx) => {
      this.playGuitarNote(freq, 1.8, (idx * strumStepMs) / 1000, perNoteGain)
    })
  }

  /**
   * Play a sequence of notes (for scales, intervals, and melodic examples)
   */
  public playSequence(frequencies: number[], stepMs = 280): void {
    frequencies.forEach((freq, idx) => {
      this.playGuitarNote(freq, 0.75, (idx * stepMs) / 1000, 0.22)
    })
  }

  /**
   * Crisp studio metronome click scheduled at an exact AudioContext timestamp
   */
  public playMetronomeClick(isAccent: boolean, scheduledTime?: number): void {
    const ctx = this.getContext()
    if (!ctx) return
    const time = scheduledTime ?? ctx.currentTime

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(isAccent ? 1320 : 880, time)
    osc.frequency.exponentialRampToValueAtTime(isAccent ? 660 : 440, time + 0.045)

    gain.gain.setValueAtTime(0.0001, time)
    gain.gain.linearRampToValueAtTime(isAccent ? 0.42 : 0.24, time + 0.003)
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.065)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(time)
    osc.stop(time + 0.07)
  }
}

export const audioEngine = new StudioAudioEngine()
