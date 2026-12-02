/**
 * ============================================================================
 * KADO ULANG TAHUN SPESIAL — KONTROLER UTAMA APLIKASI
 * ============================================================================
 */

(function () {
  const cfg = window.BIRTHDAY_CONFIG || {};
  let letterParagraphIndex = 0;
  let typingTimer = null;

  // Notifikasi Toast Global
  window.showToast = function (message) {
    const host = document.getElementById("toast-container");
    if (!host) return;
    const toast = document.createElement("div");
    toast.className = "toast-item";
    toast.textContent = message;
    host.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.3s ease";
      setTimeout(() => toast.remove(), 320);
    }, 3200);
  };

  // Terapkan Warna Tema & Tipografi dari config.js
  function applyThemeAndTypography() {
    const t = cfg.theme || {};
    const root = document.documentElement;
    if (t.bgPrimary) root.style.setProperty("--bg-primary", t.bgPrimary);
    if (t.bgSecondary) root.style.setProperty("--bg-secondary", t.bgSecondary);
    if (t.bgDark) root.style.setProperty("--bg-dark", t.bgDark);
    if (t.textPrimary) root.style.setProperty("--text-primary", t.textPrimary);
    if (t.textMuted) root.style.setProperty("--text-muted", t.textMuted);
    if (t.accentPrimary) root.style.setProperty("--accent-primary", t.accentPrimary);
    if (t.accentSecondary) root.style.setProperty("--accent-secondary", t.accentSecondary);
    if (t.accentSoft) root.style.setProperty("--accent-soft", t.accentSoft);
    if (t.cardSurface) root.style.setProperty("--card-surface", t.cardSurface);

    const preset = cfg.typography && cfg.typography.preset;
    if (preset === "modern-chic") document.body.classList.add("font-modern-chic");
    if (preset === "romantic-classic") document.body.classList.add("font-romantic-classic");
  }

  // Isi Teks ke Seluruh Bagian dari config.js
  function hydrateContent() {
    const name = cfg.recipientName || "Laila";
    const sender = cfg.senderName || "Bill";
    const dateStr = cfg.birthdayDate || "";

    document.title = `Selamat Ulang Tahun, ${name} — Kado Spesial Untukmu`;

    // Navigasi & Pembukaan
    document.getElementById("nav-recipient-label").textContent = `Untuk ${name}`;
    document.getElementById("opening-eyebrow").textContent = cfg.opening?.eyebrow || "SEBUAH KENANGAN KECIL UNTUKMU";
    document.getElementById("opening-recipient-name").textContent = name;
    document.getElementById("gift-tag-name").textContent = name.toUpperCase();
    document.getElementById("opening-headline").textContent = cfg.opening?.headline || "Ada Sesuatu yang Spesial Menunggumu";
    document.getElementById("opening-subtext").textContent = cfg.opening?.subtext || "";
    document.getElementById("open-gift-btn-text").textContent = cfg.opening?.buttonLabel || "BUKA KADOMU";
    document.getElementById("opening-sound-prompt").textContent = cfg.opening?.soundPrompt || "Putar alunan musik lembut";

    // Hero Perayaan
    document.getElementById("hero-edition-tag").textContent = cfg.hero?.editionTag || "EDISI SPESIAL";
    document.getElementById("hero-birthday-date").textContent = dateStr;
    document.getElementById("hero-greeting-prefix").textContent = cfg.hero?.greetingPrefix || "Selamat Ulang Tahun,";
    document.getElementById("hero-recipient-name").textContent = name;
    document.getElementById("hero-subtitle").textContent = cfg.hero?.subtitle || "";
    document.getElementById("cake-instruction").textContent = cfg.hero?.cakeInstruction || "";
    document.getElementById("blow-candles-label").textContent = cfg.hero?.blowButtonLabel || "Tiup Lilinnya";

    const ageBadge = document.getElementById("hero-age-badge");
    if (cfg.turningAge) {
      document.getElementById("hero-age-number").textContent = cfg.turningAge;
    } else if (ageBadge) {
      ageBadge.hidden = true;
    }

    const wishesHost = document.getElementById("hero-wishes-list");
    if (wishesHost && Array.isArray(cfg.hero?.floatingWishes)) {
      wishesHost.innerHTML = cfg.hero.floatingWishes
        .map((w) => `<span class="wish-chip">✦ ${w}</span>`)
        .join("");
    }

    // Surat Pribadi
    document.getElementById("letter-env-tag").textContent = cfg.letter?.envelopeTag || "KHUSUS UNTUK DIBACA HATIMU";
    document.getElementById("letter-env-title").textContent = cfg.letter?.envelopeTitle || "Sepucuk Surat Kecil Untukmu";
    document.getElementById("letter-date-display").textContent = dateStr;
    document.getElementById("letter-salutation").textContent = cfg.letter?.salutation || `Untuk ${name},`;
    document.getElementById("letter-signoff").textContent = cfg.letter?.signOff || "Dengan penuh rasa sayang,";
    document.getElementById("letter-signature").textContent = cfg.letter?.signature || sender;

    // Penutup
    document.getElementById("finale-eyebrow").textContent = cfg.finale?.eyebrow || "PENUTUP YANG HANGAT";
    document.getElementById("finale-headline").textContent = cfg.finale?.headline || "Untuk Tahun Terbaikmu yang Baru Dimulai";
    document.getElementById("finale-message").textContent = cfg.finale?.message || "";
    document.getElementById("finale-stamp").textContent = cfg.finale?.keepsakeStamp || "EDISI KENANGAN ULANG TAHUN";
    document.getElementById("finale-recipient-display").textContent = name;
    document.getElementById("finale-date-display").textContent = dateStr;
    document.getElementById("finale-sender-display").textContent = sender;
  }

  // Tahap 01 — Alur Membuka Kotak Kado
  function initOpeningStage() {
    const overlay = document.getElementById("stage-opening");
    const box3d = document.getElementById("gift-box-3d");
    const mainEl = document.getElementById("main-experience");
    const headerEl = document.getElementById("main-header");
    const dockEl = document.getElementById("music-player-dock");
    const soundCheckbox = document.getElementById("opening-sound-checkbox");

    function unwrapGift(withAudio) {
      box3d?.classList.add("unwrapping");
      window.BirthdayEffects?.launchConfetti(110);

      if (withAudio) {
        window.BirthdayAudio?.play();
      }

      setTimeout(() => {
        overlay.classList.add("opened");
        document.body.classList.remove("experience-locked");
        mainEl.hidden = false;
        headerEl.classList.add("visible");
        dockEl.hidden = false;
        window.scrollTo({ top: 0, behavior: "instant" });
      }, 650);
    }

    document.getElementById("open-gift-btn")?.addEventListener("click", () => {
      unwrapGift(Boolean(soundCheckbox?.checked));
    });

    document.getElementById("gift-box-trigger")?.addEventListener("click", () => {
      unwrapGift(Boolean(soundCheckbox?.checked));
    });

    document.getElementById("continue-silent-btn")?.addEventListener("click", () => {
      if (soundCheckbox) soundCheckbox.checked = false;
      unwrapGift(false);
    });
  }

  // Tahap 02 — Interaksi Lilin Ulang Tahun
  function initCandles() {
    const candles = document.querySelectorAll(".candle-unit");
    const blowBtn = document.getElementById("blow-candles-btn");
    const blowLabel = document.getElementById("blow-candles-label");
    const statusNote = document.getElementById("wish-status-note");
    let allOut = false;

    function checkAllOut() {
      const remaining = document.querySelectorAll(".candle-unit.lit").length;
      if (remaining === 0 && !allOut) {
        allOut = true;
        blowLabel.textContent = cfg.hero?.relightButtonLabel || "Nyalakan Lilin Lagi";
        statusNote.textContent =
          cfg.hero?.wishUnlockedMessage || "Harapanmu sudah terkirim ke langit. Semoga terwujud ya!";
        window.BirthdayEffects?.launchConfetti(90);
        window.BirthdayAudio?.playUiChime(987);
        window.showToast("Harapan ulang tahunmu sudah terkirim ✨");
      } else if (remaining > 0) {
        allOut = false;
        blowLabel.textContent = cfg.hero?.blowButtonLabel || "Tiup Lilinnya";
      }
    }

    candles.forEach((c) => {
      c.addEventListener("click", () => {
        if (c.classList.contains("lit")) {
          c.classList.remove("lit");
          c.classList.add("just-blown");
          window.BirthdayAudio?.playUiChime(520);
        } else {
          c.classList.add("lit");
          c.classList.remove("just-blown");
          statusNote.textContent = "";
        }
        checkAllOut();
      });
    });

    blowBtn?.addEventListener("click", () => {
      if (!allOut) {
        candles.forEach((c, i) => {
          setTimeout(() => {
            c.classList.remove("lit");
            c.classList.add("just-blown");
            checkAllOut();
          }, i * 160);
        });
      } else {
        candles.forEach((c) => {
          c.classList.add("lit");
          c.classList.remove("just-blown");
        });
        statusNote.textContent = "";
        checkAllOut();
      }
    });
  }

  // Tahap 05 — Amplop Interaktif & Efek Mengetik Surat
  function initLetterStage() {
    const paragraphs = Array.isArray(cfg.letter?.paragraphs) ? cfg.letter.paragraphs : [];
    const envelope = document.getElementById("luxury-envelope");
    const parchment = document.getElementById("letter-parchment");
    const bodyEl = document.getElementById("letter-body-content");
    const sigBlock = document.getElementById("letter-signature-block");
    const continueBtn = document.getElementById("btn-continue-letter");
    const revealAllBtn = document.getElementById("btn-reveal-all-letter");

    function typeParagraph(text, onDone) {
      if (typingTimer) clearInterval(typingTimer);
      const p = document.createElement("p");
      bodyEl.appendChild(p);
      let charIdx = 0;

      typingTimer = setInterval(() => {
        p.textContent += text.charAt(charIdx);
        charIdx++;
        if (charIdx >= text.length) {
          clearInterval(typingTimer);
          typingTimer = null;
          if (onDone) onDone();
        }
      }, 16);
    }

    function advanceLetter() {
      if (letterParagraphIndex >= paragraphs.length) {
        sigBlock.hidden = false;
        continueBtn.hidden = true;
        revealAllBtn.hidden = true;
        return;
      }

      const currentText = paragraphs[letterParagraphIndex];
      letterParagraphIndex++;
      continueBtn.disabled = true;

      typeParagraph(currentText, () => {
        continueBtn.disabled = false;
        if (letterParagraphIndex >= paragraphs.length) {
          sigBlock.hidden = false;
          continueBtn.hidden = true;
          revealAllBtn.hidden = true;
        }
      });
    }

    function revealCompleteLetter() {
      if (typingTimer) {
        clearInterval(typingTimer);
        typingTimer = null;
      }
      bodyEl.innerHTML = paragraphs.map((txt) => `<p>${txt}</p>`).join("");
      letterParagraphIndex = paragraphs.length;
      sigBlock.hidden = false;
      continueBtn.hidden = true;
      revealAllBtn.hidden = true;
    }

    document.getElementById("btn-open-letter")?.addEventListener("click", () => {
      envelope.hidden = true;
      parchment.hidden = false;
      window.BirthdayAudio?.playUiChime(784);
      advanceLetter();
    });

    continueBtn?.addEventListener("click", advanceLetter);
    revealAllBtn?.addEventListener("click", revealCompleteLetter);
  }

  // Tahap 06 — Aksi Penutup & Menu Mobile
  function initFinaleAndNav() {
    document.getElementById("btn-launch-fireworks")?.addEventListener("click", () => {
      window.BirthdayEffects?.launchFireworks(6);
      window.BirthdayEffects?.launchConfetti(80);
      window.BirthdayAudio?.playUiChime(1046);
    });

    document.getElementById("btn-replay-journey")?.addEventListener("click", () => {
      document.getElementById("stage-celebration")?.scrollIntoView({ behavior: "smooth" });
      window.BirthdayEffects?.launchConfetti(70);
    });

    document.getElementById("btn-back-to-start")?.addEventListener("click", () => {
      const overlay = document.getElementById("stage-opening");
      const box3d = document.getElementById("gift-box-3d");
      overlay.classList.remove("opened");
      box3d?.classList.remove("unwrapping");
      document.body.classList.add("experience-locked");
      window.scrollTo({ top: 0, behavior: "instant" });
    });

    // Toggle menu mobile
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const chapterNav = document.getElementById("chapter-nav");
    menuBtn?.addEventListener("click", () => {
      const expanded = chapterNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(expanded));
    });

    chapterNav?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        chapterNav.classList.remove("open");
        menuBtn?.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Jalankan Aplikasi
  document.addEventListener("DOMContentLoaded", () => {
    applyThemeAndTypography();
    hydrateContent();
    window.BirthdayAudio?.init();
    window.BirthdayEffects?.init();
    window.BirthdayGallery?.init();
    window.BirthdaySurprises?.init();
    initOpeningStage();
    initCandles();
    initLetterStage();
    initFinaleAndNav();
  });
})();
