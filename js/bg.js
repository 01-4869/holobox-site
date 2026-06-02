/**
 * holoIGNITE – Background Canvas
 * デジタル粒子 + ネオンライン + グリッド
 */

(function () {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, raf;
  const ORANGE  = '#ff6a00';
  const CYAN    = '#00e5ff';
  const MAGENTA = '#d400ff';

  /* ── resize ── */
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', () => { resize(); initElements(); });
  resize();

  /* ── Grid ── */
  function drawGrid() {
    ctx.save();
    ctx.strokeStyle = 'rgba(0,229,255,0.04)';
    ctx.lineWidth   = 1;
    const step = 60;
    for (let x = 0; x < W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* ── Particles ── */
  const PARTICLE_COUNT = 90;
  const particles = [];

  function createParticle() {
    const palette = [ORANGE, CYAN, '#ffffff'];
    return {
      x:     Math.random() * W,
      y:     Math.random() * H,
      r:     Math.random() * 1.8 + 0.3,
      vx:    (Math.random() - 0.5) * 0.3,
      vy:    -(Math.random() * 0.4 + 0.1),
      alpha: Math.random() * 0.5 + 0.2,
      color: palette[Math.floor(Math.random() * palette.length)],
      life:  Math.random() * 300 + 200,
      age:   0,
    };
  }

  function initParticles() {
    particles.length = 0;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = createParticle();
      p.age = Math.random() * p.life; // stagger
      particles.push(p);
    }
  }

  function drawParticles() {
    particles.forEach(p => {
      p.age++;
      if (p.age > p.life) {
        Object.assign(p, createParticle());
        p.age = 0;
      }
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0)  p.x = W;
      if (p.x > W)  p.x = 0;
      if (p.y < 0)  p.y = H;

      const t = p.age / p.life;
      const fadeAlpha = t < 0.1 ? t * 10 : t > 0.85 ? (1 - t) / 0.15 : 1;
      ctx.save();
      ctx.globalAlpha = p.alpha * fadeAlpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.restore();
    });
  }

  /* ── Light Lines ── */
  const LINES = [];
  const LINE_COUNT = 10;

  function createLine() {
    const isOrange = Math.random() > 0.5;
    const horizontal = Math.random() > 0.5;
    const color = isOrange ? ORANGE : CYAN;
    const len   = Math.random() * 200 + 80;
    const speed = Math.random() * 0.5 + 0.2;

    if (horizontal) {
      return {
        type: 'h',
        x:    Math.random() * W,
        y:    Math.random() * H,
        len, speed, color,
        alpha: Math.random() * 0.12 + 0.04,
        life:  Math.random() * 400 + 200,
        age:   0,
      };
    } else {
      return {
        type: 'v',
        x:    Math.random() * W,
        y:    Math.random() * H,
        len, speed, color,
        alpha: Math.random() * 0.12 + 0.04,
        life:  Math.random() * 400 + 200,
        age:   0,
      };
    }
  }

  function initLines() {
    LINES.length = 0;
    for (let i = 0; i < LINE_COUNT; i++) {
      const l = createLine();
      l.age = Math.random() * l.life;
      LINES.push(l);
    }
  }

  function drawLines() {
    LINES.forEach(l => {
      l.age++;
      if (l.age > l.life) { Object.assign(l, createLine()); l.age = 0; }

      const t     = l.age / l.life;
      const fade  = t < 0.15 ? t / 0.15 : t > 0.85 ? (1 - t) / 0.15 : 1;

      ctx.save();
      ctx.globalAlpha = l.alpha * fade;

      let grad;
      if (l.type === 'h') {
        l.x += l.speed;
        if (l.x > W + l.len) l.x = -l.len;
        grad = ctx.createLinearGradient(l.x, l.y, l.x + l.len, l.y);
      } else {
        l.y += l.speed * 0.7;
        if (l.y > H + l.len) l.y = -l.len;
        grad = ctx.createLinearGradient(l.x, l.y, l.x, l.y + l.len);
      }

      grad.addColorStop(0,   'transparent');
      grad.addColorStop(0.5, l.color);
      grad.addColorStop(1,   'transparent');

      ctx.strokeStyle = grad;
      ctx.lineWidth   = Math.random() * 0.8 + 0.4;
      ctx.beginPath();
      if (l.type === 'h') {
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.x + l.len, l.y);
      } else {
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.x, l.y + l.len);
      }
      ctx.stroke();
      ctx.restore();
    });
  }

  /* ── Circuit dots ── */
  const CIRCUIT_NODES = [];

  function initCircuit() {
    CIRCUIT_NODES.length = 0;
    const count = Math.floor(W / 180);
    for (let i = 0; i < count; i++) {
      CIRCUIT_NODES.push({
        x:     Math.random() * W,
        y:     Math.random() * H,
        pulse: Math.random() * Math.PI * 2,
      });
    }
  }

  function drawCircuit(t) {
    CIRCUIT_NODES.forEach(n => {
      n.pulse += 0.015;
      const alpha = (Math.sin(n.pulse) * 0.5 + 0.5) * 0.3;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = CYAN;
      ctx.fill();
      ctx.restore();
    });
  }

  /* ── Init ── */
  function initElements() {
    initParticles();
    initLines();
    initCircuit();
  }
  initElements();

  /* ── Animate ── */
  let frame = 0;
  function animate() {
    frame++;
    ctx.clearRect(0, 0, W, H);

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0,   '#050a14');
    bgGrad.addColorStop(0.5, '#060d1a');
    bgGrad.addColorStop(1,   '#050a14');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    drawGrid();
    drawLines();
    drawCircuit(frame);
    drawParticles();

    raf = requestAnimationFrame(animate);
  }
  animate();
})();
