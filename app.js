(() => {
  const cfg = window.HPBD_CONFIG || {};

  // DOM references
  const introStage = document.getElementById("intro-stage");
  const celebrationStage = document.getElementById("celebration-stage");
  const openGiftBtn = document.getElementById("open-gift-btn");
  const waxSeal = document.getElementById("wax-seal");
  const openCtaPill = document.getElementById("open-cta-pill");
  const countdownPanel = document.getElementById("countdown-panel");
  const countdownLabel = document.getElementById("countdown-label");
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMinutes = document.getElementById("cd-minutes");
  const cdSeconds = document.getElementById("cd-seconds");
  const backToIntroBtn = document.getElementById("back-to-intro-btn");
  const candlesContainer = document.getElementById("candles-container");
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
  const sendLoveBtn = document.getElementById("send-love-btn");
  const loveCountEl = document.getElementById("love-count");
  const memoriesGrid = document.getElementById("memories-grid");
  const fireworkBtn = document.getElementById("firework-btn");
  const musicToggle = document.getElementById("music-toggle");
  const musicIcon = document.getElementById("music-icon");
  const musicLabel = document.getElementById("music-label");
  const balloonLayer = document.getElementById("balloon-layer");
  const toastEl = document.getElementById("toast");
  const canvas = document.getElementById("fx-canvas");
  const ctx = canvas.getContext("2d");

  let loveCount = 0;
  let wishIndex = -1;
  let candlesOut = false;
  let typingToken = 0;
  let balloonInterval = null;
  let toastTimeout = null;
  let countdownInterval = null;
  let wasLocked = false;
  const unlockTimestamp = cfg.unlockDate ? Date.parse(cfg.unlockDate) : 0;

  function isUnlocked() {
    return !unlockTimestamp || Number.isNaN(unlockTimestamp) || Date.now() >= unlockTimestamp;
  }

  function pad2(num) {
    return String(Math.max(0, num)).padStart(2, "0");
  }

  function updateLockAndCountdown() {
    const dateText = cfg.unlockDateDisplay || "19/12/2026";
    const remaining = unlockTimestamp - Date.now();

    if (unlockTimestamp && !Number.isNaN(unlockTimestamp) && remaining > 0) {
      wasLocked = true;
      const totalSeconds = Math.floor(remaining / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      countdownPanel.hidden = false;
      countdownLabel.textContent = `⏳ Thiệp sẽ mở khóa vào ${dateText}:`;
      cdDays.textContent = pad2(days);
      cdHours.textContent = pad2(hours);
      cdMinutes.textContent = pad2(minutes);
      cdSeconds.textContent = pad2(seconds);

      openGiftBtn.classList.add("is-locked");
      openGiftBtn.setAttribute("aria-disabled", "true");
      waxSeal.textContent = "🔒";
      openCtaPill.textContent = `🔒 Mở khóa ngày ${dateText}`;
      return;
    }

    countdownPanel.hidden = true;
    openGiftBtn.classList.remove("is-locked");
    openGiftBtn.removeAttribute("aria-disabled");
    waxSeal.textContent = "❤";
    openCtaPill.textContent = "Chạm để mở quà 🎁";

    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }
    if (wasLocked) {
      wasLocked = false;
      launchBurst(window.innerWidth * 0.5, window.innerHeight * 0.35, 60);
      showToast(`🎉 Đã đến ngày ${dateText}! Bạn có thể mở thiệp ngay bây giờ!`);
    }
  }

  function startCountdown() {
    updateLockAndCountdown();
    if (!isUnlocked() && !countdownInterval) {
      countdownInterval = setInterval(updateLockAndCountdown, 1000);
    }
  }

  // Apply config content
  function applyConfig() {
    const name = cfg.recipientName || "DH";
    document.title = `Happy Birthday ${name} 🎂`;
    document.querySelectorAll("[data-recipient]").forEach((el) => {
      el.textContent = name;
    });
    const badge = document.getElementById("top-badge-text");
    if (badge && cfg.topBadge) badge.textContent = cfg.topBadge;
    const dateLabel = document.getElementById("celebration-date-label");
    if (dateLabel && cfg.dateLabel) dateLabel.textContent = cfg.dateLabel;
    const introSub = document.getElementById("intro-subtitle");
    if (introSub && cfg.introSubtitle) introSub.textContent = cfg.introSubtitle;
    const heroLead = document.getElementById("hero-lead");
    if (heroLead && cfg.heroLead) heroLead.textContent = cfg.heroLead;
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

  // Build candles
  function buildCandles() {
    const count = Math.max(1, Math.min(9, cfg.candleCount || 5));
    candlesContainer.innerHTML = "";
    for (let i = 0; i < count; i += 1) {
      const candle = document.createElement("div");
      candle.className = "candle";
      candle.innerHTML = '<span class="flame"></span><span class="smoke"></span>';
      candlesContainer.appendChild(candle);
    }
  }

  function blowCandles() {
    if (candlesOut) return;
    candlesOut = true;
    candlesContainer.querySelectorAll(".candle").forEach((c) => c.classList.add("is-out"));
    cakeHint.textContent = "Điều ước đã được gửi lên bầu trời ✨ Chúc mừng sinh nhật!";
    blowCandlesBtn.hidden = true;
    relightBtn.hidden = false;
    launchBurst(window.innerWidth * 0.5, window.innerHeight * 0.35, 80);
    launchBurst(window.innerWidth * 0.25, window.innerHeight * 0.3, 45);
    launchBurst(window.innerWidth * 0.75, window.innerHeight * 0.3, 45);
    showToast("🎂 Nến đã tắt! Chúc mọi điều ước của " + (cfg.recipientName || "DH") + " thành hiện thực!");
  }

  function relightCandles() {
    candlesOut = false;
    candlesContainer.querySelectorAll(".candle").forEach((c) => c.classList.remove("is-out"));
    cakeHint.textContent = "Nhắm mắt lại, ước một điều thật đẹp rồi bấm thổi nến nhé!";
    blowCandlesBtn.hidden = false;
    relightBtn.hidden = true;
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
        await new Promise((resolve) => setTimeout(resolve, 18));
      }
    }
  }

  // Random wishes
  function drawRandomWish() {
    const wishes = cfg.randomWishes || [];
    if (!wishes.length) return;
    wishIndex = (wishIndex + 1) % wishes.length;
    const item = wishes[wishIndex];
    wishEmoji.textContent = item.emoji || "✨";
    wishText.textContent = item.text;
    launchBurst(window.innerWidth * 0.68, window.innerHeight * 0.55, 28);
  }

  // Render memory cards
  function renderMemories() {
    const memories = cfg.memories || [];
    memoriesGrid.innerHTML = "";
    memories.forEach((item) => {
      const card = document.createElement("article");
      card.className = "memory-card";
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
        iconBox.textContent = item.emoji || "🎉";
        card.appendChild(iconBox);
      }

      const tag = document.createElement("span");
      tag.className = "memory-tag";
      tag.textContent = item.tag || "Kỷ niệm";

      const title = document.createElement("h3");
      title.textContent = item.title || "";

      const desc = document.createElement("p");
      desc.textContent = item.description || "";

      card.append(tag, title, desc);
      memoriesGrid.appendChild(card);
    });
  }

  // Floating hearts
  function spawnFloatingHeart() {
    loveCount += 1;
    loveCountEl.textContent = String(loveCount);
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = ["❤️", "💖", "💛", "🎉", "✨"][loveCount % 5];
    heart.style.left = `${15 + Math.random() * 70}%`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1650);
  }

  // Balloons
  const balloonColors = [
    "linear-gradient(145deg, #ff85b3, #e64980)",
    "linear-gradient(145deg, #ffe066, #f59f00)",
    "linear-gradient(145deg, #64dfdf, #2ec4b6)",
    "linear-gradient(145deg, #b197fc, #7950f2)"
  ];

  function spawnBalloon() {
    if (celebrationStage.hidden) return;
    const b = document.createElement("div");
    b.className = "balloon";
    const duration = 9 + Math.random() * 6;
    b.style.left = `${6 + Math.random() * 88}%`;
    b.style.background = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    b.style.animationDuration = `${duration}s`;
    b.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);

    b.addEventListener("click", (e) => {
      const rect = b.getBoundingClientRect();
      launchBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
      b.remove();
      const wishes = cfg.randomWishes || [];
      if (wishes.length) {
        const pick = wishes[Math.floor(Math.random() * wishes.length)];
        showToast(`${pick.emoji} ${pick.text}`);
      }
      e.stopPropagation();
    });

    balloonLayer.appendChild(b);
    setTimeout(() => b.remove(), duration * 1000 + 200);
  }

  function startBalloons() {
    if (balloonInterval) return;
    spawnBalloon();
    balloonInterval = setInterval(spawnBalloon, 1900);
  }

  // Synthesized Happy Birthday Melody using Web Audio API (works offline without external audio files)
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
    if (audioCtx.state === "suspended") audioCtx.resume();
    if (isPlayingMusic) return;

    isPlayingMusic = true;
    musicIcon.textContent = "🔊";
    musicLabel.textContent = "Đang phát";
    musicToggle.classList.add("is-active");
    playNextNote();
  }

  function stopMusic() {
    isPlayingMusic = false;
    clearTimeout(melodyTimer);
    musicIcon.textContent = "🔇";
    musicLabel.textContent = "Nhạc nền";
    musicToggle.classList.remove("is-active");
  }

  // Canvas fireworks & stars
  const stars = Array.from({ length: 65 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.6 + Math.random() * 1.6,
    phase: Math.random() * Math.PI * 2
  }));
  const particles = [];
  const palette = ["#ff6b9d", "#ffd166", "#64dfdf", "#b197fc", "#ffffff", "#ff9f1c"];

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
        decay: 0.014 + Math.random() * 0.012,
        size: 2 + Math.random() * 2.8,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }
  }

  function renderCanvas(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Twinkling stars
    stars.forEach((s) => {
      const opacity = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(time * 0.002 + s.phase));
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Firework particles
    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06;
      p.vx *= 0.985;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(renderCanvas);
  }

  // Stage transitions & event listeners
  openGiftBtn.addEventListener("click", () => {
    if (!isUnlocked()) {
      openGiftBtn.classList.remove("is-shaking");
      void openGiftBtn.offsetWidth;
      openGiftBtn.classList.add("is-shaking");
      setTimeout(() => openGiftBtn.classList.remove("is-shaking"), 450);
      const dateText = cfg.unlockDateDisplay || "19/12/2026";
      showToast(`🔒 Thiệp đang khóa! Hẹn mở vào ngày ${dateText} nhé ✨`);
      return;
    }

    introStage.hidden = true;
    celebrationStage.hidden = false;
    launchBurst(window.innerWidth * 0.5, window.innerHeight * 0.36, 75);
    startMusic();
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
  sendLoveBtn.addEventListener("click", spawnFloatingHeart);

  fireworkBtn.addEventListener("click", () => {
    const x = window.innerWidth * (0.2 + Math.random() * 0.6);
    const y = window.innerHeight * (0.2 + Math.random() * 0.35);
    launchBurst(x, y, 64);
  });

  musicToggle.addEventListener("click", () => {
    if (isPlayingMusic) stopMusic();
    else startMusic();
  });

  window.addEventListener("resize", resizeCanvas);

  // Init
  applyConfig();
  startCountdown();
  buildCandles();
  renderMemories();
  resizeCanvas();
  requestAnimationFrame(renderCanvas);
})();
