/**
 * ============================================================================
 * MESIN AUDIO & MUSIK LATAR
 * Mendukung file MP3/OGG pribadi DAN otomatis menggunakan melodi kotak musik
 * lembut bawaan (Web Audio API) apabila belum ada file audio yang dimasukkan.
 * ============================================================================
 */

window.BirthdayAudio = (function () {
  const cfg = (window.BIRTHDAY_CONFIG && window.BIRTHDAY_CONFIG.audio) || {};
  let audioEl = null;
  let audioCtx = null;
  let synthTimer = null;
  let isPlaying = false;
  let isMuted = false;
  let usingSynth = false;
  let volume = typeof cfg.defaultVolume === "number" ? cfg.defaultVolume : 0.45;

  const MELODY_NOTES = [
    523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 587.33,
    659.25, 783.99, 880.0, 783.99, 659.25, 523.25, 587.33, 493.88
  ];
  let noteStep = 0;

  function ensureAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  function playSynthNote(freq) {
    if (!audioCtx || isMuted || volume <= 0) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    const peakGain = Math.min(0.14, volume * 0.22);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 1.4);
  }

  function startSynthLoop() {
    usingSynth = true;
    ensureAudioContext();
    stopSynthLoop();
    playSynthNote(MELODY_NOTES[noteStep % MELODY_NOTES.length]);
    noteStep++;
    synthTimer = setInterval(() => {
      if (!isPlaying) return;
      playSynthNote(MELODY_NOTES[noteStep % MELODY_NOTES.length]);
      noteStep++;
    }, 680);
  }

  function stopSynthLoop() {
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
  }

  function updateUI() {
    const playIcon = document.getElementById("icon-play");
    const pauseIcon = document.getElementById("icon-pause");
    const visualizer = document.getElementById("player-visualizer");
    const headerEq = document.getElementById("header-eq-bars");
    const headerLabel = document.getElementById("header-music-label");
    const volOn = document.getElementById("icon-vol-on");
    const volOff = document.getElementById("icon-vol-off");

    if (playIcon && pauseIcon) {
      playIcon.hidden = isPlaying;
      pauseIcon.hidden = !isPlaying;
    }
    if (visualizer) {
      visualizer.classList.toggle("playing", isPlaying && !isMuted);
    }
    if (headerEq) {
      headerEq.classList.toggle("playing", isPlaying && !isMuted);
    }
    if (headerLabel) {
      headerLabel.textContent = isPlaying ? (isMuted ? "Dibisukan" : "Diputar") : "Musik Mati";
    }
    if (volOn && volOff) {
      volOn.hidden = isMuted || volume === 0;
      volOff.hidden = !isMuted && volume > 0;
    }
  }

  function init() {
    const titleEl = document.getElementById("player-track-title");
    const artistEl = document.getElementById("player-track-artist");
    const sliderEl = document.getElementById("player-volume-slider");

    if (titleEl && cfg.trackTitle) titleEl.textContent = cfg.trackTitle;
    if (artistEl && cfg.trackArtist) artistEl.textContent = cfg.trackArtist;
    if (sliderEl) sliderEl.value = volume;

    if (cfg.trackSrc) {
      audioEl = new Audio();
      audioEl.src = cfg.trackSrc;
      audioEl.loop = true;
      audioEl.preload = "none";
      audioEl.volume = volume;

      audioEl.addEventListener("error", () => {
        usingSynth = true;
        if (isPlaying) startSynthLoop();
      });
    } else {
      usingSynth = true;
    }

    document.getElementById("player-play-btn")?.addEventListener("click", toggle);
    document.getElementById("header-music-btn")?.addEventListener("click", toggle);
    document.getElementById("player-mute-btn")?.addEventListener("click", toggleMute);
    sliderEl?.addEventListener("input", (e) => {
      setVolume(parseFloat(e.target.value));
    });

    updateUI();
  }

  async function play() {
    if (cfg.enabled === false) return;
    isPlaying = true;
    updateUI();

    if (!usingSynth && audioEl) {
      try {
        audioEl.volume = isMuted ? 0 : volume;
        await audioEl.play();
      } catch (err) {
        usingSynth = true;
        startSynthLoop();
      }
    } else {
      startSynthLoop();
    }
  }

  function pause() {
    isPlaying = false;
    if (audioEl && !usingSynth) {
      audioEl.pause();
    }
    stopSynthLoop();
    updateUI();
  }

  function toggle() {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (audioEl && !usingSynth) {
      audioEl.volume = isMuted ? 0 : volume;
    }
    updateUI();
  }

  function setVolume(val) {
    volume = Math.max(0, Math.min(1, val));
    if (volume > 0 && isMuted) isMuted = false;
    if (audioEl && !usingSynth) {
      audioEl.volume = isMuted ? 0 : volume;
    }
    updateUI();
  }

  function playUiChime(freq = 784) {
    if (!cfg.enableUiSoundEffects || isMuted) return;
    try {
      ensureAudioContext();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.05, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
    } catch (_) {}
  }

  return { init, play, pause, toggle, toggleMute, setVolume, playUiChime };
})();
