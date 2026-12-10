// Zero-dependency Web Audio synthesizer for:
// - Opening lily bloom chime & music-box fallback
// - Balloon pops, camera shutter, scooter honk, ice cream scoop
// - Acoustic guitar strings & chords
// - Cat happy meow, purr, and playful annoyed hiss/grump
// - Cozy rain ambience

class SoundEngine {
  private ctx: AudioContext | null = null;
  private rainNode: AudioNode | null = null;
  private rainGain: GainNode | null = null;
  private isRainPlaying = false;
  private musicLoopTimer: number | null = null;
  private isFallbackMusicPlaying = false;

  private getContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  /** Lush ascending chime when clicking the opening Lily */
  playBloomChime() {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;
      const notes = [392.0, 493.88, 587.33, 739.99, 783.99, 987.77, 1174.66];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const t = now + i * 0.09;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.11, t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + 1.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 1.2);
      });
    } catch {
      // Ignore
    }
  }

  /** Crisp balloon pop + cheerful sparkle chime */
  playBalloonPop(pitchOffset = 0) {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340 + pitchOffset * 20, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.085);

      gain.gain.setValueAtTime(0.38, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);

      const sparkleNotes = [523.25, 659.25, 783.99, 1046.5];
      sparkleNotes.forEach((freq, i) => {
        const chime = ctx.createOscillator();
        const cGain = ctx.createGain();
        chime.type = 'triangle';
        const t = now + 0.04 + i * 0.045;
        chime.frequency.setValueAtTime(freq * (1 + pitchOffset * 0.02), t);
        cGain.gain.setValueAtTime(0.001, t);
        cGain.gain.linearRampToValueAtTime(0.09, t + 0.015);
        cGain.gain.exponentialRampToValueAtTime(0.0008, t + 0.35);
        chime.connect(cGain);
        cGain.connect(ctx.destination);
        chime.start(t);
        chime.stop(t + 0.38);
      });
    } catch {
      // Ignore
    }
  }

  /** Warm acoustic guitar pluck synthesis */
  playGuitarNote(freq: number, duration = 1.6, volume = 0.22) {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);

      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(freq * 2, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, now);
      filter.frequency.exponentialRampToValueAtTime(380, now + duration * 0.85);
      filter.Q.value = 1.8;

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      const osc2Gain = ctx.createGain();
      osc2Gain.gain.value = 0.18;

      osc1.connect(filter);
      osc2.connect(osc2Gain);
      osc2Gain.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);
    } catch {
      // Ignore
    }
  }

  strumGuitarChord(freqs: number[]) {
    freqs.forEach((f, idx) => {
      window.setTimeout(() => {
        this.playGuitarNote(f, 1.8, 0.16);
      }, idx * 45);
    });
  }

  /** Cute happy cat meow */
  playCatMeow() {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.linearRampToValueAtTime(810, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(450, now + 0.4);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1150, now);
      filter.Q.value = 2.1;

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.44);
    } catch {
      // Ignore
    }
  }

  /** Cozy cat purr rumble */
  playCatPurr() {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(52, now);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(220, now);

      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(24, now);
      lfoGain.gain.setValueAtTime(0.06, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);

      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      lfo.start(now);
      osc.stop(now + 1.1);
      lfo.stop(now + 1.1);
    } catch {
      // Ignore
    }
  }

  /** Playful annoyed cat grumpy hiss/mrrrow */
  playCatAnnoyed() {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      // Grumpy low-to-sharp mrrrow
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(310, now);
      osc.frequency.linearRampToValueAtTime(490, now + 0.08);
      osc.frequency.linearRampToValueAtTime(240, now + 0.32);

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(900, now);
      filter.Q.value = 3.0;

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.17, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.37);

      // Soft playful hiss puff
      const bufLen = Math.floor(ctx.sampleRate * 0.22);
      const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufLen) * 0.16;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 2600;
      noise.connect(hp);
      hp.connect(ctx.destination);
      noise.start(now + 0.1);
    } catch {
      // Ignore
    }
  }

  /** Crisp camera shutter click + sparkle chime */
  playCameraShutter() {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      const bufLen = Math.floor(ctx.sampleRate * 0.06);
      const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.25)) * 0.4;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(now);

      window.setTimeout(() => this.playMagicChime(784), 80);
    } catch {
      // Ignore
    }
  }

  /** Cute cartoon scooter double beep-beep */
  playScooterHonk() {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;
      [0, 0.15].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now + offset);
        osc.frequency.setValueAtTime(640, now + offset + 0.03);
        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.linearRampToValueAtTime(0.16, now + offset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.11);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.12);
      });
    } catch {
      // Ignore
    }
  }

  /** Bubbly ice cream scoop pop */
  playIceCreamPop(pitch = 0) {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(380 + pitch * 45, now);
      osc.frequency.exponentialRampToValueAtTime(720 + pitch * 55, now + 0.1);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    } catch {
      // Ignore
    }
  }

  playMagicChime(baseFreq = 587.33) {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;
      const ratios = [1, 1.25, 1.5, 2];
      ratios.forEach((r, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const t = now + i * 0.06;
        osc.frequency.setValueAtTime(baseFreq * r, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.09, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.75);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.8);
      });
    } catch {
      // Ignore
    }
  }

  toggleRain(forceState?: boolean): boolean {
    const next = forceState !== undefined ? forceState : !this.isRainPlaying;
    if (next === this.isRainPlaying) return this.isRainPlaying;

    if (next) {
      try {
        const ctx = this.getContext();
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = buffer.getChannelData(0);

        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99765 * b0 + white * 0.099046;
          b1 = 0.96300 * b1 + white * 0.2965164;
          b2 = 0.57000 * b2 + white * 1.0526913;
          output[i] = (b0 + b1 + b2 + white * 0.1848) * 0.06;
        }

        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1100;
        filter.Q.value = 0.55;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + 0.8);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        source.start();

        this.rainNode = source;
        this.rainGain = gain;
        this.isRainPlaying = true;
      } catch {
        this.isRainPlaying = false;
      }
    } else {
      try {
        if (this.rainGain && this.ctx) {
          this.rainGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.3);
        }
        const node = this.rainNode as AudioBufferSourceNode | null;
        window.setTimeout(() => {
          try {
            node?.stop();
            node?.disconnect();
          } catch {
            // Ignore
          }
        }, 320);
      } catch {
        // Ignore
      }
      this.rainNode = null;
      this.rainGain = null;
      this.isRainPlaying = false;
    }

    return this.isRainPlaying;
  }

  startFallbackMusicBox() {
    if (this.isFallbackMusicPlaying) return;
    this.isFallbackMusicPlaying = true;

    const melody: Array<[number, number]> = [
      [392.0, 320], [392.0, 220], [440.0, 480], [392.0, 480], [523.25, 480], [493.88, 900],
      [392.0, 320], [392.0, 220], [440.0, 480], [392.0, 480], [587.33, 480], [523.25, 900],
      [392.0, 320], [392.0, 220], [783.99, 480], [659.25, 480], [523.25, 480], [493.88, 480], [440.0, 850],
      [698.46, 320], [698.46, 220], [659.25, 480], [523.25, 480], [587.33, 480], [523.25, 1100],
    ];

    let step = 0;
    const playNext = () => {
      if (!this.isFallbackMusicPlaying) return;
      const [freq, wait] = melody[step % melody.length];
      this.playMusicBoxNote(freq);
      step++;
      this.musicLoopTimer = window.setTimeout(playNext, wait);
    };
    playNext();
  }

  stopFallbackMusicBox() {
    this.isFallbackMusicPlaying = false;
    if (this.musicLoopTimer !== null) {
      window.clearTimeout(this.musicLoopTimer);
      this.musicLoopTimer = null;
    }
  }

  private playMusicBoxNote(freq: number) {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.085, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.95);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.0);
    } catch {
      // Ignore
    }
  }
}

export const soundEngine = new SoundEngine();
