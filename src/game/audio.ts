/** Tiny synth. Resumed only inside a user gesture. */

export class Sfx {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private nextNote = 0;
  private step = 0;
  muted = false;
  musicOn = false;

  unlock() {
    try {
      if (!this.ctx) {
        const ctx = new AudioContext({ latencyHint: "interactive" });
        const master = ctx.createGain();
        const music = ctx.createGain();
        const sfx = ctx.createGain();
        master.gain.value = this.muted ? 0 : 1;
        music.gain.value = 0.045;
        sfx.gain.value = 0.22;
        music.connect(master);
        sfx.connect(master);
        master.connect(ctx.destination);
        this.ctx = ctx;
        this.master = master;
        this.musicBus = music;
        this.sfxBus = sfx;
        const len = Math.floor(ctx.sampleRate * 0.2);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        this.noise = buf;
      }
      if (this.ctx.state === "suspended") void this.ctx.resume();
    } catch {
      /* autoplay or missing API */
    }
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.ctx && this.master) {
      this.master.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, 0.02);
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === "suspended") void this.ctx.resume();
  }

  private tone(
    freq: number,
    dur: number,
    type: OscillatorType,
    gain: number,
    slide = 0,
  ) {
    if (!this.ctx || !this.sfxBus || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slide) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(48, freq + slide), t + dur);
    }
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp);
    amp.connect(this.sfxBus);
    osc.start(t);
    osc.stop(t + dur + 0.02);
    osc.onended = () => {
      osc.disconnect();
      amp.disconnect();
    };
  }

  private crunch(freq: number, dur: number, gain: number) {
    if (!this.ctx || !this.sfxBus || !this.noise || this.muted) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = freq;
    const amp = this.ctx.createGain();
    const t = this.ctx.currentTime;
    amp.gain.setValueAtTime(gain, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(amp);
    amp.connect(this.sfxBus);
    src.start(t);
    src.stop(t + dur);
    src.onended = () => {
      src.disconnect();
      filter.disconnect();
      amp.disconnect();
    };
  }

  shoot() {
    const wobble = 1 + (Math.random() - 0.5) * 0.12;
    this.tone(680 * wobble, 0.07, "triangle", 0.08, -380);
  }

  chip() {
    this.tone(420, 0.05, "square", 0.04, -180);
    this.crunch(1400, 0.06, 0.08);
  }

  smash() {
    this.tone(220, 0.09, "sawtooth", 0.05, -140);
    this.crunch(900, 0.12, 0.16);
  }

  hurt() {
    this.tone(160, 0.22, "sine", 0.12, -110);
    this.crunch(280, 0.18, 0.2);
  }

  soap() {
    this.tone(880, 0.1, "sine", 0.07);
    this.tone(1174, 0.12, "sine", 0.06);
    this.tone(1568, 0.16, "triangle", 0.05);
  }

  bunch() {
    this.tone(520, 0.08, "triangle", 0.07);
    this.tone(780, 0.12, "triangle", 0.06);
  }

  over() {
    this.tone(392, 0.16, "sine", 0.08);
    window.setTimeout(() => this.tone(330, 0.16, "sine", 0.08), 140);
    window.setTimeout(() => this.tone(262, 0.18, "sine", 0.08), 280);
    window.setTimeout(() => this.tone(196, 0.28, "triangle", 0.07), 420);
  }

  superBlast() {
    this.tone(523, 0.09, "square", 0.05);
    this.tone(784, 0.14, "triangle", 0.07);
    this.tone(1046, 0.2, "sine", 0.06);
  }

  pickup() {
    this.tone(660, 0.08, "sine", 0.06);
    this.tone(990, 0.12, "sine", 0.05);
  }

  win() {
    this.tone(523, 0.12, "triangle", 0.07);
    window.setTimeout(() => this.tone(659, 0.12, "triangle", 0.07), 120);
    window.setTimeout(() => this.tone(784, 0.14, "triangle", 0.07), 240);
    window.setTimeout(() => this.tone(1046, 0.24, "sine", 0.06), 380);
  }

  tickMusic(playing: boolean) {
    if (!playing) {
      this.nextNote = 0;
      return;
    }
    if (!this.ctx || !this.musicBus || this.muted) return;
    const now = this.ctx.currentTime;
    if (this.nextNote === 0 || this.nextNote < now - 0.5) this.nextNote = now + 0.05;
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 783.99, 659.25, 523.25];
    while (this.nextNote < now + 0.25) {
      const osc = this.ctx.createOscillator();
      const amp = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = scale[this.step % scale.length] / 2;
      const t = this.nextNote;
      amp.gain.setValueAtTime(0.0001, t);
      amp.gain.exponentialRampToValueAtTime(0.6, t + 0.02);
      amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      osc.connect(amp);
      amp.connect(this.musicBus);
      osc.start(t);
      osc.stop(t + 0.26);
      osc.onended = () => {
        osc.disconnect();
        amp.disconnect();
      };
      this.step++;
      this.nextNote += 0.3;
    }
  }
}
