/* =============================================
   LO SHU INSIGHT — script.js
   Pure JS · No frameworks
   ============================================= */

'use strict';

/* =============================================
   1. CONSTANTS & DATA
   ============================================= */

/** Lo Shu grid position map: number → [row, col] (0-indexed) */
const GRID_POSITIONS = {
  4: [0,0], 9: [0,1], 2: [0,2],
  3: [1,0], 5: [1,1], 7: [1,2],
  8: [2,0], 1: [2,1], 6: [2,2]
};
/** Reading order: top-left to bottom-right */
const GRID_LAYOUT = [4, 9, 2, 3, 5, 7, 8, 1, 6];

/** Plane assignments */
const PLANES = {
  mental:    [4, 9, 2],
  emotional: [3, 5, 7],
  physical:  [8, 1, 6]
};

/** Number personality data */
const NUMBER_DATA = {
  1: {
    name: 'The Creator',
    keywords: ['Originality', 'Independence', 'Leadership'],
    tooltip: '1 — Leader & Pioneer: Independent, creative, and driven. Natural initiators who carve their own path.',
    strength: 'Strong willpower, natural leadership, originality',
    missing: 'May struggle with starting projects, need to build confidence'
  },
  2: {
    name: 'The Diplomat',
    keywords: ['Sensitivity', 'Cooperation', 'Intuition'],
    tooltip: '2 — Peacemaker & Intuitive: Empathetic, cooperative, and highly sensitive to others\' emotions.',
    strength: 'Great mediator, intuitive, emotionally intelligent',
    missing: 'May avoid conflict, be indecisive or overly dependent'
  },
  3: {
    name: 'The Communicator',
    keywords: ['Expression', 'Joy', 'Creativity'],
    tooltip: '3 — Expressive Artist: Creative, joyful, and excellent communicator. Thrives in social situations.',
    strength: 'Excellent communicator, creative, optimistic',
    missing: 'May lack follow-through, scatter energy or avoid depth'
  },
  4: {
    name: 'The Builder',
    keywords: ['Practicality', 'Discipline', 'Stability'],
    tooltip: '4 — Foundation Builder: Practical, disciplined, and hard-working. Creates lasting structures.',
    strength: 'Reliable, organised, methodical thinker',
    missing: 'May resist change, be overly rigid or struggle with spontaneity'
  },
  5: {
    name: 'The Explorer',
    keywords: ['Freedom', 'Adaptability', 'Adventure'],
    tooltip: '5 — Free Spirit: Versatile, adventurous, and freedom-loving. Thrives on variety and change.',
    strength: 'Adaptable, curious, magnetic personality',
    missing: 'May fear commitment, feel restless or lack discipline'
  },
  6: {
    name: 'The Nurturer',
    keywords: ['Responsibility', 'Compassion', 'Harmony'],
    tooltip: '6 — Caregiver: Loving, responsible, and protective. Deeply committed to family and community.',
    strength: 'Deeply caring, responsible, domestic harmony',
    missing: 'May be overly self-critical, codependent or carry others\' burdens'
  },
  7: {
    name: 'The Seeker',
    keywords: ['Analysis', 'Spirituality', 'Introspection'],
    tooltip: '7 — Inner Mystic: Analytical, spiritual, and introspective. Seeks truth beneath the surface.',
    strength: 'Deep thinker, spiritual awareness, analytical',
    missing: 'May isolate self, over-analyse or distrust others'
  },
  8: {
    name: 'The Achiever',
    keywords: ['Ambition', 'Power', 'Material Success'],
    tooltip: '8 — Power Broker: Ambitious, authoritative, and goal-oriented. Driven by achievement and success.',
    strength: 'Business acumen, executive energy, determination',
    missing: 'May struggle with authority, face financial instability'
  },
  9: {
    name: 'The Humanitarian',
    keywords: ['Compassion', 'Wisdom', 'Completion'],
    tooltip: '9 — Universal Giver: Compassionate, wise, and idealistic. Devoted to service and higher purpose.',
    strength: 'Idealistic, compassionate, big-picture thinker',
    missing: 'May be unfocused, have trouble finishing, fear endings'
  }
};

/** Plane descriptions */
const PLANE_DESC = {
  mental:    ['Analytical mind, logical thinker', 'Strong intuitive and creative mental capacity', 'Exceptional intellectual & visionary power'],
  emotional: ['Sensitive and empathetic nature', 'Rich emotional life, strong connections', 'Deeply compassionate and spiritually aware'],
  physical:  ['Grounded, practical, and action-oriented', 'Strong physical energy and material focus', 'Exceptional drive and worldly manifestation']
};

/* =============================================
   2. DOM HELPERS
   ============================================= */

const $ = id => document.getElementById(id);
const q = sel => document.querySelector(sel);
const qa = sel => document.querySelectorAll(sel);

/* =============================================
   3. STARS CANVAS (Hero background)
   ============================================= */

function initStars() {
  const canvas = $('starsCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    createStars();
  }

  function createStars() {
    stars = Array.from({length: 120}, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      a: Math.random(),
      s: (Math.random() - 0.5) * 0.003
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isDark = document.documentElement.dataset.theme === 'dark';
    stars.forEach(st => {
      st.a = Math.max(0.05, Math.min(1, st.a + st.s));
      if (st.a <= 0.05 || st.a >= 1) st.s *= -1;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fillStyle = isDark
        ? `rgba(180,160,255,${st.a})`
        : `rgba(108,82,227,${st.a * 0.4})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}

/* =============================================
   4. THEME TOGGLE
   ============================================= */

function initTheme() {
  const btn  = $('themeToggle');
  const icon = btn.querySelector('.theme-icon');
  const saved = localStorage.getItem('loshu-theme') || 'light';
  setTheme(saved);

  btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('loshu-theme', next);
  });

  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    icon.textContent = t === 'dark' ? '☀️' : '🌙';
  }
}

/* =============================================
   5. NAV
   ============================================= */

function initNav() {
  const toggle = $('navToggle');
  const links  = $('navLinks');

  toggle?.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  // Active link on scroll
  const sections = qa('section[id]');
  const navLinks  = qa('.nav-link');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = q(`.nav-link[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => obs.observe(s));

  // Close mobile nav on link click
  qa('.nav-link').forEach(l => l.addEventListener('click', () => links.classList.remove('open')));
}

/* =============================================
   6. INTERSECTION OBSERVER (fade-in)
   ============================================= */

function initAOS() {
  const els = qa('[data-aos]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  els.forEach(el => obs.observe(el));
}

/* =============================================
   7. LO SHU CORE LOGIC
   ============================================= */

/**
 * Parse DOB string (YYYY-MM-DD) → array of digits (0 removed)
 * E.g. "1990-05-15" → [1,9,9,0,0,5,1,5] → [1,9,9,5,1,5]
 */
function parseDOB(dobString) {
  const digits = dobString.replace(/-/g, '').split('').map(Number);
  return digits.filter(d => d !== 0);
}

/**
 * Count occurrences of each digit 1–9
 * Returns { 1: count, 2: count, … 9: count }
 */
function countDigits(digits) {
  const counts = {};
  for (let i = 1; i <= 9; i++) counts[i] = 0;
  digits.forEach(d => { if (d >= 1 && d <= 9) counts[d]++; });
  return counts;
}

/**
 * Determine driver (life path) number: sum all digits until single
 */
function getDriverNumber(dob) {
  let digits = parseDOB(dob);
  let sum = digits.reduce((a, b) => a + b, 0);
  while (sum > 9) {
    sum = String(sum).split('').map(Number).reduce((a, b) => a + b, 0);
  }
  return sum;
}

/**
 * Calculate plane score (0–100) based on number counts in plane
 */
function planeScore(counts, plane) {
  const nums = PLANES[plane];
  const filled = nums.filter(n => counts[n] > 0).length;
  const bonus  = nums.reduce((a, n) => a + counts[n], 0);
  return Math.min(100, Math.round((filled / 3) * 60 + Math.min(bonus, 6) * 6.67));
}

/* =============================================
   8. RENDER LO SHU GRID
   ============================================= */

function renderGrid(containerId, counts, animate = true) {
  const container = $(containerId);
  if (!container) return;
  container.innerHTML = '';

  GRID_LAYOUT.forEach((num, idx) => {
    const cell = document.createElement('div');
    cell.className = 'grid-cell';
    const cnt = counts[num] || 0;

    // Plane class (row)
    const row = Math.floor(idx / 3);
    const planeName = ['mental','emotional','physical'][row];
    cell.classList.add(`plane-${planeName}`);

    if (cnt === 0) {
      cell.classList.add('missing-number');
    } else if (cnt >= 3) {
      cell.classList.add('strong-number');
    } else {
      cell.classList.add('has-number');
    }

    // Number
    const numEl = document.createElement('div');
    numEl.className = 'cell-number';
    numEl.textContent = num;

    // Dots row
    const dotsEl = document.createElement('div');
    dotsEl.className = 'cell-digit-row';
    for (let i = 0; i < cnt; i++) {
      const dot = document.createElement('div');
      dot.className = 'cell-dot';
      dot.style.animationDelay = `${(idx * 0.06 + i * 0.05)}s`;
      dotsEl.appendChild(dot);
    }

    // Count label
    const countEl = document.createElement('div');
    countEl.className = 'cell-count';
    countEl.textContent = cnt > 0 ? (cnt === 1 ? '×1' : `×${cnt}`) : '—';

    // Tooltip
    const nd = NUMBER_DATA[num];
    cell.title = nd.tooltip;
    cell.dataset.tip = nd.tooltip;
    cell.addEventListener('mouseenter', showTooltip);
    cell.addEventListener('mouseleave', hideTooltip);

    cell.appendChild(numEl);
    cell.appendChild(dotsEl);
    cell.appendChild(countEl);

    if (animate) {
      cell.classList.add('cell-enter');
      cell.style.animationDelay = `${idx * 0.07}s`;
    }
    container.appendChild(cell);
  });
}

/* =============================================
   9. ANALYSIS GENERATION
   ============================================= */

function generateAnalysis(counts, dob, name) {
  const digits  = parseDOB(dob);
  const driver  = getDriverNumber(dob);
  const allNums = Object.keys(counts).map(Number);
  const present = allNums.filter(n => counts[n] > 0);
  const missing = allNums.filter(n => counts[n] === 0);
  const strong  = allNums.filter(n => counts[n] >= 3);

  // --- Strengths list ---
  const strengthsList = $('strengthsList');
  strengthsList.innerHTML = '';
  if (strong.length > 0) {
    strong.forEach(n => {
      const li = document.createElement('li');
      li.textContent = `${n} (${NUMBER_DATA[n].name}): ${NUMBER_DATA[n].strength}`;
      strengthsList.appendChild(li);
    });
  } else if (present.length > 0) {
    present.slice(0, 3).forEach(n => {
      const li = document.createElement('li');
      li.textContent = `${n} (${NUMBER_DATA[n].name}): ${NUMBER_DATA[n].strength}`;
      strengthsList.appendChild(li);
    });
  } else {
    const li = document.createElement('li');
    li.textContent = 'All numbers balanced — great versatility';
    strengthsList.appendChild(li);
  }

  // --- Weaknesses list ---
  const weaknessesList = $('weaknessesList');
  weaknessesList.innerHTML = '';
  if (missing.length > 0) {
    missing.forEach(n => {
      const li = document.createElement('li');
      li.textContent = `Missing ${n}: ${NUMBER_DATA[n].missing}`;
      weaknessesList.appendChild(li);
    });
  } else {
    const li = document.createElement('li');
    li.textContent = 'No missing numbers — rare completeness!';
    weaknessesList.appendChild(li);
  }

  // --- Planes ---
  const mentalScore    = planeScore(counts, 'mental');
  const emotionalScore = planeScore(counts, 'emotional');
  const physicalScore  = planeScore(counts, 'physical');

  animateBar('mentalFill',    mentalScore);
  animateBar('emotionalFill', emotionalScore);
  animateBar('physicalFill',  physicalScore);

  $('mentalDesc').textContent    = getPlaneDesc('mental',    mentalScore);
  $('emotionalDesc').textContent = getPlaneDesc('emotional', emotionalScore);
  $('physicalDesc').textContent  = getPlaneDesc('physical',  physicalScore);

  // --- Personality Summary ---
  const personalityText = $('personalityText');
  const topNums = [...present].sort((a,b) => counts[b] - counts[a]).slice(0, 3);
  let summary = '';
  if (name) summary += `<strong>${name}</strong>, y`;
  else       summary += 'Y';
  summary += `ou carry the essence of `;
  summary += topNums.map(n => `<em>${NUMBER_DATA[n].name} (${n})</em>`).join(', ');
  summary += `. Your driver number is <strong>${driver} — ${NUMBER_DATA[driver]?.name || 'Master'}</strong>. `;

  if (mentalScore >= 60)    summary += 'Your mental plane is highly active — you think deeply and analytically. ';
  if (emotionalScore >= 60) summary += 'Your emotional plane radiates warmth and empathy. ';
  if (physicalScore >= 60)  summary += 'Your physical plane grounds you in pragmatic, worldly action. ';

  if (missing.length === 0) {
    summary += 'All 9 numbers are present in your chart — a rare and balanced chart indicating tremendous potential across all life areas.';
  } else if (missing.length <= 2) {
    summary += `With only ${missing.join(' & ')} missing, you have a nearly complete chart with few blind spots.`;
  } else {
    summary += `The missing numbers (${missing.join(', ')}) highlight specific areas for conscious personal growth.`;
  }
  personalityText.innerHTML = summary;

  $('driverNumber').textContent = `🔑 Driver Number: ${driver} — ${NUMBER_DATA[driver]?.name || ''}`;

  // --- Number meanings ---
  renderNumberMeanings();

  // --- Radar Chart ---
  renderRadarChart('radarChart', counts, name || 'You');

  // --- DOB display ---
  const parts = dob.split('-');
  $('dobDisplay').textContent = `Born: ${parts[2]}/${parts[1]}/${parts[0]}`;
  $('chartPersonName').textContent = `${name ? name + '\'s' : 'Your'} Lo Shu Grid`;
}

function getPlaneDesc(plane, score) {
  const descs = PLANE_DESC[plane];
  if (score >= 70) return descs[2];
  if (score >= 40) return descs[1];
  return descs[0];
}

function animateBar(id, pct) {
  const el = $(id);
  if (!el) return;
  requestAnimationFrame(() => { el.style.width = pct + '%'; });
}

/* =============================================
   10. RADAR CHART
   ============================================= */

let radarChartInstance = null;
let compatRadarInstance = null;

function renderRadarChart(canvasId, counts, label) {
  const ctx = $(canvasId);
  if (!ctx) return;

  const data    = GRID_LAYOUT.map(n => counts[n] || 0);
  const labels  = GRID_LAYOUT.map(n => `${n}`);
  const isDark  = document.documentElement.dataset.theme === 'dark';
  const gridClr = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
  const tickClr = isDark ? 'rgba(255,255,255,0.4)'  : 'rgba(0,0,0,0.4)';

  if (canvasId === 'radarChart') {
    radarChartInstance?.destroy();
  } else {
    compatRadarInstance?.destroy();
  }

  const chart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels,
      datasets: [{
        label,
        data,
        backgroundColor: 'rgba(108,82,227,0.2)',
        borderColor:     'rgba(108,82,227,0.8)',
        pointBackgroundColor: 'rgba(108,82,227,1)',
        pointRadius: 4,
        borderWidth: 2,
        tension: 0.3
      }]
    },
    options: {
      animation: { duration: 800 },
      scales: {
        r: {
          min: 0, max: 4,
          ticks: { stepSize: 1, color: tickClr, font: { family: 'DM Sans', size: 10 }, backdropColor: 'transparent' },
          grid: { color: gridClr },
          pointLabels: { font: { family: 'Cinzel', size: 11 }, color: tickClr }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });

  if (canvasId === 'radarChart') radarChartInstance = chart;
  else compatRadarInstance = chart;
}

function renderDualRadarChart(counts1, counts2, label1, label2) {
  const ctx = $('compatRadarChart');
  if (!ctx) return;
  compatRadarInstance?.destroy();

  const data1  = GRID_LAYOUT.map(n => counts1[n] || 0);
  const data2  = GRID_LAYOUT.map(n => counts2[n] || 0);
  const labels = GRID_LAYOUT.map(n => `${n}`);
  const isDark = document.documentElement.dataset.theme === 'dark';
  const gridClr = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
  const tickClr = isDark ? 'rgba(255,255,255,0.4)'  : 'rgba(0,0,0,0.4)';

  compatRadarInstance = new Chart(ctx, {
    type: 'radar',
    data: {
      labels,
      datasets: [
        {
          label: label1,
          data: data1,
          backgroundColor: 'rgba(108,82,227,0.15)',
          borderColor:     'rgba(108,82,227,0.8)',
          pointBackgroundColor: 'rgba(108,82,227,1)',
          borderWidth: 2, tension: 0.3, pointRadius: 4
        },
        {
          label: label2,
          data: data2,
          backgroundColor: 'rgba(201,162,39,0.15)',
          borderColor:     'rgba(201,162,39,0.8)',
          pointBackgroundColor: 'rgba(201,162,39,1)',
          borderWidth: 2, tension: 0.3, pointRadius: 4
        }
      ]
    },
    options: {
      animation: { duration: 800 },
      scales: {
        r: {
          min: 0, max: 4,
          ticks: { stepSize: 1, color: tickClr, font: { family: 'DM Sans', size: 10 }, backdropColor: 'transparent' },
          grid: { color: gridClr },
          pointLabels: { font: { family: 'Cinzel', size: 11 }, color: tickClr }
        }
      },
      plugins: {
        legend: {
          display: true,
          labels: { color: tickClr, font: { family: 'DM Sans', size: 11 } }
        }
      }
    }
  });
}

/* =============================================
   11. NUMBER MEANINGS PANEL
   ============================================= */

function renderNumberMeanings() {
  const container = $('numberMeanings');
  if (!container) return;
  container.innerHTML = '';
  for (let n = 1; n <= 9; n++) {
    const chip = document.createElement('div');
    chip.className = 'meaning-chip';
    chip.dataset.tip = NUMBER_DATA[n].tooltip;
    chip.innerHTML = `<span class="mn">${n}</span><span class="mt">${NUMBER_DATA[n].name}</span>`;
    chip.addEventListener('mouseenter', showTooltip);
    chip.addEventListener('mouseleave', hideTooltip);
    container.appendChild(chip);
  }
}

/* =============================================
   12. TOOLTIP
   ============================================= */

const tipEl = $('tooltipPopup');

function showTooltip(e) {
  const tip = this.dataset.tip;
  if (!tip || !tipEl) return;
  tipEl.textContent = tip;
  tipEl.classList.add('visible');
  moveTip(e);
  this.addEventListener('mousemove', moveTip);
}

function moveTip(e) {
  if (!tipEl) return;
  const x = e.clientX + 12;
  const y = e.clientY + 12;
  tipEl.style.left = Math.min(x, window.innerWidth - 240) + 'px';
  tipEl.style.top  = Math.min(y, window.innerHeight - 80) + 'px';
}

function hideTooltip() {
  if (!tipEl) return;
  tipEl.classList.remove('visible');
  this.removeEventListener('mousemove', moveTip);
}

/* =============================================
   13. MAIN GENERATE FUNCTION
   ============================================= */

function generateChart() {
  const dob  = $('dobInput').value;
  const name = $('nameInput').value.trim();

  if (!dob) {
    alert('Please select your date of birth.');
    return;
  }

  const digits = parseDOB(dob);
  const counts = countDigits(digits);

  // Show results
  $('resultsPlaceholder').classList.add('hidden');
  $('resultsContent').classList.remove('hidden');

  // Render grid
  renderGrid('loshuGrid', counts, true);

  // Analysis
  generateAnalysis(counts, dob, name);
}

/* =============================================
   14. COMPATIBILITY LOGIC
   ============================================= */

function calcCompatScore(counts1, counts2) {
  const nums = [1,2,3,4,5,6,7,8,9];

  // Common present
  const common = nums.filter(n => counts1[n] > 0 && counts2[n] > 0).length;

  // Complementary: one has, other missing
  const complem = nums.filter(n =>
    (counts1[n] > 0 && counts2[n] === 0) ||
    (counts2[n] > 0 && counts1[n] === 0)
  ).length;

  // Both missing (challenge)
  const bothMiss = nums.filter(n => counts1[n] === 0 && counts2[n] === 0).length;

  // Plane harmony
  let planeHarmony = 0;
  ['mental','emotional','physical'].forEach(p => {
    const s1 = planeScore(counts1, p);
    const s2 = planeScore(counts2, p);
    const diff = Math.abs(s1 - s2);
    planeHarmony += diff < 20 ? 3 : diff < 40 ? 2 : 1;
  });

  // Score formula (max ~100 mapped to 0–10)
  let raw = (common * 1.2) + (complem * 0.8) - (bothMiss * 0.8) + planeHarmony;
  raw = Math.max(1, Math.min(10, Math.round((raw / 18) * 10)));
  return raw;
}

function getEmotionalCompat(counts1, counts2) {
  const emoNums = PLANES.emotional; // 3,5,7
  const p1 = emoNums.filter(n => counts1[n] > 0).length;
  const p2 = emoNums.filter(n => counts2[n] > 0).length;
  const score = Math.round(((p1 + p2) / 6) * 100);

  if (score >= 80) return { pct: score, text: 'Deeply resonant emotional connection. Both partners intuitively understand each other\'s feelings and needs, creating a profound bond.' };
  if (score >= 50) return { pct: score, text: 'Moderate emotional resonance. With conscious effort and open communication, this pair can build a fulfilling emotional partnership.' };
  return { pct: score, text: 'Different emotional styles. This relationship benefits from patience — your contrasting emotional natures can teach each other growth.' };
}

function getCommCompat(counts1, counts2) {
  const mentalNums = PLANES.mental; // 4,9,2
  const p1 = mentalNums.filter(n => counts1[n] > 0).length;
  const p2 = mentalNums.filter(n => counts2[n] > 0).length;
  const score = Math.round(((p1 + p2) / 6) * 100);

  if (score >= 80) return { pct: score, text: 'Excellent mental alignment. Conversations flow naturally, ideas are shared freely, and mutual understanding comes with ease.' };
  if (score >= 50) return { pct: score, text: 'Good communication potential. Finding shared topics and establishing communication rituals will strengthen this bond.' };
  return { pct: score, text: 'Different communication styles. One may be more intuitive while the other logical — this contrast can be richly complementary.' };
}

function getStrengths(counts1, counts2, n1, n2) {
  const common = [1,2,3,4,5,6,7,8,9].filter(n => counts1[n] > 0 && counts2[n] > 0);
  if (common.length === 0) return 'These partners bring entirely different gifts to the relationship — a dynamic pairing where each fills what the other lacks.';
  const names = common.map(n => NUMBER_DATA[n].name).slice(0, 3).join(', ');
  return `${n1} and ${n2} share the energy of ${names}. This common ground creates genuine understanding and a strong foundation for lasting connection.`;
}

function getConflicts(counts1, counts2) {
  const bothMiss = [1,2,3,4,5,6,7,8,9].filter(n => counts1[n] === 0 && counts2[n] === 0);
  if (bothMiss.length === 0) return 'No critical shared blind spots. This is a harmonically complete pairing with high mutual growth potential.';
  const areas = bothMiss.map(n => NUMBER_DATA[n].keywords[0]).slice(0, 3).join(', ');
  return `Both partners share blind spots around: ${areas}. External support — mentors, friends, or practices — can help cover these gaps.`;
}

function getVerdict(score, n1, n2) {
  if (score >= 8) return `${n1} and ${n2} form a rare, deeply harmonious pairing. Your charts align across multiple planes, suggesting natural understanding, complementary strengths, and a partnership that can weather challenges with grace. Cherish and nurture this connection.`;
  if (score >= 6) return `${n1} and ${n2} share a solid compatibility with genuine potential. A few conscious adjustments around communication and emotional awareness will help this relationship truly flourish.`;
  if (score >= 4) return `${n1} and ${n2} bring contrasting energies that require deliberate effort. The differences can spark growth if both partners approach the relationship with curiosity and patience rather than frustration.`;
  return `${n1} and ${n2} have markedly different charts. This relationship will demand consistent communication and mutual respect. However, opposites can achieve extraordinary balance when both are committed to understanding.`;
}

function analyzeCompatibility() {
  const dob1  = $('compat1Dob').value;
  const dob2  = $('compat2Dob').value;
  const name1 = $('compat1Name').value.trim() || 'Person 1';
  const name2 = $('compat2Name').value.trim() || 'Person 2';

  if (!dob1 || !dob2) {
    alert('Please enter both dates of birth.');
    return;
  }

  const counts1 = countDigits(parseDOB(dob1));
  const counts2 = countDigits(parseDOB(dob2));

  const score = calcCompatScore(counts1, counts2);

  // Show results
  $('compatResults').classList.remove('hidden');
  $('compatResults').scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Names
  $('compatName1').textContent = name1;
  $('compatName2').textContent = name2;

  // Grids
  renderGrid('compatGrid1', counts1, true);
  renderGrid('compatGrid2', counts2, true);

  // Score circle
  const scoreEl = $('scoreValue');
  animateCounter(scoreEl, 0, score, 1000);
  $('scoreBar').style.width = (score / 10 * 100) + '%';

  // Conic gradient for score circle
  const circle = $('scoreCircle');
  const pct = score / 10 * 100;
  const clr = score >= 7 ? '#3cb87a' : score >= 5 ? '#c9a227' : '#e05050';
  circle.style.background = `conic-gradient(${clr} ${pct}%, var(--surface) ${pct}%)`;

  // Common / complement / both missing
  const nums = [1,2,3,4,5,6,7,8,9];
  renderBadges('commonNumbers', nums.filter(n => counts1[n]>0 && counts2[n]>0), 'common');
  renderBadges('complementNumbers', nums.filter(n => (counts1[n]>0) !== (counts2[n]>0)), 'complement');
  renderBadges('bothMissing', nums.filter(n => counts1[n]===0 && counts2[n]===0), 'missing-both');

  // Emotional compat
  const emo = getEmotionalCompat(counts1, counts2);
  $('emotionalCompatBar').style.width = emo.pct + '%';
  $('emotionalCompatText').textContent = emo.text;

  // Comm compat
  const comm = getCommCompat(counts1, counts2);
  $('commCompatBar').style.width = comm.pct + '%';
  $('commCompatText').textContent = comm.text;

  // Strengths & conflicts
  $('strengthsCompatText').textContent = getStrengths(counts1, counts2, name1, name2);
  $('conflictCompatText').textContent  = getConflicts(counts1, counts2);

  // Dual radar
  renderDualRadarChart(counts1, counts2, name1, name2);

  // Verdict
  $('verdictText').textContent = getVerdict(score, name1, name2);
}

function renderBadges(containerId, nums, className) {
  const el = $(containerId);
  if (!el) return;
  el.innerHTML = '';
  if (nums.length === 0) {
    el.innerHTML = '<span style="font-size:0.8rem;color:var(--text-3)">None</span>';
    return;
  }
  nums.forEach(n => {
    const b = document.createElement('div');
    b.className = `nbadge ${className}`;
    b.textContent = n;
    b.dataset.tip = NUMBER_DATA[n].tooltip;
    b.addEventListener('mouseenter', showTooltip);
    b.addEventListener('mouseleave', hideTooltip);
    el.appendChild(b);
  });
}

function animateCounter(el, from, to, duration) {
  const start = performance.now();
  function update(now) {
    const t = Math.min(1, (now - start) / duration);
    el.textContent = Math.round(from + (to - from) * t);
    if (t < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* =============================================
   15. LOCAL STORAGE — SAVE / LOAD REPORTS
   ============================================= */

function saveReport() {
  const dob  = $('dobInput').value;
  const name = $('nameInput').value.trim() || 'Anonymous';
  if (!dob) return;

  const key  = 'loshu-reports';
  const prev = JSON.parse(localStorage.getItem(key) || '[]');
  const id   = Date.now();
  prev.push({ id, name, dob, saved: new Date().toLocaleDateString() });
  localStorage.setItem(key, JSON.stringify(prev));
  renderSavedReports();
  showNotification('✓ Report saved!');
}

function renderSavedReports() {
  const list = $('savedList');
  if (!list) return;
  const key  = 'loshu-reports';
  const prev = JSON.parse(localStorage.getItem(key) || '[]');
  list.innerHTML = '';
  if (prev.length === 0) {
    list.innerHTML = '<p style="font-size:0.8rem;color:var(--text-3)">No saved reports yet.</p>';
    return;
  }
  [...prev].reverse().forEach(r => {
    const item = document.createElement('div');
    item.className = 'saved-item';
    item.innerHTML = `<span>${r.name} · ${r.dob}</span><span class="saved-item-del" data-id="${r.id}">✕</span>`;
    item.addEventListener('click', e => {
      if (e.target.classList.contains('saved-item-del')) {
        deleteReport(r.id);
      } else {
        $('dobInput').value  = r.dob;
        $('nameInput').value = r.name !== 'Anonymous' ? r.name : '';
        generateChart();
      }
    });
    list.appendChild(item);
  });
}

function deleteReport(id) {
  const key  = 'loshu-reports';
  const prev = JSON.parse(localStorage.getItem(key) || '[]');
  localStorage.setItem(key, JSON.stringify(prev.filter(r => r.id !== id)));
  renderSavedReports();
}

function showNotification(msg) {
  let n = q('.app-notification');
  if (!n) {
    n = document.createElement('div');
    n.className = 'app-notification';
    n.style.cssText = `
      position:fixed;bottom:2rem;right:2rem;z-index:9999;
      background:var(--accent);color:#fff;padding:0.75em 1.5em;
      border-radius:2em;font-size:0.9rem;font-weight:600;
      box-shadow:var(--shadow-md);opacity:0;transform:translateY(10px);
      transition:all 0.3s ease;pointer-events:none;
    `;
    document.body.appendChild(n);
  }
  n.textContent = msg;
  n.style.opacity = '1';
  n.style.transform = 'translateY(0)';
  setTimeout(() => {
    n.style.opacity = '0';
    n.style.transform = 'translateY(10px)';
  }, 2500);
}

/* =============================================
   16. PDF EXPORT
   ============================================= */

function downloadPDF(type = 'self') {
  const { jsPDF } = window.jspdf;
  if (!jsPDF) { alert('PDF library not loaded.'); return; }

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const W = doc.internal.pageSize.getWidth();

  // Header
  doc.setFillColor(108, 82, 227);
  doc.rect(0, 0, W, 35, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text('Lo Shu Insight', W / 2, 14, { align: 'center' });
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(type === 'self' ? 'Personal Numerology Report' : 'Compatibility Report', W / 2, 22, { align: 'center' });
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, W / 2, 29, { align: 'center' });

  let y = 44;

  if (type === 'self') {
    const dob  = $('dobInput').value;
    const name = $('nameInput').value.trim() || 'Anonymous';
    const counts = countDigits(parseDOB(dob));
    const driver = getDriverNumber(dob);

    doc.setTextColor(30, 25, 51);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`Name: ${name}`, 20, y); y += 7;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`Date of Birth: ${dob}`, 20, y); y += 7;
    doc.text(`Driver Number: ${driver} — ${NUMBER_DATA[driver]?.name || ''}`, 20, y); y += 12;

    // Grid visual
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Lo Shu Grid', 20, y); y += 6;
    const cellSize = 18;
    const startX = 20;
    GRID_LAYOUT.forEach((num, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x   = startX + col * (cellSize + 2);
      const cy  = y + row * (cellSize + 2);
      const cnt = counts[num] || 0;
      if (cnt >= 3) doc.setFillColor(108, 82, 227);
      else if (cnt === 0) doc.setFillColor(255, 240, 240);
      else doc.setFillColor(237, 233, 255);
      doc.roundedRect(x, cy, cellSize, cellSize, 2, 2, 'F');
      doc.setTextColor(cnt >= 3 ? 255 : 30, cnt >= 3 ? 255 : 25, cnt >= 3 ? 255 : 51);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(`${num}`, x + cellSize/2, cy + cellSize/2 + 1, { align: 'center' });
      if (cnt > 0) {
        doc.setFontSize(7);
        doc.text(`×${cnt}`, x + cellSize/2, cy + cellSize - 3, { align: 'center' });
      }
    });
    y += 3 * (cellSize + 2) + 10;

    // Planes
    doc.setTextColor(30, 25, 51);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Planes', 20, y); y += 6;
    const planes = [
      { name: 'Mental (4-9-2)',    score: planeScore(counts,'mental'),    color: [74,124,245] },
      { name: 'Emotional (3-5-7)', score: planeScore(counts,'emotional'), color: [224,95,160] },
      { name: 'Physical (8-1-6)',  score: planeScore(counts,'physical'),  color: [60,184,122] }
    ];
    planes.forEach(p => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(30,25,51);
      doc.text(`${p.name}: ${p.score}%`, 20, y);
      doc.setFillColor(230, 228, 245);
      doc.rect(80, y - 4, 80, 5, 'F');
      doc.setFillColor(...p.color);
      doc.rect(80, y - 4, p.score * 0.8, 5, 'F');
      y += 8;
    });
    y += 4;

    // Personality
    const personalityEl = $('personalityText');
    const text = personalityEl?.innerText || '';
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(30,25,51);
    doc.text('Personality Summary', 20, y); y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    const lines = doc.splitTextToSize(text, W - 40);
    doc.text(lines, 20, y); y += lines.length * 5 + 8;

  } else {
    // Compatibility
    const name1 = $('compat1Name').value.trim() || 'Person 1';
    const name2 = $('compat2Name').value.trim() || 'Person 2';
    const dob1  = $('compat1Dob').value;
    const dob2  = $('compat2Dob').value;
    const score = calcCompatScore(countDigits(parseDOB(dob1)), countDigits(parseDOB(dob2)));

    doc.setTextColor(30,25,51);
    doc.setFontSize(14);
    doc.setFont('helvetica','bold');
    doc.text(`${name1}  &  ${name2}`, W/2, y, { align:'center' }); y += 9;
    doc.setFontSize(22);
    doc.text(`Compatibility Score: ${score}/10`, W/2, y, { align:'center' }); y += 12;
    doc.setFontSize(11);
    doc.setFont('helvetica','normal');
    const verdict = $('verdictText')?.innerText || '';
    const lines = doc.splitTextToSize(verdict, W - 40);
    doc.text(lines, 20, y);
  }

  // Footer
  doc.setFillColor(240, 238, 255);
  doc.rect(0, doc.internal.pageSize.getHeight() - 12, W, 12, 'F');
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(108, 82, 227);
  doc.text('Generated by Lo Shu Insight · loshu-insight.github.io · For personal reflection only', W/2, doc.internal.pageSize.getHeight() - 5, { align:'center' });

  doc.save(`loshu-${type}-report.pdf`);
}

/* =============================================
   17. INIT
   ============================================= */

function init() {
  // Set date max to today
  const dobInputs = qa('input[type="date"]');
  const today = new Date().toISOString().split('T')[0];
  dobInputs.forEach(inp => { inp.max = today; });

  // Stars
  initStars();

  // Theme
  initTheme();

  // Nav
  initNav();

  // AOS
  initAOS();

  // Saved reports
  renderSavedReports();

  // Main generate button
  $('generateBtn')?.addEventListener('click', generateChart);

  // Clear button
  $('clearBtn')?.addEventListener('click', () => {
    $('dobInput').value  = '';
    $('nameInput').value = '';
    $('resultsPlaceholder').classList.remove('hidden');
    $('resultsContent').classList.add('hidden');
  });

  // Save report
  $('saveReportBtn')?.addEventListener('click', saveReport);

  // Download PDF
  $('downloadPdfBtn')?.addEventListener('click', () => downloadPDF('self'));
  $('downloadCompatPdf')?.addEventListener('click', () => downloadPDF('compat'));

  // Compatibility
  $('compatBtn')?.addEventListener('click', analyzeCompatibility);

  // Enter key on inputs
  $('dobInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') generateChart(); });
}

document.addEventListener('DOMContentLoaded', init);
