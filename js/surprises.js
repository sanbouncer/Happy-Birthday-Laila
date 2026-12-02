/**
 * ============================================================================
 * TAHAP 04 — 8 MODUL KEJUTAN INTERAKTIF
 * ============================================================================
 */

window.BirthdaySurprises = (function () {
  const sCfg = (window.BIRTHDAY_CONFIG && window.BIRTHDAY_CONFIG.surprises) || {};
  let complimentIdx = -1;
  let giftIdx = -1;
  let fortuneIdx = -1;
  let wishIdx = -1;
  let quizIdx = 0;
  let quizScore = 0;

  function nextIndex(current, len) {
    if (len <= 1) return 0;
    let next = Math.floor(Math.random() * len);
    if (next === current) next = (current + 1) % len;
    return next;
  }

  // 1. Generator Pujian Tulus
  function initCompliments() {
    const list = sCfg.compliments || ["Kamu selalu bikin hari-hariku terasa jauh lebih hangat."];
    const btn = document.getElementById("btn-new-compliment");
    const out = document.getElementById("compliment-text");

    btn?.addEventListener("click", () => {
      complimentIdx = nextIndex(complimentIdx, list.length);
      out.style.opacity = "0";
      setTimeout(() => {
        out.textContent = `“${list[complimentIdx]}”`;
        out.style.opacity = "1";
      }, 160);
      window.BirthdayAudio?.playUiChime(784);
    });
  }

  // 2. Kotak Voucher Kado Misteri
  function initMysteryGifts() {
    const gifts = sCfg.mysteryGifts || [];
    const btn = document.getElementById("btn-mystery-gift");
    const titleEl = document.getElementById("mystery-gift-title");
    const descEl = document.getElementById("mystery-gift-desc");
    const codeEl = document.getElementById("mystery-gift-code");

    btn?.addEventListener("click", () => {
      if (gifts.length === 0) return;
      giftIdx = (giftIdx + 1) % gifts.length;
      const item = gifts[giftIdx];
      titleEl.textContent = item.title;
      descEl.textContent = item.description;
      if (item.code) {
        codeEl.textContent = `KODE: ${item.code}`;
        codeEl.hidden = false;
      }
      btn.textContent = "Lihat Voucher Kejutan Lainnya";
      window.BirthdayEffects?.launchConfetti(45);
      window.BirthdayAudio?.playUiChime(880);
      window.showToast?.(`Terbuka: ${item.title}`);
    });
  }

  // 3. Kartu Pesan Tersembunyi (Flip Cards)
  function initFlipCards() {
    const cards = sCfg.hiddenCards || [];
    const host = document.getElementById("hidden-cards-container");
    if (!host) return;
    host.innerHTML = "";

    cards.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "flip-card";
      btn.setAttribute("aria-pressed", "false");
      btn.innerHTML = `
        <div class="flip-card-inner">
          <div class="flip-face flip-front">
            <span class="flip-roman">${c.frontLabel || "✦"}</span>
            <span class="flip-front-title">${c.frontTitle || "Catatan Kecil"}</span>
            <span class="flip-tap-cue">Ketuk untuk membalik</span>
          </div>
          <div class="flip-face flip-back">
            <p>${c.backMessage || ""}</p>
          </div>
        </div>
      `;
      btn.addEventListener("click", () => {
        const flipped = btn.classList.toggle("flipped");
        btn.setAttribute("aria-pressed", String(flipped));
        window.BirthdayAudio?.playUiChime(flipped ? 698 : 523);
      });
      host.appendChild(btn);
    });
  }

  // 4. Kartu Gosok Emas (Scratch-to-Reveal)
  function initScratchCard() {
    const sc = sCfg.scratchCard || {};
    if (sc.prompt) document.getElementById("scratch-prompt").textContent = sc.prompt;
    if (sc.badge) document.getElementById("scratch-badge").textContent = sc.badge;
    if (sc.revealTitle) document.getElementById("scratch-reveal-title").textContent = sc.revealTitle;
    if (sc.revealDetail) document.getElementById("scratch-reveal-detail").textContent = sc.revealDetail;

    const canvas = document.getElementById("scratch-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let isDrawing = false;
    let announced = false;

    function paintFoil() {
      announced = false;
      ctx.globalCompositeOperation = "source-over";
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, "#D8B372");
      grad.addColorStop(0.5, "#B98A3E");
      grad.addColorStop(1, "#E4C58A");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "rgba(28, 22, 24, 0.72)";
      ctx.font = "600 13px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("GOSOK LAPISAN EMAS DI SINI", canvas.width / 2, canvas.height / 2 + 4);
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * canvas.width,
        y: ((clientY - rect.top) / rect.height) * canvas.height
      };
    }

    function scratch(e) {
      if (!isDrawing) return;
      e.preventDefault();
      const { x, y } = getPos(e);
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();

      if (!announced) {
        announced = true;
        window.BirthdayAudio?.playUiChime(932);
      }
    }

    paintFoil();

    canvas.addEventListener("mousedown", (e) => { isDrawing = true; scratch(e); });
    window.addEventListener("mouseup", () => { isDrawing = false; });
    canvas.addEventListener("mousemove", scratch);

    canvas.addEventListener("touchstart", (e) => { isDrawing = true; scratch(e); }, { passive: false });
    canvas.addEventListener("touchend", () => { isDrawing = false; });
    canvas.addEventListener("touchmove", scratch, { passive: false });

    document.getElementById("btn-reset-scratch")?.addEventListener("click", paintFoil);
  }

  // 5. Kue Keberuntungan
  function initFortuneCookie() {
    const fortunes = sCfg.fortunes || ["Hal-hal manis sedang dalam perjalanan menuju harimu."];
    const btn = document.getElementById("btn-crack-fortune");
    const cookie = document.getElementById("cookie-visual");
    const text = document.getElementById("fortune-text");

    btn?.addEventListener("click", () => {
      fortuneIdx = nextIndex(fortuneIdx, fortunes.length);
      cookie.classList.remove("cracked");
      void cookie.offsetWidth;
      cookie.classList.add("cracked");
      text.textContent = fortunes[fortuneIdx];
      btn.textContent = "Buka Kue Lainnya";
      window.BirthdayAudio?.playUiChime(740);
    });
  }

  // 6. Amplop Rahasia Segel Lilin
  function initSecretEnvelope() {
    const env = sCfg.secretEnvelope || {};
    const container = document.getElementById("mini-secret-envelope");
    const btn = document.getElementById("btn-wax-seal");
    if (env.sealLabel) document.getElementById("wax-seal-label").textContent = env.sealLabel;
    if (env.title) document.getElementById("secret-env-heading").textContent = env.title;
    if (env.message) document.getElementById("secret-env-message").textContent = env.message;

    btn?.addEventListener("click", () => {
      container.classList.add("unlocked");
      btn.setAttribute("aria-expanded", "true");
      window.BirthdayAudio?.playUiChime(830);
      window.showToast?.("Segel rahasia terbuka");
    });
  }

  // 7. Kuis Mini Ulang Tahun
  function initQuiz() {
    const questions = sCfg.quiz || [];
    const qText = document.getElementById("quiz-question-text");
    const optList = document.getElementById("quiz-options-list");
    const feedback = document.getElementById("quiz-feedback-text");
    const nextBtn = document.getElementById("btn-quiz-next");
    const tag = document.getElementById("quiz-progress-tag");

    if (questions.length === 0) return;

    function renderQuestion() {
      const item = questions[quizIdx];
      tag.textContent = `PERTANYAAN ${quizIdx + 1} DARI ${questions.length}`;
      qText.textContent = item.question;
      feedback.textContent = "";
      nextBtn.hidden = true;
      optList.innerHTML = "";

      item.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option-btn";
        btn.textContent = opt;

        btn.addEventListener("click", () => {
          const allBtns = optList.querySelectorAll("button");
          allBtns.forEach((b) => (b.disabled = true));

          if (idx === item.correctIndex) {
            btn.classList.add("correct");
            quizScore++;
            feedback.textContent = item.feedback || "Tepat sekali!";
            window.BirthdayAudio?.playUiChime(880);
          } else {
            btn.classList.add("wrong");
            allBtns[item.correctIndex]?.classList.add("correct");
            feedback.textContent = item.feedback || "Hampir tepat! Ini jawaban yang paling pas buat hari ini.";
            window.BirthdayAudio?.playUiChime(440);
          }

          nextBtn.textContent =
            quizIdx < questions.length - 1 ? "Pertanyaan Berikutnya" : "Lihat Hasil Akhir";
          nextBtn.hidden = false;
        });

        optList.appendChild(btn);
      });
    }

    nextBtn?.addEventListener("click", () => {
      if (quizIdx < questions.length - 1) {
        quizIdx++;
        renderQuestion();
      } else {
        tag.textContent = "SELESAI";
        qText.textContent = `Skor kamu ${quizScore} dari ${questions.length}!`;
        optList.innerHTML = "";
        feedback.textContent = "Status resmi: Kamu 100% siap menyambut tahun baru yang penuh kebahagiaan.";
        nextBtn.textContent = "Mainkan Lagi";
        quizIdx = -1;
        quizScore = 0;
        window.BirthdayEffects?.launchConfetti(60);
      }
    });

    renderQuestion();
  }

  // 8. Toples Harapan Baik
  function initGoodWishes() {
    const wishes = sCfg.goodWishes || ["Semoga setiap harimu dipenuhi rasa syukur dan kebahagiaan."];
    const btn = document.getElementById("btn-good-wish");
    const out = document.getElementById("good-wish-text");

    btn?.addEventListener("click", () => {
      wishIdx = nextIndex(wishIdx, wishes.length);
      out.style.opacity = "0";
      setTimeout(() => {
        out.textContent = wishes[wishIdx];
        out.style.opacity = "1";
      }, 150);
      window.BirthdayAudio?.playUiChime(659);
    });
  }

  function init() {
    initCompliments();
    initMysteryGifts();
    initFlipCards();
    initScratchCard();
    initFortuneCookie();
    initSecretEnvelope();
    initQuiz();
    initGoodWishes();
  }

  return { init };
})();
