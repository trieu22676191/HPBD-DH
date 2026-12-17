(() => {
  const cfg = window.HPBD_CONFIG || {};

  // DOM references
  const introStage = document.getElementById("intro-stage");
  const celebrationStage = document.getElementById("celebration-stage");
  const openGiftBtn = document.getElementById("open-gift-btn");
  const waxSeal = document.getElementById("wax-seal");
  const openCtaPill = document.getElementById("open-cta-pill");
  const introStamp = document.getElementById("intro-stamp");
  const countdownPanel = document.getElementById("countdown-panel");
  const countdownLabel = document.getElementById("countdown-label");
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMinutes = document.getElementById("cd-minutes");
  const cdSeconds = document.getElementById("cd-seconds");
  const backToIntroBtn = document.getElementById("back-to-intro-btn");
  const candlesContainer = document.getElementById("candles-container");
  const cakeArena = document.getElementById("cake-arena");
  const cakeWrapper = document.getElementById("cake-wrapper");
  const cakeHint = document.getElementById("cake-hint");
  const blowCandlesBtn = document.getElementById("blow-candles-btn");
  const relightBtn = document.getElementById("relight-btn");
  const letterBody = document.getElementById("letter-body");
  const letterSignature = document.getElementById("letter-signature");
  const replayTypingBtn = document.getElementById("replay-typing-btn");
  const drawWishBtn = document.getElementById("draw-wish-btn");
  const wishEmoji = document.getElementById("wish-emoji");
  const wishText = document.getElementById("wish-text");
  const viewWishesBtn = document.getElementById("view-wishes-btn");
  const wishCountEl = document.getElementById("wish-count");
  const toggleGuestFormBtn = document.getElementById("toggle-guest-form-btn");
  const guestbookCoupon = document.getElementById("guestbook-coupon");
  const guestWishForm = document.getElementById("guest-wish-form");
  const guestNameInput = document.getElementById("guest-name");
  const guestMessageInput = document.getElementById("guest-message");
  const submitWishBtn = document.getElementById("submit-wish-btn");
  const guestFormStatus = document.getElementById("guest-form-status");
  const readerWishesSection = document.getElementById("reader-wishes-section");
  const readerWishesGrid = document.getElementById("reader-wishes-grid");
  const wishesTotalBadge = document.getElementById("wishes-total-badge");
  const memoriesGrid = document.getElementById("memories-grid");
  const memoryModal = document.getElementById("memory-modal");
  const memoryModalBackdrop = document.getElementById("memory-modal-backdrop");
  const memoryModalClose = document.getElementById("memory-modal-close");
  const memoryModalMedia = document.getElementById("memory-modal-media");
  const memoryModalTag = document.getElementById("memory-modal-tag");
  const memoryModalTitle = document.getElementById("memory-modal-title");
  const memoryModalDesc = document.getElementById("memory-modal-desc");
  const memoryModalPrev = document.getElementById("memory-modal-prev");
  const memoryModalNext = document.getElementById("memory-modal-next");
  const memoryModalCounter = document.getElementById("memory-modal-counter");
  const balloonLayer = document.getElementById("balloon-layer");
  const toastEl = document.getElementById("toast");
  const canvas = document.getElementById("fx-canvas");
  const ctx = canvas.getContext("2d");

  let loveCount = 0;
  let wishIndex = -1;
  let candlesOut = false;
  let typingToken = 0;
  let balloonInterval = null;
  let confettiInterval = null;
  let toastTimeout = null;
  let countdownInterval = null;
  let wasLocked = false;
  let lockedClickCount = 0;
  let activeMemoryIndex = 0;
  const unlockTimestamp = cfg.unlockDate ? Date.parse(cfg.unlockDate) : 0;

  function isPreviewMode() {
    if (!cfg.previewKey) return false;
    const params = new URLSearchParams(window.location.search);
    return params.get("preview") === cfg.previewKey;
  }

  function isUnlocked() {
    return (
      cfg.lockEnabled === false ||
      isPreviewMode() ||
      !unlockTimestamp ||
      Number.isNaN(unlockTimestamp) ||
      Date.now() >= unlockTimestamp
    );
  }

  function pad2(num) {
    return String(Math.max(0, num)).padStart(2, "0");
  }

  function updateLockAndCountdown() {
    const dateText = cfg.unlockDateDisplay || "19/12/2026";
    const preview = isPreviewMode();
    const remaining = unlockTimestamp - Date.now();

    if (cfg.lockEnabled !== false && !preview && unlockTimestamp && !Number.isNaN(unlockTimestamp) && remaining > 0) {
      wasLocked = true;
      const totalSeconds = Math.floor(remaining / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      countdownPanel.hidden = false;
      countdownLabel.textContent = `⏳ Ấn bản phát hành lúc 00:00 ngày ${dateText}:`;
      cdDays.textContent = pad2(days);
      cdHours.textContent = pad2(hours);
      cdMinutes.textContent = pad2(minutes);
      cdSeconds.textContent = pad2(seconds);

      openGiftBtn.classList.add("is-locked");
      openGiftBtn.setAttribute("aria-disabled", "true");
      waxSeal.textContent = "🔒";
      openCtaPill.textContent = `🔒 Niêm phong đến ${dateText}`;
      if (introStamp) {
        introStamp.textContent = "ẤN BẢN NIÊM PHONG";
        introStamp.classList.remove("is-open");
      }
      return;
    }

    countdownPanel.hidden = true;
    lockedClickCount = 0;
    openGiftBtn.classList.remove("is-locked");
    openGiftBtn.removeAttribute("aria-disabled");
    waxSeal.textContent = "❤";
    openCtaPill.textContent = "📰 Mở đọc ấn bản đặc biệt";
    if (introStamp) {
      introStamp.textContent = preview || cfg.lockEnabled === false ? "CHẾ ĐỘ XEM TRƯỚC" : "ĐÃ PHÁT HÀNH";
      introStamp.classList.add("is-open");
    }

    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }
    if (wasLocked) {
      wasLocked = false;
      launchBurst(window.innerWidth * 0.5, window.innerHeight * 0.35, 60);
      showToast(`🗞️ Đã đến ngày ${dateText}! Ấn bản đặc biệt đã chính thức phát hành!`);
    }
  }

  function startCountdown() {
    updateLockAndCountdown();
    if (!isUnlocked() && !countdownInterval) {
      countdownInterval = setInterval(updateLockAndCountdown, 1000);
    }
  }

  // Helper: safely wrap recipient proper name in stylized calligraphy span
  function renderWithRecipient(el, text, name) {
    if (!el || !text) return;
    if (!name || !text.includes(name)) {
      el.textContent = text;
      return;
    }
    el.textContent = "";
    const parts = text.split(name);
    parts.forEach((part, idx) => {
      if (part) el.appendChild(document.createTextNode(part));
      if (idx < parts.length - 1) {
        const span = document.createElement("span");
        span.className = "recipient-fancy";
        span.textContent = name;
        el.appendChild(span);
      }
    });
  }

  // Apply config content
  function applyConfig() {
    const name = cfg.recipientName || "Diệu Hiền";
    const paperName = cfg.newspaperName || "NHẬT BÁO SINH NHẬT";
    document.title = `${paperName} • ${name} 🗞️`;

    document.querySelectorAll("[data-recipient]").forEach((el) => {
      el.textContent = name;
    });
    document.querySelectorAll("[data-newspaper-name]").forEach((el) => {
      el.textContent = paperName;
    });
    document.querySelectorAll("[data-unlock-date]").forEach((el) => {
      el.textContent = cfg.unlockDateDisplay || "19/12/2026";
    });

    const badge = document.getElementById("top-badge-text");
    if (badge && cfg.topBadge) renderWithRecipient(badge, cfg.topBadge, name);
    const issueLabel = document.getElementById("issue-label");
    if (issueLabel && cfg.issueNumber) issueLabel.textContent = cfg.issueNumber;
    const introIssue = document.getElementById("intro-issue-label");
    if (introIssue && cfg.issueNumber) introIssue.textContent = cfg.issueNumber;
    const dateLabel = document.getElementById("celebration-date-label");
    if (dateLabel && cfg.dateLabel) dateLabel.textContent = cfg.dateLabel;
    const introHeadline = document.getElementById("intro-headline");
    if (introHeadline && cfg.introHeadline) renderWithRecipient(introHeadline, cfg.introHeadline, name);
    const introSub = document.getElementById("intro-subtitle");
    if (introSub && cfg.introSubtitle) renderWithRecipient(introSub, cfg.introSubtitle, name);
    const heroHeadline = document.getElementById("hero-headline");
    if (heroHeadline && cfg.heroHeadline) renderWithRecipient(heroHeadline, cfg.heroHeadline, name);
    const heroLead = document.getElementById("hero-lead");
    if (heroLead && cfg.heroLead) renderWithRecipient(heroLead, cfg.heroLead, name);
    if (letterSignature && cfg.signature) letterSignature.textContent = cfg.signature;
  }

  // Toast notification
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 3200);
  }

  // Build 3D number candles ("1" and "9") planted on top of the cake
  function buildCandles() {
    const numeralShapes = [
      {
        digit: "1",
        wickX: "58%",
        arcY: 4,
        arcZ: 8,
        // Bold serif "1" extruded in 3D gold-crimson wax
        depthD: "M21 8 L13 15 L16 19 L22 15 L22 49 L14 49 L14 55 L35 55 L35 49 L28 49 L28 8 Z",
        frontD: "M19 6 L11 13 L14 17 L20 13 L20 47 L12 47 L12 53 L33 53 L33 47 L26 47 L26 6 Z"
      },
      {
        digit: "9",
        wickX: "50%",
        arcY: 4,
        arcZ: 8,
        // Bold rounded "9" extruded in 3D gold-crimson wax
        depthD:
          "M22 8 C13 8 8 14 8 22 C8 30 13 35 20 35 C23 35 26 34 28 32 C27 41 23 47 16 49 L14 49 L14 55 L19 55 C30 53 36 42 36 25 C36 14 31 8 22 8 Z M22 14 C26 14 28 17 28 22 C28 26 26 29 22 29 C18 29 15 26 15 22 C15 17 18 14 22 14 Z",
        frontD:
          "M20 6 C11 6 6 12 6 20 C6 28 11 33 18 33 C21 33 24 32 26 30 C25 39 21 45 14 47 L12 47 L12 53 L17 53 C28 51 34 40 34 23 C34 12 29 6 20 6 Z M20 12 C24 12 26 15 26 20 C26 24 24 27 20 27 C16 27 13 24 13 20 C13 15 16 12 20 12 Z"
      }
    ];

    candlesContainer.innerHTML = "";
    numeralShapes.forEach((item, i) => {
      const candle = document.createElement("div");
      candle.className = "candle candle--num";
      candle.setAttribute("aria-label", `Nến số ${item.digit}`);
      candle.style.setProperty("--arc-y", `${item.arcY}px`);
      candle.style.setProperty("--arc-z", `${item.arcZ}px`);
      candle.style.setProperty("--wick-x", item.wickX);
      candle.style.setProperty("--flicker-speed", `${(1.15 + i * 0.24).toFixed(2)}s`);
      candle.style.setProperty("--flicker-delay", `${(-0.35 * i).toFixed(2)}s`);
      candle.style.setProperty("--halo-speed", `${(0.8 + i * 0.2).toFixed(2)}s`);

      const gradId = `waxGrad-${i}`;
      candle.innerHTML =
        `<svg class="candle-num-svg" viewBox="0 0 42 58" aria-hidden="true">` +
        `<defs><linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">` +
        `<stop offset="0%" stop-color="#fff8dc"/><stop offset="45%" stop-color="#f2c968"/><stop offset="100%" stop-color="#c68628"/>` +
        `</linearGradient></defs>` +
        `<path d="${item.depthD}" fill="#7c191d" stroke="#1e1b18" stroke-width="1.3" stroke-linejoin="round"/>` +
        `<path d="${item.frontD}" fill="url(#${gradId})" stroke="#1e1b18" stroke-width="1.4" stroke-linejoin="round"/>` +
        `</svg>` +
        `<div class="candle-flame-anchor">` +
        `<span class="candle-wick"></span>` +
        `<span class="flame-halo"></span>` +
        `<span class="flame"><span class="flame-core"></span></span>` +
        `<span class="flame-spark"></span>` +
        `<span class="smoke"></span>` +
        `</div>`;
      candlesContainer.appendChild(candle);
    });
  }

  function blowCandles() {
    if (candlesOut) return;
    candlesOut = true;
    cakeWrapper.classList.add("is-blown");
    candlesContainer.querySelectorAll(".candle").forEach((c) => c.classList.add("is-out"));
    cakeHint.textContent = "Điều ước đã được ghi nhận tại tòa soạn ✨ Chúc mừng sinh nhật!";
    blowCandlesBtn.hidden = true;
    relightBtn.hidden = false;
    launchBurst(window.innerWidth * 0.5, window.innerHeight * 0.35, 80);
    launchBurst(window.innerWidth * 0.25, window.innerHeight * 0.3, 45);
    launchBurst(window.innerWidth * 0.75, window.innerHeight * 0.3, 45);
    showToast("🎂 Nến đã tắt! Chúc mọi điều ước của " + (cfg.recipientName || "Diệu Hiền") + " thành hiện thực!");
  }

  function relightCandles() {
    candlesOut = false;
    cakeWrapper.classList.remove("is-blown");
    candlesContainer.querySelectorAll(".candle").forEach((c) => c.classList.remove("is-out"));
    cakeHint.textContent = "Nhắm mắt lại, ước một điều thật đẹp rồi bấm thổi nến nhé!";
    blowCandlesBtn.hidden = false;
    relightBtn.hidden = true;
  }

  // Interactive 3D tilt on cake arena
  if (cakeArena && cakeWrapper) {
    const resetTilt = () => {
      cakeWrapper.style.setProperty("--cake-rx", "0deg");
      cakeWrapper.style.setProperty("--cake-ry", "0deg");
    };
    cakeArena.addEventListener("pointermove", (e) => {
      const rect = cakeArena.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      const rx = (-ny * 9).toFixed(2);
      const ry = (nx * 14).toFixed(2);
      cakeWrapper.style.setProperty("--cake-rx", `${rx}deg`);
      cakeWrapper.style.setProperty("--cake-ry", `${ry}deg`);
    });
    cakeArena.addEventListener("pointerleave", resetTilt);
    cakeArena.addEventListener("pointercancel", resetTilt);
  }

  // Typewriter letter
  async function playLetterTyping() {
    const currentToken = ++typingToken;
    const paragraphs = cfg.letterParagraphs || [];
    letterBody.innerHTML = "";

    for (const text of paragraphs) {
      if (typingToken !== currentToken) return;
      const p = document.createElement("p");
      letterBody.appendChild(p);
      for (let i = 0; i < text.length; i += 1) {
        if (typingToken !== currentToken) return;
        p.textContent += text[i];
        await new Promise((resolve) => setTimeout(resolve, 16));
      }
      renderWithRecipient(p, text, cfg.recipientName || "Diệu Hiền");
    }
  }

  // Random wishes
  function drawRandomWish() {
    const wishes = cfg.randomWishes || [];
    if (!wishes.length) return;
    wishIndex = (wishIndex + 1) % wishes.length;
    const item = wishes[wishIndex];
    wishEmoji.textContent = item.emoji || "🗞️";
    wishText.textContent = item.text;
    launchBurst(window.innerWidth * 0.35, window.innerHeight * 0.65, 28);
  }

  function openMemoryModal(index) {
    const memories = cfg.memories || [];
    if (!memories.length || !memoryModal) return;
    activeMemoryIndex = ((index % memories.length) + memories.length) % memories.length;
    const item = memories[activeMemoryIndex];

    memoryModalMedia.innerHTML = "";
    if (item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.title || "Kỷ niệm";
      memoryModalMedia.appendChild(img);
    } else {
      const emojiBox = document.createElement("div");
      emojiBox.className = "memory-modal-emoji";
      emojiBox.textContent = item.emoji || "🗞️";
      memoryModalMedia.appendChild(emojiBox);
    }

    memoryModalTag.textContent = item.tag || "Kỷ niệm";
    memoryModalTag.style.background = item.accent || "var(--accent-red)";
    memoryModalTitle.textContent = item.title || "";
    memoryModalDesc.textContent = item.detail || item.description || "";
    memoryModalCounter.textContent = `${activeMemoryIndex + 1} / ${memories.length}`;

    memoryModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeMemoryModal() {
    if (!memoryModal || memoryModal.hidden) return;
    memoryModal.hidden = true;
    document.body.style.overflow = "";
  }

  // Render memory cards
  function renderMemories() {
    const memories = cfg.memories || [];
    memoriesGrid.innerHTML = "";
    memories.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "memory-card";
      card.setAttribute("role", "button");
      card.tabIndex = 0;
      card.setAttribute("aria-label", `Xem chi tiết ${item.title || "kỷ niệm"}`);
      if (item.accent) {
        card.style.setProperty("--card-accent", item.accent);
      }

      if (item.image) {
        const img = document.createElement("img");
        img.className = "memory-photo";
        img.src = item.image;
        img.alt = item.title || "Kỷ niệm";
        img.loading = "lazy";
        card.appendChild(img);
      } else {
        const iconBox = document.createElement("div");
        iconBox.className = "memory-icon-box";
        iconBox.setAttribute("aria-hidden", "true");
        iconBox.textContent = item.emoji || "🗞️";
        card.appendChild(iconBox);
      }

      const tag = document.createElement("span");
      tag.className = "memory-tag";
      tag.textContent = item.tag || "Kỷ niệm";

      const title = document.createElement("h3");
      title.textContent = item.title || "";

      const desc = document.createElement("p");
      desc.textContent = item.description || "";

      const more = document.createElement("span");
      more.className = "memory-more";
      more.textContent = "🔍 Bấm xem chi tiết";

      card.append(tag, title, desc, more);
      card.addEventListener("click", () => openMemoryModal(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openMemoryModal(idx);
        }
      });
      memoriesGrid.appendChild(card);
    });
  }

  const STORAGE_KEY = "hpbd_dh_friend_wishes_v1";
  let remoteWishes = [];

  function loadLocalWishes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveLocalWishes(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  function formatWishTime(dateObj) {
    const d = pad2(dateObj.getDate());
    const m = pad2(dateObj.getMonth() + 1);
    const y = dateObj.getFullYear();
    const hh = pad2(dateObj.getHours());
    const mm = pad2(dateObj.getMinutes());
    return `${d}/${m}/${y} • ${hh}:${mm}`;
  }

  function getAllWishes() {
    const preset = Array.isArray(cfg.friendWishes) ? cfg.friendWishes : [];
    const local = cfg.wishesEndpoint ? [] : loadLocalWishes();
    const combined = [...remoteWishes, ...local, ...preset];
    const seen = new Set();
    return combined.filter((w) => {
      if (!w || !w.name || !w.message) return false;
      const key = `${w.name}|${w.message}|${w.date || ""}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function renderReaderWishes() {
    const wishes = getAllWishes();
    if (wishCountEl) wishCountEl.textContent = String(wishes.length);
    if (wishesTotalBadge) wishesTotalBadge.textContent = `${wishes.length} lời chúc`;
    if (!readerWishesGrid) return;

    readerWishesGrid.innerHTML = "";
    if (!wishes.length) {
      const emptyBox = document.createElement("div");
      emptyBox.className = "reader-wishes-empty";

      const msg = document.createElement("p");
      msg.textContent = "Chưa có lời chúc nào từ bạn bè.";

      emptyBox.appendChild(msg);
      readerWishesGrid.appendChild(emptyBox);
      return;
    }

    wishes.forEach((item) => {
      const card = document.createElement("article");
      card.className = "reader-wish-card";

      const meta = document.createElement("div");
      meta.className = "reader-wish-meta";

      const author = document.createElement("span");
      author.className = "reader-wish-author";
      author.textContent = item.name;

      const time = document.createElement("span");
      time.className = "reader-wish-time";
      time.textContent = item.date || "Bạn đọc";

      meta.append(author, time);

      const body = document.createElement("p");
      body.className = "reader-wish-message";
      body.textContent = item.message;

      card.append(meta, body);
      readerWishesGrid.appendChild(card);
    });
  }

  async function fetchRemoteWishes() {
    if (!cfg.wishesEndpoint) return;
    if (wishesTotalBadge) wishesTotalBadge.textContent = "Đang tải...";
    try {
      const sep = cfg.wishesEndpoint.includes("?") ? "&" : "?";
      const res = await fetch(`${cfg.wishesEndpoint}${sep}t=${Date.now()}`, { method: "GET" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data)) {
        remoteWishes = data;
        renderReaderWishes();
      }
    } catch {
      renderReaderWishes();
    }
  }

  // Floating hearts
  function spawnFloatingHeart() {
    loveCount += 1;
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = ["❤️", "🗞️", "💛", "🎉", "✨"][loveCount % 5];
    heart.style.left = `${15 + Math.random() * 70}%`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1650);
  }

  // Balloons in warm vintage newspaper palette
  const balloonColors = [
    "linear-gradient(145deg, #c1494d, #8a1c20)",
    "linear-gradient(145deg, #d8a24a, #a66f1d)",
    "linear-gradient(145deg, #537a8c, #2f5162)",
    "linear-gradient(145deg, #d98268, #ab543b)"
  ];

  function popBalloon(b) {
    const rect = b.getBoundingClientRect();
    launchBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
    b.remove();
    const wishes = cfg.randomWishes || [];
    if (wishes.length) {
      const pick = wishes[Math.floor(Math.random() * wishes.length)];
      showToast(`${pick.emoji} ${pick.text}`);
    }
  }

  function spawnBalloon() {
    if (celebrationStage.hidden) return;
    const b = document.createElement("div");
    b.className = "balloon";
    const duration = 9 + Math.random() * 6;
    b.style.left = `${6 + Math.random() * 88}%`;
    b.style.background = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    b.style.animationDuration = `${duration}s`;
    b.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);

    balloonLayer.appendChild(b);
    setTimeout(() => b.remove(), duration * 1000 + 200);
  }

  // Allow popping visible balloons on tap/click without ever blocking buttons or inputs
  document.addEventListener("click", (e) => {
    if (celebrationStage.hidden) return;
    if (
      e.target.closest(
        "button, a, input, textarea, label, .memory-card, #cake-wrapper, #memory-modal"
      )
    ) {
      return;
    }
    const balloons = balloonLayer.querySelectorAll(".balloon");
    for (let i = balloons.length - 1; i >= 0; i -= 1) {
      const rect = balloons[i].getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        popBalloon(balloons[i]);
        break;
      }
    }
  });

  function startBalloons() {
    if (balloonInterval) return;
    spawnBalloon();
    balloonInterval = setInterval(spawnBalloon, 2100);
  }

  // Synthesized Happy Birthday Melody using Web Audio API
  const melody = [
    [392.0, 0.32], [392.0, 0.22], [440.0, 0.5], [392.0, 0.5], [523.25, 0.5], [493.88, 0.9],
    [392.0, 0.32], [392.0, 0.22], [440.0, 0.5], [392.0, 0.5], [587.33, 0.5], [523.25, 0.9],
    [392.0, 0.32], [392.0, 0.22], [783.99, 0.5], [659.25, 0.5], [523.25, 0.5], [493.88, 0.5], [440.0, 0.85],
    [698.46, 0.32], [698.46, 0.22], [659.25, 0.5], [523.25, 0.5], [587.33, 0.5], [523.25, 1.0]
  ];

  let audioCtx = null;
  let isPlayingMusic = false;
  let melodyTimer = null;
  let noteCursor = 0;

  function playNextNote() {
    if (!isPlayingMusic || !audioCtx) return;
    const [freq, duration] = melody[noteCursor];
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.92);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration);

    noteCursor = (noteCursor + 1) % melody.length;
    melodyTimer = setTimeout(playNextNote, duration * 1000 + (noteCursor === 0 ? 700 : 40));
  }

  function startMusic() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();

    const beginIfRunning = () => {
      if (audioCtx.state === "running" && !isPlayingMusic) {
        isPlayingMusic = true;
        playNextNote();
      }
    };

    if (audioCtx.state === "suspended") {
      audioCtx.resume().then(beginIfRunning).catch(() => {});
    } else {
      beginIfRunning();
    }
  }

  function fireCelebrationConfetti() {
    if (document.hidden || celebrationStage.hidden) return;
    const x = window.innerWidth * (0.2 + Math.random() * 0.6);
    const y = window.innerHeight * (0.18 + Math.random() * 0.32);
    launchBurst(x, y, 64);
  }

  function startAutoConfetti() {
    if (confettiInterval) return;
    confettiInterval = setInterval(fireCelebrationConfetti, 15000);
  }

  // Editorial confetti bursts (transparent canvas over newsprint)
  const particles = [];
  const palette = ["#9b2226", "#b47b2b", "#2b5876", "#1e1b18", "#d98268", "#e9c46a"];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function launchBurst(x, y, count = 48) {
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 1.6 + Math.random() * 5.2;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        alpha: 1,
        decay: 0.015 + Math.random() * 0.012,
        w: 4 + Math.random() * 5,
        h: 3 + Math.random() * 4,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.2,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }
  }

  function renderCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.vx *= 0.985;
      p.rot += p.vRot;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }

    requestAnimationFrame(renderCanvas);
  }

  // Stage transitions & event listeners
  openGiftBtn.addEventListener("click", () => {
    if (!isUnlocked()) {
      lockedClickCount += 1;
      openGiftBtn.classList.remove("is-shaking");
      void openGiftBtn.offsetWidth;
      openGiftBtn.classList.add("is-shaking");
      setTimeout(() => openGiftBtn.classList.remove("is-shaking"), 450);

      let lockedMessage = "Có cố bấm cũng không mở đâu hehe";
      if (lockedClickCount >= 7) {
        lockedMessage = "Chờ thêm xíu điiiii, nổ bây giờ!";
      } else if (lockedClickCount >= 4) {
        lockedMessage = "Lì vậy đã bảo là không mở được rồi";
      }
      showToast(lockedMessage);
      return;
    }

    introStage.hidden = true;
    celebrationStage.hidden = false;
    launchBurst(window.innerWidth * 0.5, window.innerHeight * 0.36, 75);
    startMusic();
    startAutoConfetti();
    startBalloons();
    playLetterTyping();
  });

  backToIntroBtn.addEventListener("click", () => {
    celebrationStage.hidden = true;
    introStage.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  blowCandlesBtn.addEventListener("click", blowCandles);
  cakeWrapper.addEventListener("click", () => {
    if (!candlesOut) blowCandles();
  });
  relightBtn.addEventListener("click", relightCandles);
  replayTypingBtn.addEventListener("click", playLetterTyping);
  drawWishBtn.addEventListener("click", drawRandomWish);
  viewWishesBtn.addEventListener("click", () => {
    spawnFloatingHeart();
    if (!readerWishesSection) return;
    readerWishesSection.scrollIntoView({ behavior: "smooth", block: "start" });
    readerWishesSection.classList.add("is-highlighted");
    setTimeout(() => readerWishesSection.classList.remove("is-highlighted"), 1300);
  });

  if (toggleGuestFormBtn && guestbookCoupon) {
    toggleGuestFormBtn.addEventListener("click", () => {
      const willOpen = guestbookCoupon.hidden;
      guestbookCoupon.hidden = !willOpen;
      toggleGuestFormBtn.setAttribute("aria-expanded", String(willOpen));
      toggleGuestFormBtn.textContent = willOpen
        ? "✖️ Đóng khung gửi lời chúc"
        : "✍️ Viết gì đó gửi đến Hiền";
      if (willOpen) {
        guestbookCoupon.scrollIntoView({ behavior: "smooth", block: "nearest" });
        setTimeout(() => guestNameInput && guestNameInput.focus(), 220);
      }
    });
  }

  if (guestWishForm) {
    guestWishForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = (guestNameInput.value || "").trim();
      const message = (guestMessageInput.value || "").trim();
      if (!name || !message) {
        guestFormStatus.textContent = "Vui lòng nhập đầy đủ tên và lời chúc nhé!";
        guestFormStatus.classList.add("is-error");
        return;
      }

      const newWish = {
        name,
        message,
        date: formatWishTime(new Date())
      };

      submitWishBtn.disabled = true;
      guestFormStatus.classList.remove("is-error");
      guestFormStatus.textContent = "Đang gửi lời chúc về tòa soạn...";

      let savedRemotely = false;
      if (cfg.wishesEndpoint) {
        try {
          const res = await fetch(cfg.wishesEndpoint, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(newWish)
          });
          if (res.ok) {
            savedRemotely = true;
            await fetchRemoteWishes();
          }
        } catch {
          savedRemotely = false;
        }
      } else {
        const existing = loadLocalWishes();
        saveLocalWishes([newWish, ...existing]);
      }

      if (cfg.wishesEndpoint && !savedRemotely) {
        submitWishBtn.disabled = false;
        guestFormStatus.classList.add("is-error");
        guestFormStatus.textContent = "Không gửi được lên máy chủ, bạn thử lại sau ít giây nhé!";
        return;
      }

      guestWishForm.reset();
      submitWishBtn.disabled = false;
      renderReaderWishes();
      guestFormStatus.textContent = "✓ Đã ghi nhận lời chúc! Tòa soạn sẽ hiển thị ở cuối tờ báo.";
      launchBurst(window.innerWidth * 0.5, window.innerHeight * 0.6, 36);
      showToast("💌 Đã gửi lời chúc thành công!");
    });
  }

  ["pointerdown", "keydown", "touchstart"].forEach((evt) => {
    document.addEventListener(evt, startMusic, { passive: true });
  });

  if (memoryModalClose) memoryModalClose.addEventListener("click", closeMemoryModal);
  if (memoryModalBackdrop) memoryModalBackdrop.addEventListener("click", closeMemoryModal);
  if (memoryModalPrev) memoryModalPrev.addEventListener("click", () => openMemoryModal(activeMemoryIndex - 1));
  if (memoryModalNext) memoryModalNext.addEventListener("click", () => openMemoryModal(activeMemoryIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!memoryModal || memoryModal.hidden) return;
    if (e.key === "Escape") closeMemoryModal();
    else if (e.key === "ArrowLeft") openMemoryModal(activeMemoryIndex - 1);
    else if (e.key === "ArrowRight") openMemoryModal(activeMemoryIndex + 1);
  });

  window.addEventListener("resize", resizeCanvas);

  // Init
  applyConfig();
  startCountdown();
  startMusic();
  startAutoConfetti();
  buildCandles();
  renderMemories();
  renderReaderWishes();
  fetchRemoteWishes();
  resizeCanvas();
  requestAnimationFrame(renderCanvas);
})();
