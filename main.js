/* ============================================
   CRYPTOLAND — Main JavaScript
   ============================================ */

'use strict';

// ── Navbar scroll effect ──────────────────────
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ── Mobile nav toggle ─────────────────────────
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');
navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  spans[0].style.transform = navLinks.classList.contains('open')
    ? 'rotate(45deg) translate(5px,5px)' : '';
  spans[1].style.opacity = navLinks.classList.contains('open') ? '0' : '1';
  spans[2].style.transform = navLinks.classList.contains('open')
    ? 'rotate(-45deg) translate(5px,-5px)' : '';
});

// ── Intersection Observer (fade-up) ──────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ── Portfolio Chart (Canvas) ──────────────────
function drawPortfolioChart() {
  const canvas = document.getElementById('portfolio-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;

  // Resize for HiDPI
  const rect = canvas.getBoundingClientRect();
  canvas.width  = rect.width  * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
  const W = rect.width, H = rect.height;

  const points = [12, 18, 14, 22, 19, 28, 24, 32, 27, 38, 33, 45, 40, 52, 58];
  const minP = Math.min(...points), maxP = Math.max(...points);
  const xs = points.map((_, i) => (i / (points.length - 1)) * W);
  const ys = points.map(p => H - ((p - minP) / (maxP - minP)) * (H * 0.8) - H * 0.1);

  // Gradient fill
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, 'rgba(0,230,118,0.25)');
  grad.addColorStop(1, 'rgba(0,230,118,0)');

  ctx.beginPath();
  ctx.moveTo(xs[0], ys[0]);
  for (let i = 1; i < xs.length; i++) {
    const cpX = (xs[i-1] + xs[i]) / 2;
    ctx.bezierCurveTo(cpX, ys[i-1], cpX, ys[i], xs[i], ys[i]);
  }
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
  ctx.fillStyle = grad; ctx.fill();

  // Line
  ctx.beginPath();
  ctx.moveTo(xs[0], ys[0]);
  for (let i = 1; i < xs.length; i++) {
    const cpX = (xs[i-1] + xs[i]) / 2;
    ctx.bezierCurveTo(cpX, ys[i-1], cpX, ys[i], xs[i], ys[i]);
  }
  ctx.strokeStyle = '#00E676'; ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round'; ctx.stroke();

  // End dot
  const lastX = xs[xs.length-1], lastY = ys[ys.length-1];
  ctx.beginPath(); ctx.arc(lastX, lastY, 4, 0, Math.PI*2);
  ctx.fillStyle = '#00E676'; ctx.fill();
  ctx.beginPath(); ctx.arc(lastX, lastY, 7, 0, Math.PI*2);
  ctx.fillStyle = 'rgba(0,230,118,0.25)'; ctx.fill();
}
drawPortfolioChart();
window.addEventListener('resize', drawPortfolioChart);

// ── Mini Wallet Chart (SVG path) ──────────────
function buildMiniChart() {
  const svg = document.getElementById('mini-chart');
  if (!svg) return;
  const W = svg.clientWidth || 340, H = 60;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const pts = [30, 22, 28, 18, 25, 15, 20, 12, 18, 8, 14, 5, 10, 3];
  const minP = Math.min(...pts), maxP = Math.max(...pts);
  const xs = pts.map((_, i) => (i / (pts.length - 1)) * W);
  const ys = pts.map(p => H - ((p - minP) / (maxP - minP)) * (H * 0.8) - H * 0.1);

  let d = `M${xs[0]},${ys[0]}`;
  for (let i = 1; i < xs.length; i++) {
    const cpX = (xs[i-1]+xs[i])/2;
    d += ` C${cpX},${ys[i-1]} ${cpX},${ys[i]} ${xs[i]},${ys[i]}`;
  }

  // Fill
  const fill = document.createElementNS('http://www.w3.org/2000/svg','path');
  fill.setAttribute('d', d + ` L${xs[xs.length-1]},${H} L0,${H} Z`);
  fill.setAttribute('fill', 'url(#chartGrad)'); fill.setAttribute('opacity','1');

  // Line
  const line = document.createElementNS('http://www.w3.org/2000/svg','path');
  line.setAttribute('d', d); line.setAttribute('fill','none');
  line.setAttribute('stroke','#00E676'); line.setAttribute('stroke-width','2');

  // Gradient
  const defs = document.createElementNS('http://www.w3.org/2000/svg','defs');
  const grad = document.createElementNS('http://www.w3.org/2000/svg','linearGradient');
  grad.setAttribute('id','chartGrad'); grad.setAttribute('x1','0'); grad.setAttribute('y1','0');
  grad.setAttribute('x2','0'); grad.setAttribute('y2','1');
  const s1 = document.createElementNS('http://www.w3.org/2000/svg','stop');
  s1.setAttribute('offset','0%'); s1.setAttribute('stop-color','#00E676'); s1.setAttribute('stop-opacity','0.2');
  const s2 = document.createElementNS('http://www.w3.org/2000/svg','stop');
  s2.setAttribute('offset','100%'); s2.setAttribute('stop-color','#00E676'); s2.setAttribute('stop-opacity','0');
  grad.appendChild(s1); grad.appendChild(s2); defs.appendChild(grad);

  svg.innerHTML = ''; svg.appendChild(defs); svg.appendChild(fill); svg.appendChild(line);
}
buildMiniChart();

// ── Mini chart tab switching ──────────────────
document.querySelectorAll('.wc-chart-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.wc-chart-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    buildMiniChart(); // regenerate with slight randomness
  });
});

// ── Animated counters ─────────────────────────
function animateCounter(el, target, prefix = '', suffix = '') {
  let start = 0;
  const duration = 1800;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = Math.floor(eased * target);
    el.textContent = prefix + val.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.counted) {
      e.target.dataset.counted = '1';
      const { target, prefix = '', suffix = '' } = e.target.dataset;
      animateCounter(e.target, parseInt(target), prefix, suffix);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(el => statsObserver.observe(el));

// ── Live price simulation ─────────────────────
const prices = {
  BTC:  { price: 65421, change: 2.1  },
  ETH:  { price: 3182,  change: 4.6  },
  SOL:  { price: 142.80, change: 7.2 },
  BNB:  { price: 411.20, change: -0.8},
  ADA:  { price: 0.4821, change: 1.9 },
  AVAX: { price: 38.92,  change: 3.4 },
  MATIC:{ price: 0.892,  change: 5.1 },
};

function updateTicker() {
  Object.entries(prices).forEach(([sym, data]) => {
    const delta = (Math.random() - 0.49) * 0.001;
    data.price  *= (1 + delta);
    data.change += (Math.random() - 0.5) * 0.05;

    document.querySelectorAll(`.ticker-item[data-sym="${sym}"]`).forEach(item => {
      const priceEl  = item.querySelector('.ticker-price');
      const changeEl = item.querySelector('.ticker-chg');
      if (!priceEl || !changeEl) return;
      const fmt = data.price >= 100
        ? data.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : data.price.toFixed(4);
      priceEl.textContent = `$${fmt}`;
      const up = data.change >= 0;
      changeEl.textContent = `${up ? '▲' : '▼'} ${Math.abs(data.change).toFixed(2)}%`;
      changeEl.className = `ticker-chg ${up ? 'up' : 'down'}`;
    });
  });
}
setInterval(updateTicker, 2500);

// ── Smooth active nav link ────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55%' });
sections.forEach(s => navObserver.observe(s));
