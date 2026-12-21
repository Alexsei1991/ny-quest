(function () {
  let audioCtx = null;
  let isPlaying = false;
  let timer = null;
  let noteIdx = 0;
  let currentTrack = 'jingle';

  // Частоты нот
  const N = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99,
    G4: 392.00, Gs4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
    C5: 523.25, Cs5: 554.37, D5: 587.33, Ds5: 622.25, E5: 659.25,
    F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.00
  };

  const TRACKS = {
    jingle: {
      label: '🔔 Jingle Bells',
      notes: [
        [N.E5, 0.22], [N.E5, 0.22], [N.E5, 0.44],
        [N.E5, 0.22], [N.E5, 0.22], [N.E5, 0.44],
        [N.E5, 0.22], [N.G5, 0.22], [N.C5, 0.32], [N.D5, 0.14], [N.E5, 0.75],
        [N.F5, 0.22], [N.F5, 0.22], [N.F5, 0.32], [N.F5, 0.14],
        [N.F5, 0.22], [N.E5, 0.22], [N.E5, 0.22], [N.E5, 0.12], [N.E5, 0.12],
        [N.E5, 0.22], [N.D5, 0.22], [N.D5, 0.22], [N.E5, 0.22], [N.D5, 0.42], [N.G5, 0.45]
      ]
    },
    yolochka: {
      label: '🎄 Ёлочка',
      notes: [
        [N.C4, 0.32], [N.A4, 0.32], [N.A4, 0.32], [N.G4, 0.32], [N.A4, 0.32], [N.F4, 0.32], [N.C4, 0.32], [N.C4, 0.35],
        [N.C4, 0.32], [N.A4, 0.32], [N.A4, 0.32], [N.Bb4, 0.32], [N.G4, 0.32], [N.C5, 0.65],
        [N.C5, 0.32], [N.D4, 0.32], [N.D4, 0.32], [N.Bb4, 0.32], [N.Bb4, 0.32], [N.A4, 0.32], [N.G4, 0.32], [N.F4, 0.35],
        [N.C4, 0.32], [N.A4, 0.32], [N.A4, 0.32], [N.G4, 0.32], [N.A4, 0.32], [N.F4, 0.65]
      ]
    },
    sugarplum: {
      label: '✨ Фея Драже',
      notes: [
        [N.G5, 0.22], [N.E5, 0.22], [N.G5, 0.42], [N.Fs5, 0.42],
        [N.Ds5, 0.42], [N.E5, 0.42], [N.D5, 0.22], [N.D5, 0.22], [N.D5, 0.42],
        [N.Cs5, 0.22], [N.Cs5, 0.22], [N.Cs5, 0.42], [N.C5, 0.22], [N.C5, 0.22], [N.C5, 0.42],
        [N.B4, 0.22], [N.E5, 0.22], [N.C5, 0.22], [N.E5, 0.22], [N.B4, 0.65]
      ]
    },
    silent: {
      label: '❄️ Тихая ночь',
      notes: [
        [N.G4, 0.48], [N.A4, 0.18], [N.G4, 0.32], [N.E4, 0.78],
        [N.G4, 0.48], [N.A4, 0.18], [N.G4, 0.32], [N.E4, 0.78],
        [N.D5, 0.55], [N.D5, 0.28], [N.B4, 0.78],
        [N.C5, 0.55], [N.C5, 0.28], [N.G4, 0.78]
      ]
    }
  };

  function playNote(freq, dur) {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = currentTrack === 'sugarplum' ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.35);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + dur + 0.38);
  }

  function stepNote() {
    if (!isPlaying) return;
    const track = TRACKS[currentTrack] || TRACKS.jingle;
    const [freq, dur] = track.notes[noteIdx % track.notes.length];
    playNote(freq, dur);
    noteIdx++;
    timer = setTimeout(stepNote, dur * 1000 + 45);
  }

  function updateUI() {
    const disc = document.getElementById('vinylDisc');
    const lbl = document.getElementById('vinylText');
    if (disc) disc.classList.toggle('spinning', isPlaying);
    if (lbl) lbl.textContent = isPlaying ? 'Пауза' : 'Музыка';
  }

  window.MusicBox = {
    tracks: TRACKS,
    setTrack: function (trackId, autoPlay) {
      if (!TRACKS[trackId]) return;
      currentTrack = trackId;
      noteIdx = 0;
      if (autoPlay) {
        this.stop();
        this.start();
      }
    },
    getTrack: function () {
      return currentTrack;
    },
    start: function () {
      if (isPlaying) return;
      isPlaying = true;
      updateUI();
      stepNote();
    },
    stop: function () {
      isPlaying = false;
      clearTimeout(timer);
      updateUI();
    },
    toggle: function () {
      if (isPlaying) this.stop();
      else this.start();
    },
    renderWidget: function () {
      return `
        <button type="button" class="vinyl-widget" onclick="MusicBox.toggle()" title="Включить или выключить мелодию">
          <div id="vinylDisc" class="vinyl-disc ${isPlaying ? 'spinning' : ''}"></div>
          <span id="vinylText" class="vinyl-label">${isPlaying ? 'Пауза' : 'Музыка'}</span>
        </button>
      `;
    }
  };
})();
