const btn = document.getElementById("btn");

function spawnMatcha(x, y) {
  const el = document.createElement("div");
  el.className = "pop-pop";

  const items = ["🍵", "🌿", "✨"];
  el.textContent = items[Math.floor(Math.random() * items.length)];

  el.style.left = `${x}px`;
  el.style.top = `${y}px`;

  const dx = (Math.random() - 0.5) * 40;
  el.animate(
    [
      { transform: "translate(-50%, -50%) scale(0.7)", opacity: 0 },
      { transform: "translate(-50%, -60px) scale(1.1)", opacity: 1 },
      {
        transform: `translate(calc(-50% + ${dx}px), -110px) scale(1.35)`,
        opacity: 0,
      },
    ],
    { duration: 900, easing: "ease-out", fill: "forwards" }
  );

  document.body.appendChild(el);
  setTimeout(() => el.remove(), 950);
}

function spawnBigMatcha() {
  const el = document.createElement("div");
  el.className = "matcha-fall";
  el.textContent = "🍵";

  // random position anywhere on screen
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;

  // big-ish random sizes
  const size = 46 + Math.random() * 64; // 46px to 110px
  el.style.fontSize = `${size}px`;

  // weird angles + drift
  const rot = `${-50 + Math.random() * 100}deg`; // -50..+50
  const dx = `${-80 + Math.random() * 160}px`;   // drift left/right

  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.setProperty("--rot", rot);
  el.style.setProperty("--dx", dx);

  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1250);
}

function startMatchaBurst(durationMs = 3000) {
  const start = performance.now();

  // spawn rate: ~10-14 per second
  const interval = setInterval(() => {
    const now = performance.now();
    if (now - start > durationMs) {
      clearInterval(interval);
      return;
    }

    // spawn 1–2 at a time for randomness
    spawnBigMatcha();
    if (Math.random() < 0.45) spawnBigMatcha();
  }, 90);
}

btn.addEventListener("click", () => {
  // Big center pop
  const big = document.createElement("div");
  big.className = "matcha-pop";
  big.textContent = "🍵";
  document.body.appendChild(big);
  setTimeout(() => big.remove(), 950);

  // Burst from button (small particles)
  const r = btn.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;

  for (let i = 0; i < 10; i++) {
    setTimeout(
      () => spawnMatcha(cx + (Math.random() - 0.5) * 120, cy),
      i * 40
    );
  }

  // NEW: screen-wide matcha burst for 3 seconds
  startMatchaBurst(3000);
});

// optional: click anywhere for a small pop (keep or remove)
document.addEventListener("click", (e) => {
  if (e.target === btn) return;
  spawnMatcha(e.clientX, e.clientY);
});

