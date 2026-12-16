
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("open");
    menuToggle.textContent = navigation.classList.contains("open") ? "×" : "☰";
  });

  document.querySelectorAll("#navigation a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.textContent = "☰";
    });
  });
}

// Footer year
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Scroll progress
const progress = document.getElementById("scrollProgress");

function updateProgress() {
  if (!progress) return;

  const total = document.documentElement.scrollHeight - window.innerHeight;
  const percent = total > 0 ? (window.scrollY / total) * 100 : 0;

  progress.style.width = percent + "%";
}

window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Scroll reveal
const revealElements = document.querySelectorAll(".reveal");

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach(element => element.classList.add("visible"));
} else {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => revealObserver.observe(element));
}

// Text fill animation
const textFill = document.querySelector(".text-fill");

if (textFill && "IntersectionObserver" in window && !reduceMotion) {
  const textObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      textFill.classList.add("filled");
      textObserver.disconnect();
    }
  }, { threshold: 0.5 });

  textObserver.observe(textFill);
} else if (textFill) {
  textFill.classList.add("filled");
}

// Horizontal portfolio controls
const track = document.getElementById("workTrack");
const next = document.getElementById("workNext");
const prev = document.getElementById("workPrev");

function movePortfolio(direction) {
  if (!track) return;

  const card = track.querySelector(".work-card");
  if (!card) return;

  const gap = parseFloat(getComputedStyle(track).gap) || 0;
  const distance = card.getBoundingClientRect().width + gap;

  track.scrollBy({
    left: direction * distance,
    behavior: reduceMotion ? "auto" : "smooth"
  });
}

if (next) next.addEventListener("click", () => movePortfolio(1));
if (prev) prev.addEventListener("click", () => movePortfolio(-1));

// Mouse drag for desktop
if (track) {
  let isDragging = false;
  let startX = 0;
  let initialScroll = 0;

  track.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    isDragging = true;
    startX = event.clientX;
    initialScroll = track.scrollLeft;
    track.classList.add("dragging");
    track.setPointerCapture(event.pointerId);
  });

  track.addEventListener("pointermove", event => {
    if (!isDragging) return;
    track.scrollLeft = initialScroll - (event.clientX - startX);
  });

  function stopDragging() {
    isDragging = false;
    track.classList.remove("dragging");
  }

  track.addEventListener("pointerup", stopDragging);
  track.addEventListener("pointercancel", stopDragging);
  track.addEventListener("lostpointercapture", stopDragging);
}

// Lightweight hero particle animation
const canvas = document.getElementById("particleCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;

let particles = [];
let canvasWidth = 0;
let canvasHeight = 0;
let animationFrame = null;

function resizeCanvas() {
  if (!canvas || !ctx) return;

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

  canvasWidth = rect.width;
  canvasHeight = rect.height;

  canvas.width = canvasWidth * dpr;
  canvas.height = canvasHeight * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const count = window.innerWidth < 650 ? 22 : 48;

  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    size: Math.random() * 2 + 0.5,
    speed: Math.random() * 0.22 + 0.06,
    phase: Math.random() * Math.PI * 2
  }));
}

function drawParticles() {
  if (!ctx) return;

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  particles.forEach(p => {
    p.y -= p.speed;
    p.phase += 0.008;
    p.x += Math.sin(p.phase) * 0.12;

    if (p.y < -5) {
      p.y = canvasHeight + 5;
      p.x = Math.random() * canvasWidth;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(231,211,174,0.65)";
    ctx.fill();
  });

  animationFrame = requestAnimationFrame(drawParticles);
}

if (!reduceMotion && canvas && ctx) {
  resizeCanvas();
  drawParticles();

  window.addEventListener("resize", () => {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    resizeCanvas();
    drawParticles();
  });
} else if (canvas) {
  canvas.style.display = "none";
}

// Pause animation when browser tab is hidden
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = null;
  } else if (!reduceMotion && canvas && ctx && !animationFrame) {
    drawParticles();
  }
});
