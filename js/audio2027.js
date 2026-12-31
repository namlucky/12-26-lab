/* =========================================================
   12/26 LAB — Web Audio 2027 Festival Synthesizer (100% Offline)
   Fireworks boom, Dragon Fire roar, Countdown beeps, New Year Fanfare
   ========================================================= */

window.AUDIO_2027 = (function () {
  let ctx = null;
  let enabled = false;

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function setEnabled(on) {
    enabled = !!on;
    if (enabled) ensureCtx();
  }

  function isEnabled() { return enabled; }

  // Noise buffer helper for fireworks & dragon fire
  let noiseBuf = null;
  function getNoiseBuffer(ac) {
    if (noiseBuf) return noiseBuf;
    const len = ac.sampleRate * 1.2;
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    noiseBuf = buf;
    return buf;
  }

  function playFireworkBoom(intensity = 1) {
    if (!enabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;

    // Deep punchy burst
    const src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);
    const filter = ac.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(520 * intensity, now);
    filter.frequency.exponentialRampToValueAtTime(80, now + 0.55);

    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.24 * intensity, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start(now);
    src.stop(now + 0.65);

    // Subtle high crackle sparkles
    const sp = ac.createBufferSource();
    sp.buffer = getNoiseBuffer(ac);
    const hp = ac.createBiquadFilter();
    hp.type = "bandpass";
    hp.frequency.setValueAtTime(2800, now + 0.08);
    const sg = ac.createGain();
    sg.gain.setValueAtTime(0.001, now);
    sg.gain.linearRampToValueAtTime(0.07 * intensity, now + 0.12);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    sp.connect(hp);
    hp.connect(sg);
    sg.connect(ac.destination);
    sp.start(now + 0.06);
    sp.stop(now + 0.6);
  }

  function playDragonRoar() {
    if (!enabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;

    const src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(360, now);
    bp.frequency.linearRampToValueAtTime(780, now + 0.4);
    bp.frequency.exponentialRampToValueAtTime(190, now + 1.15);

    const g = ac.createGain();
    g.gain.setValueAtTime(0.01, now);
    g.gain.linearRampToValueAtTime(0.25, now + 0.25);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

    src.connect(bp);
    bp.connect(g);
    g.connect(ac.destination);
    src.start(now);
    src.stop(now + 1.22);
  }

  function playCountdownTick(num) {
    if (!enabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = num <= 3 ? "triangle" : "sine";
    osc.frequency.setValueAtTime(num <= 3 ? 880 : 587.33, now);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    osc.connect(g);
    g.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  function playChime() {
    if (!enabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      const now = ac.currentTime + i * 0.08;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    });
  }

  function playNewYearFanfare() {
    if (!enabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    // Festive celebratory progression (C5 - E5 - G5 - C6 - G5 - A5 - B5 - C6!)
    const melody = [
      [523.25, 0.00, 0.22],
      [659.25, 0.22, 0.22],
      [783.99, 0.44, 0.22],
      [1046.5, 0.68, 0.45],
      [783.99, 1.18, 0.20],
      [880.00, 1.40, 0.20],
      [987.77, 1.62, 0.22],
      [1046.5, 1.88, 0.80]
    ];
    melody.forEach(([freq, delay, dur]) => {
      const t = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t);
      osc.stop(t + dur + 0.04);
    });
  }

  function playEnvelopeOpen() {
    if (!enabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;

    // Crisp paper pop / tear rustle
    const src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1600, now);
    bp.frequency.exponentialRampToValueAtTime(3200, now + 0.14);
    const ng = ac.createGain();
    ng.gain.setValueAtTime(0.14, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(ac.destination);
    src.start(now);
    src.stop(now + 0.2);

    // Sparkling festive arpeggio
    const notes = [587.33, 739.99, 880, 1174.66, 1479.98];
    notes.forEach((f, i) => {
      const t = now + 0.08 + i * 0.065;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.13, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  }

  return {
    setEnabled,
    isEnabled,
    playFireworkBoom,
    playDragonRoar,
    playCountdownTick,
    playChime,
    playEnvelopeOpen,
    playNewYearFanfare
  };
})();
