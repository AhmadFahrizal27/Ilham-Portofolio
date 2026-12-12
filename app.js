// ============================================================================
// Muhammad Ilhamsyah — Portfolio Interactive Engine
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  initYear();
  initScrollEffects();
  initMobileNav();
  initTypingEffect(data.profile.roleTitles);
  renderExperiences(data.experiences);
  renderTechStack(data.techStack);
  renderProjects(data.projects, "all");
  initProjectFilters(data.projects);
  renderCertificates(data.certificates, "all");
  initCertFilters(data.certificates);
  renderAchievements(data.achievements);
  init3DTiltCards();
  initCommentsSystem(data.initialComments);
  initContactProjectForm(data.profile);
  initModal();
  initScrollReveal();
  initBackgroundMusic();
  initVisitorCounter();
});

// ----------------------------------------------------------------------------
// Helpers
// ----------------------------------------------------------------------------
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getInitials(name) {
  const parts = String(name || "P").trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3400);
}

function initYear() {
  const el = document.getElementById("currentYear");
  if (el) el.textContent = new Date().getFullYear();
}

function initVisitorCounter() {
  const el = document.getElementById("visitorCount");
  if (!el) return;
  const KEY = "ilhamsyah_total_visitors_v1";
  let count = 0;
  try {
    count = parseInt(localStorage.getItem(KEY) || "0", 10);
    if (Number.isNaN(count) || count < 0) count = 0;
    count += 1;
    localStorage.setItem(KEY, String(count));
  } catch (_) {
    count = 1;
  }
  el.textContent = count.toLocaleString("id-ID");
}

// ----------------------------------------------------------------------------
// Navigation, Scroll Progress & Active Section
// ----------------------------------------------------------------------------
function initScrollEffects() {
  const navbar = document.getElementById("navbar");
  const progress = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      if (navbar) {
        navbar.classList.toggle("scrolled", scrollY > 24);
      }

      if (progress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
        progress.style.width = `${pct}%`;
      }

      let currentId = "beranda";
      const offset = 150;
      for (const sec of sections) {
        if (scrollY >= sec.offsetTop - offset) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
      scrollTicking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initMobileNav() {
  const btn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("navLinks");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
    });
  });
}

// ----------------------------------------------------------------------------
// Typing Effect
// ----------------------------------------------------------------------------
function initTypingEffect(roles) {
  const target = document.getElementById("typingRole");
  if (!target || !roles || !roles.length) return;

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let isDeleting = false;

  function tick() {
    const current = roles[roleIdx];
    if (isDeleting) {
      charIdx--;
      target.textContent = current.slice(0, charIdx);
      if (charIdx <= 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 38);
    } else {
      charIdx++;
      target.textContent = current.slice(0, charIdx);
      if (charIdx >= current.length) {
        isDeleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 68);
    }
  }

  setTimeout(() => {
    isDeleting = true;
    tick();
  }, 1600);
}

// ----------------------------------------------------------------------------
// Background Music Player (Autoplay on open / first interaction)
// ----------------------------------------------------------------------------
function initBackgroundMusic() {
  const audio = document.getElementById("bgMusic");
  const widget = document.getElementById("musicWidget");
  const toggleBtn = document.getElementById("musicToggleBtn");
  const statusText = document.getElementById("musicStatusText");
  const fileInput = document.getElementById("customAudioInput");

  if (!audio || !widget || !toggleBtn || !statusText) return;

  let userPaused = false;
  let audioAvailable = true;
  let customTrackName = "";

  function setPlayingUI(isPlaying) {
    widget.classList.toggle("playing", isPlaying);
    if (isPlaying) {
      statusText.textContent = customTrackName ? `♪ ${customTrackName}` : "Musik Aktif";
    } else {
      statusText.textContent = audioAvailable ? "Putar Lagu" : "Pilih Lagu";
    }
  }

  audio.addEventListener("error", () => {
    audioAvailable = false;
    setPlayingUI(false);
  });

  audio.addEventListener("canplay", () => {
    audioAvailable = true;
  });

  function tryPlay(fromUserAction = false) {
    if (!audioAvailable || (userPaused && !fromUserAction)) return;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          setPlayingUI(true);
        })
        .catch(() => {
          setPlayingUI(false);
        });
    }
  }

  // Try autoplay immediately when the page opens
  audio.volume = 0.55;
  tryPlay(false);
  window.addEventListener("load", () => {
    if (!userPaused && audio.paused && audioAvailable) tryPlay(false);
  });

  // Fallback: start smoothly on the visitor's first interaction if browser blocks autoplay
  const unlockAutoplay = () => {
    if (!userPaused && audio.paused && audioAvailable) {
      tryPlay(false);
    }
    if (!audio.paused) {
      ["pointerdown", "mousedown", "touchstart", "keydown", "wheel"].forEach((evt) =>
        window.removeEventListener(evt, unlockAutoplay)
      );
    }
  };
  ["pointerdown", "mousedown", "touchstart", "keydown", "wheel"].forEach((evt) =>
    window.addEventListener(evt, unlockAutoplay, { passive: true })
  );

  toggleBtn.addEventListener("click", () => {
    if (!audioAvailable) {
      showToast("Tambahkan file lagu ke assets/audio/lagu.mp3 atau klik ikon nada untuk memilih lagu.");
      if (fileInput) fileInput.click();
      return;
    }

    if (audio.paused) {
      userPaused = false;
      tryPlay(true);
    } else {
      userPaused = true;
      audio.pause();
      setPlayingUI(false);
    }
  });

  if (fileInput) {
    fileInput.addEventListener("change", () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      const objectUrl = URL.createObjectURL(file);
      audio.src = objectUrl;
      audioAvailable = true;
      userPaused = false;
      customTrackName = file.name.replace(/\.[^.]+$/, "").slice(0, 18);
      tryPlay(true);
      showToast(`Memutar lagu: ${file.name}`);
    });
  }
}

// ----------------------------------------------------------------------------
// Subtle 3D Spatial Tilt & Specular Sheen
// ----------------------------------------------------------------------------
function init3DTiltCards() {
  if (
    window.matchMedia &&
    (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none), (pointer: coarse)").matches)
  ) {
    return;
  }

  const cards = document.querySelectorAll(".glass-card, .hero-3d-card");
  cards.forEach((card) => {
    if (card.dataset.tiltBound === "1") return;
    card.dataset.tiltBound = "1";

    let rafId = 0;
    card.addEventListener("mousemove", (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

        if (card.classList.contains("tilt-3d")) {
          const intensity = Number(card.dataset.tiltIntensity || 5);
          const rotateY = ((x / rect.width) - 0.5) * intensity * 2;
          const rotateX = -((y / rect.height) - 0.5) * intensity * 2;
          card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
        }
      });
    }, { passive: true });

    card.addEventListener("mouseleave", () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (card.classList.contains("tilt-3d")) {
        card.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0)";
      }
    });
  });
}

// ----------------------------------------------------------------------------
// Icon Helper
// ----------------------------------------------------------------------------
function getIconSVG(name) {
  const icons = {
    code: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    layers: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    network: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>',
    shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    layout: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
    database: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>',
    server: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>'
  };
  return icons[name] || icons.code;
}

// ----------------------------------------------------------------------------
// Render Sections
// ----------------------------------------------------------------------------
function renderExperiences(experiences) {
  const grid = document.getElementById("experienceGrid");
  if (!grid) return;

  grid.innerHTML = experiences
    .map(
      (exp) => `
      <article class="glass-card exp-card tilt-3d reveal" data-tilt-intensity="4">
        <div class="exp-top">
          <div class="exp-icon-box">${getIconSVG(exp.icon)}</div>
          <span class="exp-badge">${escapeHTML(exp.badge)}</span>
        </div>
        <h3>${escapeHTML(exp.title)}</h3>
        <div class="exp-org">${escapeHTML(exp.org)}</div>
        <ul class="exp-list">
          ${exp.points.map((pt) => `<li>${escapeHTML(pt)}</li>`).join("")}
        </ul>
      </article>
    `
    )
    .join("");
}

function renderTechStack(categories) {
  const grid = document.getElementById("techStackGrid");
  if (!grid) return;

  grid.innerHTML = categories
    .map(
      (cat) => `
      <article class="glass-card stack-card tilt-3d reveal" data-tilt-intensity="4">
        <div class="stack-card-head">
          <div class="stack-card-icon">${getIconSVG(cat.icon)}</div>
          <div>
            <h3>${escapeHTML(cat.category)}</h3>
            <small>${escapeHTML(cat.subtitle)}</small>
          </div>
        </div>
        <div class="stack-pills">
          ${cat.items
            .map(
              (item) => `
              <span class="tech-pill">
                <span class="tech-dot" style="background:${escapeHTML(item.color)};"></span>
                ${escapeHTML(item.name)}
              </span>
            `
            )
            .join("")}
        </div>
      </article>
    `
    )
    .join("");
}

function renderProjects(projects, filter) {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  grid.innerHTML = filtered
    .map(
      (proj) => `
      <article class="glass-card project-card tilt-3d" data-tilt-intensity="4">
        <div style="display:flex;flex-direction:column;height:100%;">
          <div class="project-thumb">
            <img src="${escapeHTML(proj.image)}" alt="${escapeHTML(proj.title)}" loading="lazy" />
            <span class="project-cat-badge">${escapeHTML(proj.categoryLabel)}</span>
            ${proj.featured ? '<span class="project-featured-badge">Proyek Nyata</span>' : ""}
          </div>
          <div class="project-body">
            <h3>${escapeHTML(proj.title)}</h3>
            <p>${escapeHTML(proj.shortDesc)}</p>
            <div class="project-tags">
              ${proj.tags.map((tag) => `<span class="project-tag">${escapeHTML(tag)}</span>`).join("")}
            </div>
            <div class="project-footer">
              <span style="font-size:0.78rem;color:var(--ink-muted);font-family:var(--font-mono);">Klik untuk detail</span>
              <button class="btn btn-glass btn-sm open-project-btn" data-id="${escapeHTML(proj.id)}">
                Lihat Detail
              </button>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  init3DTiltCards();

  grid.querySelectorAll(".open-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = projects.find((p) => p.id === btn.dataset.id);
      if (found) openProjectModal(found);
    });
  });
}

function initProjectFilters(projects) {
  const btns = document.querySelectorAll("#projectFilters .filter-btn");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(projects, btn.dataset.filter);
    });
  });
}

function renderCertificates(certificates, filter) {
  const grid = document.getElementById("certGrid");
  if (!grid) return;

  const filtered =
    filter === "all" ? certificates : certificates.filter((c) => c.domain === filter);

  grid.innerHTML = filtered
    .map(
      (cert) => `
      <article class="glass-card cert-card tilt-3d" data-tilt-intensity="4">
        <div style="display:flex;flex-direction:column;height:100%;justify-content:space-between;">
          <div>
            <div class="cert-ribbon">
              <span class="cert-domain ${escapeHTML(cert.domain)}">${escapeHTML(cert.domainLabel)}</span>
              <span class="cert-year">${escapeHTML(cert.year)}</span>
            </div>
            <h3>${escapeHTML(cert.title)}</h3>
            <div class="cert-issuer">${escapeHTML(cert.issuer)}</div>
            <p class="cert-desc">${escapeHTML(cert.desc)}</p>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;padding-top:0.8rem;border-top:1px solid var(--border-subtle);">
            <span style="font-size:0.78rem;color:var(--ink-muted);">${cert.skills.slice(0, 2).map(escapeHTML).join(" &bull; ")}</span>
            <button class="btn btn-glass btn-sm open-cert-btn" data-id="${escapeHTML(cert.id)}">
              Lihat
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  init3DTiltCards();

  grid.querySelectorAll(".open-cert-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = certificates.find((c) => c.id === btn.dataset.id);
      if (found) openCertModal(found);
    });
  });
}

function initCertFilters(certificates) {
  const btns = document.querySelectorAll("#certFilters .filter-btn");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCertificates(certificates, btn.dataset.certFilter);
    });
  });
}

function renderAchievements(achievements) {
  const grid = document.getElementById("achieveGrid");
  if (!grid) return;

  grid.innerHTML = achievements
    .map(
      (item) => `
      <article class="glass-card achieve-card tilt-3d" data-tilt-intensity="4">
        <div class="achieve-medal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
        </div>
        <div>
          <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-primary);display:block;margin-bottom:0.25rem;">${escapeHTML(item.category)}</span>
          <h4>${escapeHTML(item.title)}</h4>
          <p>${escapeHTML(item.desc)}</p>
        </div>
      </article>
    `
    )
    .join("");
}

// ----------------------------------------------------------------------------
// Modal (Projects & Certificates)
// ----------------------------------------------------------------------------
function initModal() {
  const backdrop = document.getElementById("detailModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  if (!backdrop || !closeBtn) return;

  closeBtn.addEventListener("click", () => backdrop.classList.remove("open"));
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") backdrop.classList.remove("open");
  });
}

function openProjectModal(proj) {
  const backdrop = document.getElementById("detailModal");
  const content = document.getElementById("modalContent");
  if (!backdrop || !content) return;

  content.innerHTML = `
    <img class="modal-img" src="${escapeHTML(proj.image)}" alt="${escapeHTML(proj.title)}" />
    <span class="section-badge" style="margin-bottom:0.7rem;">${escapeHTML(proj.categoryLabel)}</span>
    <h3 id="modalTitle" style="font-family:var(--font-display);font-size:1.42rem;margin-bottom:0.7rem;">${escapeHTML(proj.title)}</h3>
    <p style="color:var(--ink-secondary);font-size:0.95rem;margin-bottom:1.1rem;">${escapeHTML(proj.fullDesc)}</p>
    <h4 style="font-size:0.95rem;margin-bottom:0.55rem;color:var(--accent-primary);">Poin Utama Proyek:</h4>
    <ul class="exp-list" style="margin-bottom:1.25rem;">
      ${proj.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join("")}
    </ul>
    <div class="project-tags" style="margin-bottom:0;">
      ${proj.tags.map((t) => `<span class="project-tag">${escapeHTML(t)}</span>`).join("")}
    </div>
  `;
  backdrop.classList.add("open");
}

function openCertModal(cert) {
  const backdrop = document.getElementById("detailModal");
  const content = document.getElementById("modalContent");
  if (!backdrop || !content) return;

  content.innerHTML = `
    <div style="padding:1.35rem;border-radius:14px;background:var(--bg-inset);border:1px solid var(--border-subtle);margin-bottom:1.2rem;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.8rem;">
        <span class="cert-domain ${escapeHTML(cert.domain)}">${escapeHTML(cert.domainLabel)}</span>
        <span class="cert-year">Tahun ${escapeHTML(cert.year)}</span>
      </div>
      <h3 id="modalTitle" style="font-family:var(--font-display);font-size:1.35rem;margin-bottom:0.4rem;">${escapeHTML(cert.title)}</h3>
      <p style="color:var(--accent-primary);font-size:0.9rem;font-weight:600;">Diterbitkan oleh: ${escapeHTML(cert.issuer)}</p>
    </div>
    <p style="color:var(--ink-secondary);font-size:0.95rem;margin-bottom:1.1rem;">${escapeHTML(cert.desc)}</p>
    <h4 style="font-size:0.92rem;margin-bottom:0.6rem;color:var(--ink-primary);">Kompetensi Tercakup:</h4>
    <div class="project-tags" style="margin-bottom:0;">
      ${cert.skills.map((s) => `<span class="project-tag">${escapeHTML(s)}</span>`).join("")}
    </div>
  `;
  backdrop.classList.add("open");
}

// ----------------------------------------------------------------------------
// Guestbook / Komentar Pengunjung (Nama, Komentar, Foto Profil Opsional <= 5MB)
// ----------------------------------------------------------------------------
function initCommentsSystem(seedComments) {
  const STORAGE_KEY = "ilhamsyah_portfolio_comments_v1";
  const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

  const form = document.getElementById("commentForm");
  const nameInput = document.getElementById("commentName");
  const msgInput = document.getElementById("commentMessage");
  const avatarInput = document.getElementById("commentAvatar");
  const avatarPreview = document.getElementById("avatarPreview");
  const clearAvatarBtn = document.getElementById("clearAvatarBtn");
  const avatarHint = document.getElementById("avatarFileHint");
  const avatarError = document.getElementById("avatarError");
  const formError = document.getElementById("commentFormError");
  const listEl = document.getElementById("commentsList");
  const countEl = document.getElementById("commentCount");

  if (!form || !listEl) return;

  let pendingAvatarDataUrl = "";

  function loadComments() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [...seedComments];
  }

  function saveComments(comments) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch (_) {
      // Fallback if localStorage quota is full with large image
      const trimmed = comments.slice(0, 12);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
      } catch (__) {}
    }
  }

  let comments = loadComments();
  let isAdminMode = false;

  const adminTrigger = document.getElementById("adminToggleTrigger");
  const adminPill = document.getElementById("adminStatusPill");
  if (adminTrigger) {
    adminTrigger.addEventListener("click", (e) => {
      e.preventDefault();
      isAdminMode = !isAdminMode;
      if (adminPill) {
        adminPill.style.display = isAdminMode ? "inline-block" : "none";
      }
      renderCommentsList();
      showToast(
        isAdminMode
          ? "Mode Admin Aktif — Anda sekarang dapat menghapus komentar."
          : "Mode Admin Dinonaktifkan."
      );
    });
  }

  function renderCommentsList() {
    if (countEl) {
      countEl.textContent = `${comments.length} Komentar`;
    }

    listEl.innerHTML = comments
      .map((c) => {
        const avatarHtml = c.avatar
          ? `<img src="${c.avatar}" alt="Foto ${escapeHTML(c.name)}" />`
          : `<span>${escapeHTML(getInitials(c.name))}</span>`;
        const deleteBtnHtml = isAdminMode
          ? `<button type="button" class="comment-delete-btn" data-comment-id="${escapeHTML(c.id)}">Hapus</button>`
          : "";

        return `
          <div class="comment-item">
            <div class="comment-avatar">${avatarHtml}</div>
            <div class="comment-body">
              <div class="comment-meta">
                <span class="comment-author">${escapeHTML(c.name)}</span>
                <div style="display:flex;align-items:center;gap:0.5rem;">
                  <span class="comment-time">${escapeHTML(c.time)}</span>
                  ${deleteBtnHtml}
                </div>
              </div>
              <p class="comment-text">${escapeHTML(c.text)}</p>
            </div>
          </div>
        `;
      })
      .join("");

    if (isAdminMode) {
      listEl.querySelectorAll(".comment-delete-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetId = btn.dataset.commentId;
          comments = comments.filter((c) => c.id !== targetId);
          saveComments(comments);
          renderCommentsList();
          showToast("Komentar berhasil dihapus oleh Admin.");
        });
      });
    }
  }

  function resetAvatarPreview() {
    pendingAvatarDataUrl = "";
    avatarInput.value = "";
    avatarPreview.innerHTML =
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
    clearAvatarBtn.style.display = "none";
    avatarHint.textContent = "Format JPG, PNG, WEBP (Maksimal 5 MB)";
    avatarError.classList.remove("visible");
    avatarError.textContent = "";
  }

  avatarInput.addEventListener("change", () => {
    const file = avatarInput.files && avatarInput.files[0];
    avatarError.classList.remove("visible");
    avatarError.textContent = "";

    if (!file) {
      resetAvatarPreview();
      return;
    }

    if (!file.type.startsWith("image/")) {
      avatarError.textContent = "File harus berupa gambar (JPG, PNG, WEBP, atau GIF).";
      avatarError.classList.add("visible");
      avatarInput.value = "";
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
      avatarError.textContent = `Ukuran foto (${sizeMB} MB) melebihi batas maksimal 5 MB. Silakan pilih gambar lain.`;
      avatarError.classList.add("visible");
      avatarInput.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      pendingAvatarDataUrl = String(ev.target.result || "");
      avatarPreview.innerHTML = `<img src="${pendingAvatarDataUrl}" alt="Preview Foto Profil" />`;
      clearAvatarBtn.style.display = "inline-flex";
      const sizeKB = Math.round(file.size / 1024);
      avatarHint.textContent = `${file.name} (${sizeKB > 1024 ? (sizeKB / 1024).toFixed(2) + " MB" : sizeKB + " KB"})`;
    };
    reader.readAsDataURL(file);
  });

  clearAvatarBtn.addEventListener("click", resetAvatarPreview);

  function censorBadWords(input) {
    const badWords = [
      "anjing", "anjir", "anjg", "babi", "bangsat", "bgst", "bajingan",
      "brengsek", "kampret", "keparat", "kontol", "kntl", "memek", "mmk",
      "ngentot", "entot", "pepek", "perek", "lonte", "pelacur", "tolol",
      "goblok", "gblk", "bodoh", "idiot", "asu", "jancok", "jancuk", "cok",
      "tai", "taek", "setan", "iblis", "sialan", "fuck", "shit", "bitch",
      "asshole", "dick", "pussy", "bastard", "motherfucker", "slut", "whore"
    ];
    let result = String(input || "");
    let censored = false;
    badWords.forEach((word) => {
      const pattern = new RegExp(`\\b${word}\\b`, "gi");
      if (pattern.test(result)) {
        censored = true;
        result = result.replace(pattern, (match) => {
          if (match.length <= 2) return "*".repeat(match.length);
          return match[0] + "*".repeat(match.length - 1);
        });
      }
    });
    return { text: result, censored };
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    formError.classList.remove("visible");
    formError.textContent = "";

    const rawName = nameInput.value.trim();
    const rawText = msgInput.value.trim();

    if (!rawName) {
      formError.textContent = "Silakan isi nama Anda terlebih dahulu.";
      formError.classList.add("visible");
      nameInput.focus();
      return;
    }

    if (!rawText) {
      formError.textContent = "Silakan tulis komentar Anda terlebih dahulu.";
      formError.classList.add("visible");
      msgInput.focus();
      return;
    }

    const cleanName = censorBadWords(rawName);
    const cleanMsg = censorBadWords(rawText);

    const now = new Date();
    const timeStr = now.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    const newComment = {
      id: `cmt-${Date.now()}`,
      name: cleanName.text,
      text: cleanMsg.text,
      time: timeStr,
      avatar: pendingAvatarDataUrl
    };

    comments.unshift(newComment);
    saveComments(comments);
    renderCommentsList();

    form.reset();
    resetAvatarPreview();
    if (cleanName.censored || cleanMsg.censored) {
      showToast("Komentar dikirim (kata kasar otomatis disensor).");
    } else {
      showToast("Komentar Anda berhasil dikirim dan tampil di kolom komentar!");
    }
  });

  renderCommentsList();
}

// ----------------------------------------------------------------------------
// Kotak Diskusi Ide Proyek Bareng (Nama, Gmail, Pesan -> Langsung Kirim)
// ----------------------------------------------------------------------------
function initContactProjectForm(profile) {
  const form = document.getElementById("contactProjectForm");
  const nameInput = document.getElementById("contactName");
  const gmailInput = document.getElementById("contactGmail");
  const msgInput = document.getElementById("contactMessage");
  const errEl = document.getElementById("contactFormError");
  const successBox = document.getElementById("contactSuccessBox");
  const fallbackGmailBtn = document.getElementById("fallbackGmailBtn");
  const fallbackWaBtn = document.getElementById("fallbackWaBtn");
  const fallbackMailtoBtn = document.getElementById("fallbackMailtoBtn");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    errEl.classList.remove("visible");
    errEl.textContent = "";

    const name = nameInput.value.trim();
    const senderGmail = gmailInput.value.trim();
    const message = msgInput.value.trim();

    if (!name) {
      errEl.textContent = "Silakan masukkan nama Anda.";
      errEl.classList.add("visible");
      nameInput.focus();
      return;
    }

    if (!senderGmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderGmail)) {
      errEl.textContent = "Silakan masukkan alamat Gmail / email yang valid.";
      errEl.classList.add("visible");
      gmailInput.focus();
      return;
    }

    if (!message) {
      errEl.textContent = "Silakan tulis pesan atau ide proyek yang ingin didiskusikan.";
      errEl.classList.add("visible");
      msgInput.focus();
      return;
    }

    const subject = encodeURIComponent(`Diskusi Ide Proyek Bareng dari ${name}`);
    const bodyText = `Halo Muhammad Ilhamsyah,\n\nNama: ${name}\nGmail: ${senderGmail}\n\nIde Proyek / Pesan:\n${message}\n\nDikirim melalui Website Portofolio.`;
    const bodyEncoded = encodeURIComponent(bodyText);

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${subject}&body=${bodyEncoded}`;
    const mailtoUrl = `mailto:${profile.email}?subject=${subject}&body=${bodyEncoded}`;
    const waUrl = `${profile.whatsappUrl}?text=${bodyEncoded}`;

    fallbackGmailBtn.href = gmailUrl;
    fallbackWaBtn.href = waUrl;
    fallbackMailtoBtn.href = mailtoUrl;

    successBox.classList.add("visible");
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    showToast("Membuka Gmail untuk mengirim pesan Anda ke Ilhamsyah!");
    form.reset();
  });
}

// ----------------------------------------------------------------------------
// Scroll Reveal Observer
// ----------------------------------------------------------------------------
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}
