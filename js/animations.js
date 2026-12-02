/**
 * ============================================================================
 * EFEK VISUAL, KONFETI & KEMBANG API
 * ============================================================================
 */

window.BirthdayEffects = (function () {
  const canvas = document.getElementById("celebration-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let particles = [];
  let animFrameId = null;
  const COLORS = ["#8E2942", "#C89B54", "#E5C185", "#D97B84", "#FAF6F0", "#B56576"];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function launchConfetti(count = 95) {
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    for (let i = 0; i < count; i++) {
      particles.push({
        type: "confetti",
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 4.2,
        vy: 2.4 + Math.random() * 4.2,
        size: 6 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 8,
        life: 240 + Math.random() * 100
      });
    }
    startLoop();
  }

  function launchFireworks(bursts = 5) {
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    for (let b = 0; b < bursts; b++) {
      setTimeout(() => {
        const cx = canvas.width * (0.2 + Math.random() * 0.6);
        const cy = canvas.height * (0.18 + Math.random() * 0.35);
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];

        for (let i = 0; i < 48; i++) {
          const angle = (Math.PI * 2 * i) / 48;
          const speed = 1.8 + Math.random() * 4.5;
          particles.push({
            type: "spark",
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 3 + Math.random() * 2.5,
            color,
            life: 75 + Math.random() * 35
          });
        }
        startLoop();
      }, b * 360);
    }
  }

  function startLoop() {
    if (animFrameId) return;
    function tick() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;

        if (p.type === "confetti") {
          p.rotation += p.vRot;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.min(1, p.life / 60);
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          ctx.restore();
        } else {
          p.vy += 0.04;
          ctx.save();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.life / 90);
          ctx.fill();
          ctx.restore();
        }

        if (p.life <= 0 || p.y > canvas.height + 40) {
          particles.splice(i, 1);
        }
      }

      if (particles.length > 0) {
        animFrameId = requestAnimationFrame(tick);
      } else {
        animFrameId = null;
      }
    }
    animFrameId = requestAnimationFrame(tick);
  }

  function populateAmbientElements() {
    const openingHost = document.getElementById("opening-particles");
    if (openingHost) {
      for (let i = 0; i < 24; i++) {
        const dot = document.createElement("span");
        dot.className = "ambient-particle";
        dot.style.left = `${Math.random() * 100}%`;
        dot.style.top = `${20 + Math.random() * 80}%`;
        dot.style.animationDelay = `${Math.random() * 8}s`;
        dot.style.animationDuration = `${7 + Math.random() * 6}s`;
        openingHost.appendChild(dot);
      }
    }

    const balloonHost = document.getElementById("floating-balloons");
    if (balloonHost) {
      const tones = ["#C89B54", "#8E2942", "#D9A79C", "#B5838D"];
      for (let i = 0; i < 8; i++) {
        const b = document.createElement("div");
        b.className = "balloon-item";
        b.style.left = `${8 + i * 12}%`;
        b.style.background = tones[i % tones.length];
        b.style.animationDelay = `${i * 1.9}s`;
        b.style.animationDuration = `${14 + (i % 4) * 3}s`;
        balloonHost.appendChild(b);
      }
    }
  }

  function initScrollObservers() {
    const revealEls = document.querySelectorAll(".reveal-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));

    const progressBar = document.getElementById("scroll-progress-bar");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll(".section-stage");

    window.addEventListener("scroll", () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar && docHeight > 0) {
        progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
      }

      let currentId = "";
      sections.forEach((sec) => {
        if (scrollTop >= sec.offsetTop - 220) {
          currentId = sec.id;
        }
      });

      if (currentId) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.dataset.stage === currentId);
        });
      }
    });
  }

  function initCursorAura() {
    const aura = document.getElementById("cursor-aura");
    if (!aura) return;
    window.addEventListener("mousemove", (e) => {
      aura.classList.add("active");
      aura.style.left = `${e.clientX}px`;
      aura.style.top = `${e.clientY}px`;
    });
  }

  function init() {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    populateAmbientElements();
    initScrollObservers();
    initCursorAura();
  }

  return { init, launchConfetti, launchFireworks };
})();
