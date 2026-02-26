const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
const simplex = new SimplexNoise("fiksni-seed");

let particles = [];
let particleCount = 1500;

let width = 0;
let height = 0;
let dpr = 1;

const mouse = { x: -1000, y: -1000 };

const RADIUS = 150;
const RADIUS_INV = 1 / RADIUS;

let rafId = 0;
let running = true;

class Particle {
  constructor() {
    this.init();
  }

  init() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = 0;
    this.vy = 0;
    this.life = Math.random() * 100 + 100;
    this.prevX = this.x;
    this.prevY = this.y;
  }

  update() {
    this.prevX = this.x;
    this.prevY = this.y;

    const n = simplex.noise2D(this.x * 0.002, this.y * 0.002) * Math.PI * 2;

    let targetVx = Math.cos(n);
    let targetVy = Math.sin(n);

    const dx = this.x - mouse.x;
    const dy = this.y - mouse.y;
    const dist = Math.hypot(dx, dy);

    if (dist < RADIUS) {
      const angle = Math.atan2(dy, dx);
      const force = (RADIUS - dist) * RADIUS_INV;
      targetVx += Math.cos(angle) * force * 5;
      targetVy += Math.sin(angle) * force * 5;
    }

    this.vx += (targetVx - this.vx) * 0.1;
    this.vy += (targetVy - this.vy) * 0.1;

    this.x += this.vx;
    this.y += this.vy;

    this.life--;

    if (
      this.life <= 0 ||
      this.x < 0 || this.x > width ||
      this.y < 0 || this.y > height
    ) {
      this.init();
    }
  }

  draw() {
    ctx.beginPath();
    ctx.moveTo(this.prevX, this.prevY);
    ctx.lineTo(this.x, this.y);
    ctx.stroke();
  }
}

function resize() {
  dpr = Math.min(1.5, window.devicePixelRatio || 1);

  width = window.innerWidth;
  height = window.innerHeight;

  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  particles = [];
  particles.length = particleCount;
  for (let i = 0; i < particleCount; i++) {
    particles[i] = new Particle();
  }

  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, width, height);
}

function animate() {
  if (!running) return;

  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
  ctx.lineWidth = 1.2;

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.update();
    p.draw();
  }

  rafId = requestAnimationFrame(animate);
}

canvas.addEventListener(
  "pointermove",
  (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  },
  { passive: true }
);

window.addEventListener("resize", resize);

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    running = false;
    cancelAnimationFrame(rafId);
  } else {
    running = true;
    rafId = requestAnimationFrame(animate);
  }
});

resize();
animate();