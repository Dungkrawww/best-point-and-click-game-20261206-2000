// Soto Senja: The Last Bowl — audio.js
// One job: every sound the game makes, all of it WebAudio, no files.
// The context is created on the first real click, never in ?shot= mode,
// so a headless screenshot render stays silent and deterministic.
(function () {
  var S = window.Soto;
  var ctx = null;

  function ensureContext() {
    if (ctx) {
      // A context made before the first gesture starts suspended under
      // the autoplay policy; resume it so later sounds are heard.
      if (ctx.state === 'suspended') ctx.resume().catch(function () {});
      return ctx;
    }
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    } catch (e) {
      ctx = null;
    }
    return ctx;
  }

  function tone(freq, at, dur, vol, type) {
    if (S.muted) return;
    var c = ensureContext();
    if (!c) return;
    try {
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0, c.currentTime + at);
      g.gain.linearRampToValueAtTime(vol, c.currentTime + at + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + at + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(c.currentTime + at);
      o.stop(c.currentTime + at + dur + 0.05);
    } catch (e) { /* sound is decoration; the game plays without it */ }
  }

  // A short burst of filtered noise: the pot hissing, the lanterns sighing.
  function hiss(dur, vol) {
    if (S.muted) return;
    var c = ensureContext();
    if (!c) return;
    try {
      var len = Math.floor(c.sampleRate * dur);
      var buf = c.createBuffer(1, len, c.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var src = c.createBufferSource();
      src.buffer = buf;
      var f = c.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 5200;
      var g = c.createGain();
      g.gain.value = vol;
      src.connect(f);
      f.connect(g);
      g.connect(c.destination);
      src.start();
    } catch (e) { /* decoration only */ }
  }

  S.sfx = {
    click: function () { tone(660, 0, 0.07, 0.08, 'triangle'); },
    step: function () { tone(180, 0, 0.05, 0.05, 'sine'); },
    talk: function () { tone(520, 0, 0.09, 0.07, 'sine'); tone(780, 0.07, 0.09, 0.05, 'sine'); },
    success: function () {
      tone(523, 0, 0.16, 0.09, 'triangle');
      tone(659, 0.1, 0.16, 0.09, 'triangle');
      tone(784, 0.2, 0.28, 0.1, 'triangle');
    },
    wrong: function () { tone(220, 0, 0.18, 0.07, 'sawtooth'); },
    steam: function () { hiss(0.9, 0.12); },
    key: function () { tone(880, 0, 0.08, 0.08, 'square'); tone(1320, 0.09, 0.14, 0.06, 'square'); },
  };

  S.toggleMute = function () {
    S.muted = !S.muted;
    return S.muted;
  };
})();
