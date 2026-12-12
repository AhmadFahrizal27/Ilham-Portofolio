function initCommentsSystem() {
  const API_URL = "/api/comments";
  const form = document.getElementById("commentForm");
  const nameInput = document.getElementById("commentName");
  const msgInput = document.getElementById("commentMessage");
  const formError = document.getElementById("commentFormError");
  const listEl = document.getElementById("commentsList");
  const countEl = document.getElementById("commentCount");

  if (!form || !listEl || !nameInput || !msgInput) return;

  let comments = [];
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

  function formatCommentTime(isoDate) {
    if (!isoDate) return "Baru saja";
    const d = new Date(isoDate);
    if (Number.isNaN(d.getTime())) return String(isoDate);
    return d.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function renderCommentsList() {
    if (countEl) {
      countEl.textContent = `${comments.length} Komentar`;
    }

    if (!comments.length) {
      listEl.innerHTML =
        '<p style="color:var(--ink-muted);font-size:0.9rem;text-align:center;padding:1.5rem 0;">Belum ada komentar. Jadilah yang pertama menulis!</p>';
      return;
    }

    listEl.innerHTML = comments
      .map((c) => {
        const avatarHtml = `<span>${escapeHTML(getInitials(c.name))}</span>`;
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
                  <span class="comment-time">${escapeHTML(formatCommentTime(c.date || c.time))}</span>
                  ${deleteBtnHtml}
                </div>
              </div>
              <p class="comment-text">${escapeHTML(c.text)}</p>
            </div>
          </div>
        `;
      })
      .join("");
  }

  listEl.addEventListener("click", async (e) => {
    const btn = e.target.closest(".comment-delete-btn");
    if (!btn || !isAdminMode) return;
    const targetId = btn.dataset.commentId;

    if (confirm("Apakah Anda yakin ingin menghapus komentar ini secara permanen dari server?")) {
      try {
        const res = await fetch(API_URL, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: targetId })
        });

        if (res.ok) {
          showToast("Komentar berhasil dihapus dari database server!");
          fetchComments(); 
        } else {
          showToast("Gagal menghapus komentar dari server.");
        }
      } catch (_) {
        showToast("Terjadi gangguan jaringan saat menghapus.");
      }
    }
  });

  async function fetchComments() {
    try {
      const res = await fetch(API_URL, { cache: "no-store" });
      if (!res.ok) throw new Error("Gagal mengambil komentar");
      const data = await res.json();
      if (Array.isArray(data)) {
        comments = data;
        renderCommentsList();
      }
    } catch (_) {
      if (!comments.length) {
        listEl.innerHTML =
          '<p style="color:var(--ink-muted);font-size:0.9rem;text-align:center;padding:1.5rem 0;">Gagal memuat komentar dari server.</p>';
      }
    }
  }

  function censorBadWords(text) {
    const badWords = [
      "anjing", "anjir", "anjg", "babi", "bangsat", "bgst", "bajingan",
      "brengsek", "kampret", "keparat", "kontol", "kntl", "memek", "mmk",
      "ngentot", "entot", "pepek", "perek", "lonte", "pelacur", "tolol",
      "goblok", "gblk", "bodoh", "idiot", "asu", "jancok", "jancuk", "cok",
      "tai", "taek", "setan", "iblis", "sialan", "fuck", "shit", "bitch",
      "asshole", "dick", "pussy", "bastard", "motherfucker", "slut", "whore"
    ];
    let censored = text;
    badWords.forEach(word => {
      const regex = new RegExp(`\\b${word}\\b|${word}`, 'gi');
      censored = censored.replace(regex, '*'.repeat(word.length));
    });
    return censored;
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (formError) formError.textContent = "";

      const name = nameInput.value.trim();
      const rawText = msgInput.value.trim();

      if (!name || !rawText) {
        if (formError) formError.textContent = "Nama dan komentar tidak boleh kosong.";
        return;
      }

      const cleanText = censorBadWords(rawText);

      try {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, text: cleanText })
        });

        if (res.ok) {
          msgInput.value = "";
          showToast("Komentar berhasil dikirim!");
          fetchComments(); 
        } else {
          showToast("Gagal mengirim komentar ke server.");
        }
      } catch (_) {
        showToast("Terjadi gangguan koneksi internet.");
      }
    });
  }

  fetchComments();
  setInterval(fetchComments, 30000); 
}
