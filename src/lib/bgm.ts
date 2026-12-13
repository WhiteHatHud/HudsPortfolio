import { assetUrl } from "./pokeapi";

type Listener = (playing: boolean) => void;

// Cozy GBA-inspired peaceful town melody (frequencies in Hz, 0 = rest)
const MELODY_NOTES: Array<[number, number]> = [
  // Bar 1 (C major)
  [523.25, 2], // C5
  [659.25, 2], // E5
  [783.99, 2], // G5
  [659.25, 2], // E5
  // Bar 2 (A minor)
  [880.0, 3], // A5
  [783.99, 1], // G5
  [659.25, 2], // E5
  [523.25, 2], // C5
  // Bar 3 (F major)
  [587.33, 2], // D5
  [698.46, 2], // F5
  [880.0, 2], // A5
  [698.46, 2], // F5
  // Bar 4 (G major)
  [783.99, 3], // G5
  [659.25, 1], // E5
  [587.33, 4], // D5
  // Bar 5 (C major variation)
  [523.25, 2], // C5
  [659.25, 2], // E5
  [783.99, 2], // G5
  [1046.5, 2], // C6
  // Bar 6 (F major -> G major)
  [880.0, 2], // A5
  [783.99, 2], // G5
  [659.25, 2], // E5
  [587.33, 2], // D5
  // Bar 7-8 (Resolution)
  [523.25, 4], // C5
  [0, 4], // rest
];

const BASS_NOTES: number[] = [
  130.81, // C3
  130.81,
  110.0, // A2
  110.0,
  174.61, // F3
  174.61,
  196.0, // G3
  196.0,
  130.81, // C3
  130.81,
  174.61, // F3
  196.0, // G3
  130.81, // C3
  130.81,
];

class TownBgmPlayer {
  private playing = false;
  private listeners = new Set<Listener>();
  private htmlAudio: HTMLAudioElement | null = null;
  private customAudioAvailable: boolean | null = null;

  // Web Audio chiptune fallback state
  private audioCtx: AudioContext | null = null;
  private synthTimer: number | null = null;
  private noteIndex = 0;
  private bassIndex = 0;

  subscribe(listener: Listener) {
    this.listeners.add(listener);
    listener(this.playing);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    for (const fn of this.listeners) fn(this.playing);
  }

  isPlaying() {
    return this.playing;
  }

  private async tryCustomAudio(): Promise<boolean> {
    if (this.customAudioAvailable === false) return false;
    const src = assetUrl("/audio/bgm.mp3");

    if (!this.htmlAudio) {
      this.htmlAudio = new Audio(src);
      this.htmlAudio.loop = true;
      this.htmlAudio.volume = 0.35;
    }

    try {
      await this.htmlAudio.play();
      this.customAudioAvailable = true;
      return true;
    } catch {
      this.customAudioAvailable = false;
      this.htmlAudio = null;
      return false;
    }
  }

  private startChiptune() {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.audioCtx) {
      this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }

    const stepMs = 190;
    let ticksRemaining = 0;
    let totalTicks = 0;

    const tick = () => {
      if (!this.playing || !this.audioCtx) return;
      const now = this.audioCtx.currentTime;

      if (ticksRemaining <= 0) {
        const [freq, durTicks] = MELODY_NOTES[this.noteIndex % MELODY_NOTES.length];
        this.noteIndex = (this.noteIndex + 1) % MELODY_NOTES.length;
        ticksRemaining = durTicks;

        if (freq > 0) {
          const osc = this.audioCtx.createOscillator();
          const gain = this.audioCtx.createGain();
          osc.type = "square";
          osc.frequency.setValueAtTime(freq, now);

          const durationSec = (durTicks * stepMs) / 1000;
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.045, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec * 0.92);

          osc.connect(gain);
          gain.connect(this.audioCtx.destination);
          osc.start(now);
          osc.stop(now + durationSec);
        }
      }

      if (totalTicks % 4 === 0) {
        const bassFreq = BASS_NOTES[this.bassIndex % BASS_NOTES.length];
        this.bassIndex = (this.bassIndex + 1) % BASS_NOTES.length;

        const bassOsc = this.audioCtx.createOscillator();
        const bassGain = this.audioCtx.createGain();
        bassOsc.type = "triangle";
        bassOsc.frequency.setValueAtTime(bassFreq, now);

        const bassDur = (4 * stepMs) / 1000;
        bassGain.gain.setValueAtTime(0.001, now);
        bassGain.gain.exponentialRampToValueAtTime(0.08, now + 0.03);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + bassDur * 0.95);

        bassOsc.connect(bassGain);
        bassGain.connect(this.audioCtx.destination);
        bassOsc.start(now);
        bassOsc.stop(now + bassDur);
      }

      ticksRemaining -= 1;
      totalTicks += 1;
      this.synthTimer = window.setTimeout(tick, stepMs);
    };

    tick();
  }

  async play() {
    if (this.playing) return;
    this.playing = true;
    this.notify();

    const usedCustom = await this.tryCustomAudio();
    if (!usedCustom && this.playing) {
      this.startChiptune();
    }
  }

  stop() {
    this.playing = false;
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
    if (this.synthTimer !== null) {
      window.clearTimeout(this.synthTimer);
      this.synthTimer = null;
    }
    this.notify();
  }

  async toggle() {
    if (this.playing) {
      this.stop();
    } else {
      await this.play();
    }
  }
}

export const townBgm = new TownBgmPlayer();
