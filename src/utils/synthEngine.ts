import { TrackItem } from '../types';

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class RetroSynthEngine {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private step = 0;
  private playing = false;
  private volume = 0.35;
  private currentTrack: TrackItem | null = null;
  private listeners = new Set<(state: { playing: boolean; trackId: string | null }) => void>();

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.8;

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public subscribe(fn: (state: { playing: boolean; trackId: string | null }) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit() {
    const state = { playing: this.playing, trackId: this.currentTrack?.id ?? null };
    this.listeners.forEach((fn) => fn(state));
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public getCurrentTrack(): TrackItem | null {
    return this.currentTrack;
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public play(track: TrackItem) {
    this.stopTimer();
    const ctx = this.ensureContext();
    this.currentTrack = track;
    this.playing = true;
    this.step = 0;
    this.emit();

    if (!ctx || !this.masterGain) return;

    const beatMs = (60 / track.bpm) * 500; // eighth-note feel

    const playStep = () => {
      if (!this.playing || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const note = track.notes[this.step % track.notes.length];
      const freq = midiToFreq(note);

      // Soft warm lead (triangle through low-pass)
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + beatMs / 1000 * 1.4);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + beatMs / 1000 * 1.5);

      // Warm bass every 4 steps
      if (this.step % 4 === 0) {
        const bass = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        bass.type = 'sine';
        bass.frequency.setValueAtTime(midiToFreq(note - 24), now);
        bGain.gain.setValueAtTime(0.001, now);
        bGain.gain.linearRampToValueAtTime(0.22, now + 0.04);
        bGain.gain.exponentialRampToValueAtTime(0.001, now + (beatMs / 1000) * 3.6);
        bass.connect(bGain);
        bGain.connect(this.masterGain);
        bass.start(now);
        bass.stop(now + (beatMs / 1000) * 3.8);
      }

      // Soft hi-hat tick every 2 steps
      if (this.step % 2 === 1) {
        const bufferSize = this.ctx.sampleRate * 0.04;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        const hp = this.ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 5000;
        const nGain = this.ctx.createGain();
        nGain.gain.value = 0.04;
        noise.connect(hp);
        hp.connect(nGain);
        nGain.connect(this.masterGain);
        noise.start(now);
      }

      this.step += 1;
    };

    playStep();
    this.timer = window.setInterval(playStep, beatMs);
  }

  public pause() {
    this.playing = false;
    this.stopTimer();
    this.emit();
  }

  public toggle(track: TrackItem) {
    if (this.playing && this.currentTrack?.id === track.id) {
      this.pause();
    } else {
      this.play(track);
    }
  }

  private stopTimer() {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  /** Play a subtle retro click / boot chime */
  public playChime(kind: 'boot' | 'secret' | 'click') {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    if (kind === 'click') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.04);
      g.gain.setValueAtTime(0.05, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.05);
      return;
    }

    const notes = kind === 'boot' ? [523.25, 659.25, 783.99, 1046.5] : [659.25, 880, 1174.66];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const t = now + idx * 0.09;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.14, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  }
}

export const synthEngine = new RetroSynthEngine();
