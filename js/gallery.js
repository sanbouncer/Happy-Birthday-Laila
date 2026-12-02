/**
 * ============================================================================
 * TAHAP 03 — ALBUM KENANGAN & PENAMPIL FOTO LIGHTBOX
 * ============================================================================
 */

window.BirthdayGallery = (function () {
  const cfg = window.BIRTHDAY_CONFIG || {};
  const memories = Array.isArray(cfg.memories) ? cfg.memories : [];
  let filteredMemories = [...memories];
  let activeLightboxIndex = 0;

  function createArtPlaceholder(mem) {
    const div = document.createElement("div");
    div.className = "memory-art-placeholder";
    div.innerHTML = `
      <span class="placeholder-ornament">${mem.sticker || "✦"}</span>
      <div>
        <span class="placeholder-loc">${mem.location || "Momen Tersimpan"}</span>
        <p style="font-family: var(--font-display); font-size: 1.15rem; margin-top: 4px;">${mem.date || ""}</p>
      </div>
    `;
    return div;
  }

  function buildMediaElement(mem) {
    if (!mem.image) {
      return createArtPlaceholder(mem);
    }
    const img = document.createElement("img");
    img.src = mem.image;
    img.alt = mem.title || "Foto kenangan ulang tahun";
    img.loading = "lazy";
    img.onerror = function () {
      const parent = img.parentElement;
      if (parent) {
        parent.innerHTML = "";
        parent.appendChild(createArtPlaceholder(mem));
      }
    };
    return img;
  }

  function renderTimeline() {
    const container = document.getElementById("memory-timeline-nodes");
    if (!container) return;
    container.innerHTML = "";

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "timeline-node-btn active";
    allBtn.textContent = `Semua Kenangan (${memories.length})`;
    allBtn.addEventListener("click", () => filterByDate("ALL", allBtn));
    container.appendChild(allBtn);

    memories.forEach((mem) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "timeline-node-btn";
      btn.textContent = mem.date;
      btn.addEventListener("click", () => filterByDate(mem.date, btn));
      container.appendChild(btn);
    });
  }

  function filterByDate(dateKey, clickedBtn) {
    document.querySelectorAll(".timeline-node-btn").forEach((b) => b.classList.remove("active"));
    if (clickedBtn) clickedBtn.classList.add("active");

    filteredMemories =
      dateKey === "ALL" ? [...memories] : memories.filter((m) => m.date === dateKey);
    renderGrid();
  }

  function renderGrid() {
    const grid = document.getElementById("scrapbook-grid");
    if (!grid) return;
    grid.innerHTML = "";

    if (filteredMemories.length === 0) {
      grid.innerHTML = `<p style="color: var(--text-muted);">Belum ada kenangan untuk momen ini.</p>`;
      return;
    }

    filteredMemories.forEach((mem, idx) => {
      const card = document.createElement("article");
      card.className = `polaroid-card aspect-${mem.aspect || "landscape"} reveal-on-scroll revealed`;
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Lihat kenangan: ${mem.title}`);

      const tape = document.createElement("div");
      tape.className = "polaroid-tape";

      const sticker = document.createElement("div");
      sticker.className = "polaroid-sticker";
      sticker.textContent = mem.sticker || "✦";

      const frame = document.createElement("div");
      frame.className = "polaroid-frame";
      frame.appendChild(buildMediaElement(mem));

      const meta = document.createElement("div");
      meta.className = "polaroid-meta";
      meta.innerHTML = `<span>${mem.date || ""}</span><span>${mem.location || ""}</span>`;

      const title = document.createElement("h3");
      title.className = "polaroid-title";
      title.textContent = mem.title || "";

      const caption = document.createElement("p");
      caption.className = "polaroid-caption";
      caption.textContent = mem.caption || "";

      const note = document.createElement("p");
      note.className = "polaroid-handwritten";
      note.textContent = mem.handwrittenNote || "";

      card.append(tape, sticker, frame, meta, title, caption, note);

      const openHandler = () => openLightbox(idx);
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });

      grid.appendChild(card);
    });
  }

  function openLightbox(index) {
    const modal = document.getElementById("memory-lightbox");
    if (!modal || filteredMemories.length === 0) return;
    activeLightboxIndex = (index + filteredMemories.length) % filteredMemories.length;
    updateLightboxContent();
    modal.hidden = false;
    window.BirthdayAudio?.playUiChime(660);
  }

  function closeLightbox() {
    const modal = document.getElementById("memory-lightbox");
    if (modal) modal.hidden = true;
  }

  function updateLightboxContent() {
    const mem = filteredMemories[activeLightboxIndex];
    if (!mem) return;

    const mediaPane = document.getElementById("lightbox-media-pane");
    mediaPane.innerHTML = "";
    mediaPane.appendChild(buildMediaElement(mem));

    document.getElementById("lightbox-date").textContent = mem.date || "";
    document.getElementById("lightbox-location").textContent = mem.location || "";
    document.getElementById("lightbox-title").textContent = mem.title || "";
    document.getElementById("lightbox-caption").textContent = mem.caption || "";
    document.getElementById("lightbox-note").textContent = mem.handwrittenNote || "";
    document.getElementById("lightbox-counter").textContent = `${activeLightboxIndex + 1} / ${filteredMemories.length}`;
  }

  function init() {
    renderTimeline();
    renderGrid();

    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-backdrop")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev")?.addEventListener("click", () => {
      openLightbox(activeLightboxIndex - 1);
    });
    document.getElementById("lightbox-next")?.addEventListener("click", () => {
      openLightbox(activeLightboxIndex + 1);
    });

    document.addEventListener("keydown", (e) => {
      const modal = document.getElementById("memory-lightbox");
      if (!modal || modal.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(activeLightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(activeLightboxIndex + 1);
    });
  }

  return { init };
})();
