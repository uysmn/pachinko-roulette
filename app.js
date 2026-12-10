(() => {
  'use strict';

  /* =========================================================================
   * 1. Symbol Definitions (Authentic Pachislot 3D Metallic & Jewel Artwork)
   * ========================================================================= */
  const SYMBOLS = [
    {
      id: 'seven',
      name: '7',
      tier: 'high',
      svg: `
        <svg class="symbol-svg" viewBox="0 0 132 88" aria-hidden="true">
          <!-- Wide slanted Fever 7 matching reference logo -->
          <g transform="skewX(-11) translate(16, 0)">
            <!-- Deep Navy/Black Outer Frame -->
            <path d="M12 10 H102 L94 31 L62 78 H30 L60 32 H12 Z"
              fill="#0a1128" stroke="#0a1128" stroke-width="9" stroke-linejoin="round"/>
            <!-- Crisp White Inner Bevel -->
            <path d="M14 12 H99 L92 30 L60 76 H33 L63 30 H14 Z"
              fill="#ffffff" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round"/>
            <!-- Rich Metallic Red Fill -->
            <path d="M17 15 H95 L89 29 L58 73 H37 L66 29 H17 Z"
              fill="url(#g-seven-red)"/>
            <!-- Upper Gloss Highlight -->
            <path d="M19 16 H92 L89 23 H19 Z"
              fill="#ffffff" opacity="0.28"/>
            <!-- Golden Tribal/Flame Filigree Accent -->
            <path d="M68 42 C78 36, 86 38, 82 47 C89 44, 94 49, 86 55 C79 60, 72 56, 75 50 C70 52, 65 47, 68 42 Z"
              fill="url(#g-seven-gold)" stroke="#451a03" stroke-width="1"/>
            <path d="M22 25 H52 L48 28 H22 Z" fill="url(#g-seven-gold)" opacity="0.9"/>
          </g>
        </svg>
      `,
    },
    {
      id: 'crown',
      name: '왕관',
      tier: 'high',
      svg: `
        <svg class="symbol-svg" viewBox="0 0 132 88" aria-hidden="true">
          <path d="M26 62 L30 24 L49 42 L66 15 L83 42 L102 24 L106 62 Z"
            fill="url(#g-royal-gold)" stroke="#0f172a" stroke-width="5" stroke-linejoin="round"/>
          <path d="M31 58 L34 31 L49 46 L66 22 L83 46 L98 31 L101 58 Z"
            fill="url(#g-royal-gold)" stroke="#fef9c3" stroke-width="1.8" stroke-linejoin="round"/>
          <rect x="26" y="61" width="80" height="12" rx="5" fill="url(#g-silver-bevel)" stroke="#0f172a" stroke-width="4.5"/>
          <circle cx="66" cy="14" r="5.5" fill="url(#g-cyan-gem)" stroke="#0f172a" stroke-width="2.5"/>
          <circle cx="29" cy="22" r="4.5" fill="url(#g-heart-ruby)" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="103" cy="22" r="4.5" fill="url(#g-heart-ruby)" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="66" cy="48" r="6" fill="url(#g-heart-ruby)" stroke="#ffffff" stroke-width="2"/>
        </svg>
      `,
    },
    {
      id: 'diamond',
      name: '크리스탈',
      tier: 'high',
      svg: `
        <svg class="symbol-svg" viewBox="0 0 132 88" aria-hidden="true">
          <polygon points="40,14 92,14 110,36 66,76 22,36"
            fill="url(#g-cyan-gem)" stroke="#0f172a" stroke-width="5" stroke-linejoin="round"/>
          <polygon points="42,17 90,17 80,36 52,36" fill="#e0f2fe"/>
          <polygon points="25,36 52,36 66,72" fill="#38bdf8"/>
          <polygon points="52,36 80,36 66,72" fill="#0369a1"/>
          <polygon points="80,36 107,36 66,72" fill="#0ea5e9"/>
          <line x1="25" y1="36" x2="107" y2="36" stroke="#ffffff" stroke-width="2.5" opacity="0.85"/>
          <polygon points="58,21 74,21 70,30 62,30" fill="#ffffff" opacity="0.9"/>
        </svg>
      `,
    },
    {
      id: 'heart',
      name: '하트',
      tier: 'normal',
      svg: `
        <svg class="symbol-svg" viewBox="0 0 132 88" aria-hidden="true">
          <path d="M66 72 C66 72 34 52 34 32 C34 20 43 13 53 13 C59.5 13 64 17 66 22 C68 17 72.5 13 79 13 C89 13 98 20 98 32 C98 52 66 72 66 72 Z"
            fill="url(#g-heart-ruby)" stroke="#0f172a" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M66 67 C66 67 38 49 38 32 C38 23 45 17 53 17 C59 17 63 21 66 26 C69 21 73 17 79 17 C87 17 94 23 94 32 C94 49 66 67 66 67 Z"
            fill="none" stroke="#ffffff" stroke-width="1.8" opacity="0.55"/>
          <path d="M46 25 C42 29 42 35 45 39" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>
        </svg>
      `,
    },
    {
      id: 'spade',
      name: '스페이드',
      tier: 'normal',
      svg: `
        <svg class="symbol-svg" viewBox="0 0 132 88" aria-hidden="true">
          <path d="M66 12 C66 12 96 34 96 50 C96 60 88 66 79 66 C73 66 69 62 67.5 59 L74 76 H58 L64.5 59 C63 62 59 66 53 66 C44 66 36 60 36 50 C36 34 66 12 66 12 Z"
            fill="url(#g-spade-sapphire)" stroke="#0f172a" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M62 24 C54 31 46 39 46 48" fill="none" stroke="#bfdbfe" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>
        </svg>
      `,
    },
    {
      id: 'dia',
      name: '다이아',
      tier: 'normal',
      svg: `
        <svg class="symbol-svg" viewBox="0 0 132 88" aria-hidden="true">
          <polygon points="66,12 96,44 66,76 36,44"
            fill="url(#g-dia-crimson)" stroke="#0f172a" stroke-width="4.5" stroke-linejoin="round"/>
          <polygon points="66,18 83,44 66,44" fill="#ffffff" opacity="0.45"/>
          <polygon points="66,18 49,44 66,44" fill="#fca5a5" opacity="0.35"/>
          <polygon points="66,18 90,44 66,70 42,44" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.45"/>
        </svg>
      `,
    },
    {
      id: 'clover',
      name: '클로버',
      tier: 'normal',
      svg: `
        <svg class="symbol-svg" viewBox="0 0 132 88" aria-hidden="true">
          <path d="M66 49 L73 75 H59 Z" fill="url(#g-clover-emerald)" stroke="#0f172a" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="66" cy="27" r="14" fill="url(#g-clover-emerald)" stroke="#0f172a" stroke-width="4"/>
          <circle cx="49" cy="47" r="14" fill="url(#g-clover-emerald)" stroke="#0f172a" stroke-width="4"/>
          <circle cx="83" cy="47" r="14" fill="url(#g-clover-emerald)" stroke="#0f172a" stroke-width="4"/>
          <circle cx="66" cy="42" r="10" fill="url(#g-clover-emerald)"/>
          <circle cx="62" cy="22" r="4" fill="#ffffff" opacity="0.6"/>
          <circle cx="45" cy="42" r="3.5" fill="#ffffff" opacity="0.45"/>
        </svg>
      `,
    },
  ];

  const HIGH_SYMBOLS = SYMBOLS.filter((s) => s.tier === 'high');
  const NORMAL_SYMBOLS = SYMBOLS.filter((s) => s.tier === 'normal');
  const SYMBOL_INDEX = Object.fromEntries(SYMBOLS.map((s, i) => [s.id, i]));

  /* =========================================================================
   * 2. Persistent State & Safe Storage
   * ========================================================================= */
  const STORAGE_KEY = 'school_pachinko_roulette_v2';
  const PIN_SALT = 'f777-booth-v1:';
  const DEFAULT_PIN_HASH = 'e55021910109e300';

  function hashPin(pin) {
    const str = PIN_SALT + String(pin);
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= c + i;
      h2 = Math.imul(h2, 0x85ebca6b);
    }
    return (h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0');
  }

  const DEFAULT_STATE = {
    probs: { tier7: 10, tier4: 30, tier3: 60 },
    stock: 100,
    showStock: false,
    isMuted: false,
    dryRunTest: true,
    pinHash: DEFAULT_PIN_HASH,
    stats: {
      totalSpins: 0,
      totalSnacks: 0,
      tier7Count: 0,
      tier4Count: 0,
      tier3Count: 0,
    },
  };

  function safeNonNegNum(val, fallback) {
    const n = Number(val);
    return Number.isFinite(n) && n >= 0 ? n : fallback;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        probs: {
          tier7: safeNonNegNum(parsed?.probs?.tier7, 10),
          tier4: safeNonNegNum(parsed?.probs?.tier4, 30),
          tier3: safeNonNegNum(parsed?.probs?.tier3, 60),
        },
        stock: Math.floor(safeNonNegNum(parsed?.stock, 100)),
        showStock: Boolean(parsed?.showStock ?? false),
        isMuted: Boolean(parsed?.isMuted ?? false),
        dryRunTest: Boolean(parsed?.dryRunTest ?? true),
        pinHash: typeof parsed?.pinHash === 'string' && parsed.pinHash.length === 16
          ? parsed.pinHash
          : DEFAULT_PIN_HASH,
        stats: {
          totalSpins: Math.floor(safeNonNegNum(parsed?.stats?.totalSpins, 0)),
          totalSnacks: Math.floor(safeNonNegNum(parsed?.stats?.totalSnacks, 0)),
          tier7Count: Math.floor(safeNonNegNum(parsed?.stats?.tier7Count, 0)),
          tier4Count: Math.floor(safeNonNegNum(parsed?.stats?.tier4Count, 0)),
          tier3Count: Math.floor(safeNonNegNum(parsed?.stats?.tier3Count, 0)),
        },
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  const state = loadState();

  /* =========================================================================
   * 3. Web Audio API Synthesizer (Zero External Audio Files)
   * ========================================================================= */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
    }

    ensureContext() {
      if (state.isMuted) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.42;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playTone(freq, duration, type = 'sine', gainVal = 0.25, startOffset = 0, endFreq = null) {
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
      }

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(gainVal, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playClick() {
      this.playTone(760, 0.055, 'triangle', 0.22, 0, 420);
    }

    playLeverPull() {
      this.playTone(220, 0.09, 'sawtooth', 0.16, 0, 440);
      this.playTone(540, 0.08, 'triangle', 0.22, 0.07, 880);
    }

    playSpinTick(pitchFactor = 1) {
      this.playTone(460 * pitchFactor, 0.032, 'square', 0.07, 0, 260 * pitchFactor);
    }

    playReelStop(reelIndex) {
      const baseFreq = [165, 196, 240][reelIndex] || 180;
      this.playTone(baseFreq, 0.14, 'triangle', 0.38, 0, 75);
      this.playTone(baseFreq * 3, 0.07, 'square', 0.14, 0.01, baseFreq * 2);
    }

    playReachAlert() {
      // Dramatic rising arcade reach siren
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        this.playTone(n, 0.16, 'sawtooth', 0.18, idx * 0.075);
        this.playTone(n * 1.5, 0.16, 'triangle', 0.12, idx * 0.075);
      });
    }

    playWin(tier) {
      if (tier === 3) {
        const melody = [523.25, 659.25, 783.99, 1046.5];
        melody.forEach((f, i) => {
          this.playTone(f, 0.24, 'triangle', 0.28, i * 0.09);
        });
      } else if (tier === 4) {
        const melody = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
        melody.forEach((f, i) => {
          this.playTone(f, 0.26, 'sawtooth', 0.16, i * 0.08);
          this.playTone(f * 0.5, 0.26, 'triangle', 0.2, i * 0.08);
        });
      } else {
        // Tier 7 JACKPOT fanfare
        const fanfare = [
          { f: 523.25, t: 0.0, d: 0.15 },
          { f: 659.25, t: 0.1, d: 0.15 },
          { f: 783.99, t: 0.2, d: 0.15 },
          { f: 1046.5, t: 0.32, d: 0.32 },
          { f: 783.99, t: 0.56, d: 0.14 },
          { f: 1046.5, t: 0.7, d: 0.55 },
          { f: 1318.51, t: 0.72, d: 0.55 },
          { f: 1567.98, t: 0.74, d: 0.6 },
        ];
        fanfare.forEach((n) => {
          this.playTone(n.f, n.d, 'sawtooth', 0.18, n.t);
          this.playTone(n.f * 0.5, n.d, 'triangle', 0.26, n.t);
        });
      }
    }
  }

  const audio = new SoundEngine();

  /* =========================================================================
   * 4. Confetti & Fireworks Canvas Engine
   * ========================================================================= */
  class FxEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.rafId = null;
      this.resize();
      window.addEventListener('resize', () => this.resize());
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = this.w * dpr;
      this.canvas.height = this.h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    burstConfetti(count = 70, palette = ['#00f0ff', '#ff2e93', '#ffd54a', '#a855f7', '#34d399']) {
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const speed = 6 + Math.random() * 11;
        this.particles.push({
          kind: 'confetti',
          x: this.w * (0.2 + Math.random() * 0.6),
          y: this.h * 0.55,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          size: 6 + Math.random() * 7,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.25,
          color: palette[Math.floor(Math.random() * palette.length)],
          life: 1,
          decay: 0.008 + Math.random() * 0.006,
          gravity: 0.24,
        });
      }
      this.startLoop();
    }

    launchFirework(x, y) {
      const palette = ['#ffd54a', '#ff2e93', '#00f0ff', '#fff', '#a855f7'];
      const color = palette[Math.floor(Math.random() * palette.length)];
      const sparks = 46;
      for (let i = 0; i < sparks; i++) {
        const angle = (Math.PI * 2 * i) / sparks + (Math.random() - 0.5) * 0.15;
        const speed = 2.5 + Math.random() * 6.5;
        this.particles.push({
          kind: 'spark',
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 3 + Math.random() * 2.5,
          color,
          life: 1,
          decay: 0.016 + Math.random() * 0.01,
          gravity: 0.08,
        });
      }
      this.startLoop();
    }

    triggerTierFx(tier) {
      if (tier === 3) {
        this.burstConfetti(42, ['#00f0ff', '#34d399', '#e0f2fe']);
      } else if (tier === 4) {
        this.burstConfetti(90, ['#a855f7', '#ffd54a', '#ff2e93', '#38bdf8']);
      } else {
        // Tier 7: Mega fireworks + confetti
        this.burstConfetti(160);
        const spots = [
          [0.22, 0.28],
          [0.78, 0.26],
          [0.5, 0.2],
          [0.32, 0.42],
          [0.68, 0.4],
        ];
        spots.forEach(([px, py], idx) => {
          setTimeout(() => {
            this.launchFirework(this.w * px, this.h * py);
          }, idx * 240);
        });
      }
    }

    startLoop() {
      if (this.rafId !== null) return;
      const tick = () => {
        this.ctx.clearRect(0, 0, this.w, this.h);
        for (let i = this.particles.length - 1; i >= 0; i--) {
          const p = this.particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.gravity;
          p.life -= p.decay;

          if (p.life <= 0 || p.y > this.h + 40) {
            this.particles.splice(i, 1);
            continue;
          }

          this.ctx.save();
          this.ctx.globalAlpha = Math.max(0, p.life);
          this.ctx.fillStyle = p.color;

          if (p.kind === 'confetti') {
            p.rot += p.vRot;
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.rot);
            this.ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
          } else {
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
          }
          this.ctx.restore();
        }

        if (this.particles.length > 0) {
          this.rafId = requestAnimationFrame(tick);
        } else {
          this.rafId = null;
        }
      };
      this.rafId = requestAnimationFrame(tick);
    }
  }

  /* =========================================================================
   * 5. DOM References & Initial Setup
   * ========================================================================= */
  const el = {
    cabinet: document.getElementById('cabinet'),
    statusBanner: document.getElementById('status-banner'),
    statusText: document.querySelector('#status-banner .status-text'),
    screenGlow: document.getElementById('screen-glow'),
    stockPill: document.getElementById('stock-pill'),
    hudStockValue: document.getElementById('hud-stock-value'),
    btnMute: document.getElementById('btn-mute'),
    iconSoundOn: document.getElementById('icon-sound-on'),
    iconSoundOff: document.getElementById('icon-sound-off'),
    btnFullscreen: document.getElementById('btn-fullscreen'),
    secretAdminZone: document.getElementById('secret-admin-zone'),
    btnSpin: document.getElementById('btn-spin'),
    leverArm: document.getElementById('lever-arm'),
    leverKnob: document.getElementById('lever-knob'),
    reelFrames: [0, 1, 2].map((i) => document.getElementById(`reel-frame-${i}`)),
    reelStrips: [0, 1, 2].map((i) => document.getElementById(`reel-strip-${i}`)),
    resultModal: document.getElementById('result-modal'),
    resultCard: document.getElementById('result-card'),
    resultBadge: document.getElementById('result-badge'),
    resultTitle: document.getElementById('result-title'),
    resultSymbols: document.getElementById('result-symbols'),
    resultMessage: document.getElementById('result-message'),
    btnCloseResult: document.getElementById('btn-close-result'),
    adminModal: document.getElementById('admin-modal'),
    btnCloseAdmin: document.getElementById('btn-close-admin'),
    inputProb7: document.getElementById('input-prob-7'),
    inputProb4: document.getElementById('input-prob-4'),
    inputProb3: document.getElementById('input-prob-3'),
    probSumBadge: document.getElementById('prob-sum-badge'),
    probError: document.getElementById('prob-error'),
    btnSaveProbs: document.getElementById('btn-save-probs'),
    btnAutofillProb3: document.getElementById('btn-autofill-prob3'),
    btnResetProbs: document.getElementById('btn-reset-probs'),
    chkShowStock: document.getElementById('chk-show-stock'),
    inputStock: document.getElementById('input-stock'),
    btnApplyStock: document.getElementById('btn-apply-stock'),
    statTotalSpins: document.getElementById('stat-total-spins'),
    statTotalSnacks: document.getElementById('stat-total-snacks'),
    statTier7: document.getElementById('stat-tier-7'),
    statTier4: document.getElementById('stat-tier-4'),
    statTier3: document.getElementById('stat-tier-3'),
    btnResetStats: document.getElementById('btn-reset-stats'),
    chkDryRun: document.getElementById('chk-dry-run'),
    inputNewPin: document.getElementById('input-new-pin'),
    btnChangePin: document.getElementById('btn-change-pin'),
    pinChangeStatus: document.getElementById('pin-change-status'),
    pinModal: document.getElementById('pin-modal'),
    pinForm: document.getElementById('pin-form'),
    btnClosePin: document.getElementById('btn-close-pin'),
    inputPinUnlock: document.getElementById('input-pin-unlock'),
    pinError: document.getElementById('pin-error'),
  };

  const fx = new FxEngine(document.getElementById('fx-canvas'));

  // Build reel strips (6 full symbol cycles per reel, pure iconic artwork with no text labels)
  const STRIP_CYCLES = 6;
  const N = SYMBOLS.length;
  el.reelStrips.forEach((strip) => {
    const frag = document.createDocumentFragment();
    for (let c = 0; c < STRIP_CYCLES; c++) {
      SYMBOLS.forEach((sym) => {
        const cell = document.createElement('div');
        cell.className = 'reel-cell';
        cell.innerHTML = sym.svg;
        frag.appendChild(cell);
      });
    }
    strip.appendChild(frag);
  });

  /* =========================================================================
   * 6. Reel Geometry & Pre-Determined Roulette Logic
   * ========================================================================= */
  let isSpinning = false;
  let currentSymbolIndices = [0, 0, 0]; // Start on 7-7-7 showcase
  let reelSpinDistances = [0, 0, 0];

  function getCellHeight() {
    const firstCell = el.reelStrips[0].firstElementChild;
    return firstCell ? firstCell.getBoundingClientRect().height : 110;
  }

  function targetModForSymbol(symIdx, cellH) {
    return ((N - symIdx + 1) % N) * cellH;
  }

  function applyReelDistance(reelIndex, distPx, cellH) {
    const cyclePx = N * cellH;
    const modDist = ((distPx % cyclePx) + cyclePx) % cyclePx;
    const offsetPx = cyclePx * 2 - modDist;
    el.reelStrips[reelIndex].style.transform = `translate3d(0, -${offsetPx.toFixed(2)}px, 0)`;
  }

  function snapIdleReelsToCurrent() {
    if (isSpinning) return;
    const cellH = getCellHeight();
    for (let i = 0; i < 3; i++) {
      const mod = targetModForSymbol(currentSymbolIndices[i], cellH);
      reelSpinDistances[i] = mod;
      applyReelDistance(i, mod, cellH);
    }
  }

  window.addEventListener('resize', snapIdleReelsToCurrent);

  /**
   * Step 1: Pre-determine winning tier by weighted probability (0% lose chance).
   */
  function rollWinningTier() {
    const { tier7, tier4 } = state.probs;
    const r = Math.random() * 100;
    if (r < tier7) return 7;
    if (r < tier7 + tier4) return 4;
    return 3;
  }

  /**
   * Step 2: Inverse-generate [sym1, sym2, sym3] matching the decided tier.
   * Reel 1 & Reel 2 always match first so Reel 3 enters authentic Reach mode.
   */
  function generateComboForTier(tier, forceSeven = false) {
    const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

    if (tier === 7) {
      // 65% iconic 7-7-7, 35% any other 3-of-a-kind (or 100% 7-7-7 when forced via hidden jackpot key)
      const sym = forceSeven || Math.random() < 0.65 ? SYMBOLS[0] : pickRandom(SYMBOLS);
      return [sym, sym, sym];
    }

    if (tier === 4) {
      const pairSym = pickRandom(HIGH_SYMBOLS);
      const others = SYMBOLS.filter((s) => s.id !== pairSym.id);
      const thirdSym = pickRandom(others);
      return [pairSym, pairSym, thirdSym];
    }

    // tier === 3
    const pairSym = pickRandom(NORMAL_SYMBOLS);
    const others = SYMBOLS.filter((s) => s.id !== pairSym.id);
    const thirdSym = pickRandom(others);
    return [pairSym, pairSym, thirdSym];
  }

  /* =========================================================================
   * 7. Spin Orchestration (Sequential Stop + Reach Deceleration)
   * ========================================================================= */
  function setStatus(text, isReach = false) {
    el.statusText.textContent = text;
    el.statusBanner.classList.toggle('reach', isReach);
  }

  function clearVisualStates() {
    el.cabinet.classList.remove('spinning', 'reach-active');
    el.screenGlow.className = 'screen-glow';
    el.reelFrames.forEach((f) => {
      f.classList.remove('locked', 'reach-pair', 'reach-target', 'fast-spin');
    });
  }

  function spin(forcedTier = null, isTestRun = false, forceSeven = false) {
    if (isSpinning) return;
    if (!el.resultModal.classList.contains('hidden')) return;

    isSpinning = true;
    el.btnSpin.disabled = true;
    clearVisualStates();

    const tier = forcedTier ?? rollWinningTier();
    const combo = generateComboForTier(tier, forceSeven);
    const targetIndices = combo.map((s) => SYMBOL_INDEX[s.id]);

    const cellH = getCellHeight();
    const cyclePx = N * cellH;
    const fastSpeed = 23 * cellH; // px per second during high-speed spin

    const T_STOP_0 = 1050;
    const T_STOP_1 = 1750;
    const T_STOP_2 = 4050;

    // Normalize starting distances to current cellH
    const startDist = [0, 1, 2].map((i) => targetModForSymbol(currentSymbolIndices[i], cellH));

    // Precompute exact stopping distances for Reel 0 & Reel 1
    const computeExactStop = (start, minDist, targetIdx) => {
      const mod = targetModForSymbol(targetIdx, cellH);
      const minEnd = start + minDist;
      const rem = ((minEnd % cyclePx) + cyclePx) % cyclePx;
      const delta = (mod - rem + cyclePx) % cyclePx;
      return minEnd + delta;
    };

    const endDist0 = computeExactStop(startDist[0], fastSpeed * 0.92, targetIndices[0]);
    const endDist1 = computeExactStop(startDist[1], fastSpeed * 1.55, targetIndices[1]);

    // For Reel 2, compute distance at T_STOP_1 (start of Reach) and add ~1.85 cycles for smooth slowdown
    const reachStartDist2 = startDist[2] + fastSpeed * (T_STOP_1 / 1000);
    const endDist2 = computeExactStop(reachStartDist2, cyclePx * 1.85, targetIndices[2]);

    el.cabinet.classList.add('spinning');
    el.reelFrames.forEach((f) => f.classList.add('fast-spin'));
    setStatus('SPINNING...');

    const startTime = performance.now();
    let stopped0 = false;
    let stopped1 = false;
    let lastTickStep = [0, 0, 0];

    const easeOutBackSoft = (t) => {
      const c1 = 1.15;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    };

    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const frame = (now) => {
      const elapsed = now - startTime;

      // Reel 0
      if (elapsed < T_STOP_0) {
        const p = elapsed / T_STOP_0;
        const d = startDist[0] + (endDist0 - startDist[0]) * easeOutBackSoft(p);
        if (p > 0.72) el.reelFrames[0].classList.remove('fast-spin');
        applyReelDistance(0, d, cellH);
        const step = Math.floor(d / cellH);
        if (step !== lastTickStep[0]) {
          lastTickStep[0] = step;
          audio.playSpinTick(1.0);
        }
      } else if (!stopped0) {
        stopped0 = true;
        applyReelDistance(0, endDist0, cellH);
        el.reelFrames[0].classList.remove('fast-spin');
        el.reelFrames[0].classList.add('locked');
        audio.playReelStop(0);
      }

      // Reel 1
      if (elapsed < T_STOP_1) {
        const p = elapsed / T_STOP_1;
        // Fast steady phase then quick settle
        const eased = p < 0.7 ? p * 1.15 : 0.805 + 0.195 * easeOutBackSoft((p - 0.7) / 0.3);
        const d = startDist[1] + (endDist1 - startDist[1]) * Math.min(1.04, eased);
        if (p > 0.82) el.reelFrames[1].classList.remove('fast-spin');
        applyReelDistance(1, d, cellH);
      } else if (!stopped1) {
        stopped1 = true;
        applyReelDistance(1, endDist1, cellH);
        el.reelFrames[1].classList.remove('fast-spin');
        el.reelFrames[0].classList.add('reach-pair');
        el.reelFrames[1].classList.add('locked', 'reach-pair');
        el.reelFrames[2].classList.add('reach-target');
        el.cabinet.classList.add('reach-active');
        setStatus(`REACH · ${combo[0].name}!!`, true);
        audio.playReelStop(1);
        setTimeout(() => audio.playReachAlert(), 80);
      }

      // Reel 2 (Fast until T_STOP_1, then dramatic Reach deceleration until T_STOP_2)
      if (elapsed < T_STOP_1) {
        const d = startDist[2] + fastSpeed * (elapsed / 1000);
        applyReelDistance(2, d, cellH);
      } else if (elapsed < T_STOP_2) {
        const reachProgress = (elapsed - T_STOP_1) / (T_STOP_2 - T_STOP_1);
        const d = reachStartDist2 + (endDist2 - reachStartDist2) * easeOutQuart(reachProgress);
        if (reachProgress > 0.18) {
          el.reelFrames[2].classList.remove('fast-spin');
        }
        applyReelDistance(2, d, cellH);

        // Slowing tick audio synced to each symbol crossing during Reach
        const step = Math.floor(d / cellH);
        if (step !== lastTickStep[2]) {
          lastTickStep[2] = step;
          audio.playSpinTick(1.25 - reachProgress * 0.45);
        }
      } else {
        // Final lock on Reel 2
        applyReelDistance(2, endDist2, cellH);
        el.reelFrames[2].classList.remove('fast-spin', 'reach-target');
        el.reelFrames[2].classList.add('locked');
        el.cabinet.classList.remove('spinning');
        currentSymbolIndices = targetIndices;
        audio.playReelStop(2);
        finishSpin(tier, combo, isTestRun);
        return;
      }

      requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  }

  function finishSpin(tier, combo, isTestRun) {
    const shouldRecord = !(isTestRun && state.dryRunTest);
    if (shouldRecord) {
      state.stock = Math.max(0, state.stock - tier);
      state.stats.totalSpins += 1;
      state.stats.totalSnacks += tier;
      if (tier === 7) state.stats.tier7Count += 1;
      else if (tier === 4) state.stats.tier4Count += 1;
      else state.stats.tier3Count += 1;
      saveState();
      renderAdminAndHud();
    }

    // Visual glow + particle FX + fanfare
    el.screenGlow.className = `screen-glow tier-${tier}`;
    fx.triggerTierFx(tier);
    audio.playWin(tier);

    if (tier === 7) {
      setStatus('FEVER 777!!', true);
    } else if (tier === 4) {
      setStatus('HIGH WIN!', false);
    } else {
      setStatus('LUCKY WIN!', false);
    }

    setTimeout(() => {
      showResultModal(tier, combo, isTestRun && state.dryRunTest);
      isSpinning = false;
      el.btnSpin.disabled = false;
    }, 520);
  }

  /* =========================================================================
   * 8. Result Modal
   * ========================================================================= */
  function showResultModal(tier, combo, isDryRun) {
    el.resultCard.className = `result-card tier-${tier}`;

    if (tier === 7) {
      el.resultBadge.textContent = isDryRun ? 'TEST · FEVER 777!' : '1등 · MEGA FEVER!';
      el.resultTitle.textContent = '대박! 3개 모두 일치!';
      el.resultMessage.textContent = '최고 등급에 당첨되었습니다! 축하합니다!';
    } else if (tier === 4) {
      el.resultBadge.textContent = isDryRun ? 'TEST · HIGH WIN!' : '2등 · HIGH WIN!';
      el.resultTitle.textContent = '축하합니다! 고배당 당첨!';
      el.resultMessage.textContent = '고배당 심볼 2개가 일치했습니다!';
    } else {
      el.resultBadge.textContent = isDryRun ? 'TEST · LUCKY!' : '3등 · LUCKY WIN!';
      el.resultTitle.textContent = '축하합니다! 당첨!';
      el.resultMessage.textContent = '심볼 2개가 일치했습니다!';
    }

    el.resultSymbols.innerHTML = combo
      .map((sym) => `<div class="result-sym-chip">${sym.svg}</div>`)
      .join('');

    el.resultModal.classList.remove('hidden');
  }

  function closeResultModal() {
    if (el.resultModal.classList.contains('hidden')) return;
    audio.playClick();
    el.resultModal.classList.add('hidden');
    clearVisualStates();
    setStatus('READY', false);
  }

  /* =========================================================================
   * 9. Pullable Mechanical Lever Interaction
   * ========================================================================= */
  let leverDragging = false;
  let leverStartY = 0;
  const MAX_LEVER_PULL = 84;

  function triggerAnimatedLeverSpin() {
    if (isSpinning || !el.resultModal.classList.contains('hidden')) return;
    audio.playLeverPull();
    el.leverArm.classList.remove('dragging');
    el.leverArm.style.transform = `translateX(-50%) translateY(${MAX_LEVER_PULL}px)`;
    setTimeout(() => {
      el.leverArm.style.transform = 'translateX(-50%) translateY(0px)';
    }, 240);
    spin();
  }

  el.leverKnob.addEventListener('pointerdown', (e) => {
    if (isSpinning || !el.resultModal.classList.contains('hidden')) return;
    leverDragging = true;
    leverStartY = e.clientY;
    el.leverArm.classList.add('dragging');
    el.leverKnob.setPointerCapture(e.pointerId);
  });

  el.leverKnob.addEventListener('pointermove', (e) => {
    if (!leverDragging) return;
    const dy = Math.max(0, Math.min(MAX_LEVER_PULL, e.clientY - leverStartY));
    el.leverArm.style.transform = `translateX(-50%) translateY(${dy}px)`;
  });

  const endLeverDrag = (e) => {
    if (!leverDragging) return;
    leverDragging = false;
    const dy = Math.max(0, Math.min(MAX_LEVER_PULL, e.clientY - leverStartY));
    el.leverArm.classList.remove('dragging');
    el.leverArm.style.transform = 'translateX(-50%) translateY(0px)';

    // Either pulled down > 42px OR simple tap/click (< 8px move) triggers spin
    if (dy >= 42 || dy < 8) {
      if (dy < 8) {
        triggerAnimatedLeverSpin();
      } else {
        audio.playLeverPull();
        spin();
      }
    }
  };

  el.leverKnob.addEventListener('pointerup', endLeverDrag);
  el.leverKnob.addEventListener('pointercancel', endLeverDrag);

  /* =========================================================================
   * 10. Staff Admin Panel & HUD Sync
   * ========================================================================= */
  function renderAdminAndHud() {
    // Top HUD Stock
    el.hudStockValue.textContent = String(state.stock);
    el.stockPill.classList.toggle('hidden', !state.showStock);
    el.stockPill.classList.toggle('low-stock', state.stock <= 10);

    // Mute Icon
    el.btnMute.classList.toggle('muted', state.isMuted);
    el.iconSoundOn.classList.toggle('hidden', state.isMuted);
    el.iconSoundOff.classList.toggle('hidden', !state.isMuted);

    // Admin Inputs
    el.inputProb7.value = String(state.probs.tier7);
    el.inputProb4.value = String(state.probs.tier4);
    el.inputProb3.value = String(state.probs.tier3);
    validateProbInputs();

    el.inputStock.value = String(state.stock);
    el.chkShowStock.checked = state.showStock;
    el.chkDryRun.checked = state.dryRunTest;

    // Stats
    const { totalSpins, totalSnacks, tier7Count, tier4Count, tier3Count } = state.stats;
    const pct = (c) => (totalSpins > 0 ? `${((c / totalSpins) * 100).toFixed(1)}%` : '0%');
    el.statTotalSpins.textContent = `${totalSpins}회`;
    el.statTotalSnacks.textContent = `${totalSnacks}개`;
    el.statTier7.textContent = `${tier7Count}회 (${pct(tier7Count)})`;
    el.statTier4.textContent = `${tier4Count}회 (${pct(tier4Count)})`;
    el.statTier3.textContent = `${tier3Count}회 (${pct(tier3Count)})`;
  }

  function validateProbInputs() {
    const p7 = Number(el.inputProb7.value) || 0;
    const p4 = Number(el.inputProb4.value) || 0;
    const p3 = Number(el.inputProb3.value) || 0;
    const sum = p7 + p4 + p3;
    const valid = p7 >= 0 && p4 >= 0 && p3 >= 0 && sum === 100;

    el.probSumBadge.textContent = `합계: ${sum}%`;
    el.probSumBadge.className = `sum-badge ${valid ? 'valid' : 'invalid'}`;
    el.probError.classList.toggle('hidden', valid);
    el.btnSaveProbs.disabled = !valid;
    return { valid, p7, p4, p3 };
  }

  let pinAttempts = 0;
  let pinLockedUntil = 0;

  function openPinModal() {
    audio.playClick();
    el.inputPinUnlock.value = '';
    el.pinError.classList.add('hidden');
    el.pinModal.classList.remove('hidden');
    setTimeout(() => el.inputPinUnlock.focus(), 30);
  }

  function closePinModal() {
    audio.playClick();
    el.inputPinUnlock.value = '';
    el.pinModal.classList.add('hidden');
  }

  function openAdminModal() {
    audio.playClick();
    renderAdminAndHud();
    el.pinChangeStatus.textContent = '';
    el.inputNewPin.value = '';
    el.adminModal.classList.remove('hidden');
  }

  function closeAdminModal() {
    audio.playClick();
    el.adminModal.classList.add('hidden');
  }

  el.pinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const now = Date.now();
    if (now < pinLockedUntil) {
      const waitSec = Math.ceil((pinLockedUntil - now) / 1000);
      el.pinError.textContent = `잠금 상태입니다. ${waitSec}초 후 다시 시도하세요.`;
      el.pinError.classList.remove('hidden');
      return;
    }

    const entered = el.inputPinUnlock.value.trim();
    if (!entered) return;

    if (hashPin(entered) === state.pinHash) {
      pinAttempts = 0;
      el.pinModal.classList.add('hidden');
      el.inputPinUnlock.value = '';
      openAdminModal();
    } else {
      pinAttempts += 1;
      el.inputPinUnlock.value = '';
      if (pinAttempts >= 5) {
        pinLockedUntil = now + 15000;
        pinAttempts = 0;
        el.pinError.textContent = '5회 오류로 15초간 잠금됩니다.';
      } else {
        el.pinError.textContent = `PIN이 일치하지 않습니다. (${pinAttempts}/5)`;
      }
      el.pinError.classList.remove('hidden');
    }
  });

  el.btnChangePin.addEventListener('click', () => {
    const nextPin = el.inputNewPin.value.trim();
    if (nextPin.length < 4 || nextPin.length > 12) {
      el.pinChangeStatus.textContent = '4~12자리로 입력하세요.';
      el.pinChangeStatus.style.color = '#fca5a5';
      return;
    }
    state.pinHash = hashPin(nextPin);
    saveState();
    el.inputNewPin.value = '';
    el.pinChangeStatus.textContent = 'PIN 변경 완료!';
    el.pinChangeStatus.style.color = '#6ee7b7';
    audio.playClick();
  });

  [el.inputProb7, el.inputProb4, el.inputProb3].forEach((inp) => {
    inp.addEventListener('input', validateProbInputs);
  });

  el.btnSaveProbs.addEventListener('click', () => {
    const { valid, p7, p4, p3 } = validateProbInputs();
    if (!valid) return;
    state.probs = { tier7: p7, tier4: p4, tier3: p3 };
    saveState();
    audio.playClick();
    el.probSumBadge.textContent = '적용 완료! (100%)';
  });

  el.btnAutofillProb3.addEventListener('click', () => {
    const p7 = Math.max(0, Math.min(100, Number(el.inputProb7.value) || 0));
    const p4 = Math.max(0, Math.min(100 - p7, Number(el.inputProb4.value) || 0));
    el.inputProb7.value = String(p7);
    el.inputProb4.value = String(p4);
    el.inputProb3.value = String(100 - p7 - p4);
    validateProbInputs();
    audio.playClick();
  });

  el.btnResetProbs.addEventListener('click', () => {
    el.inputProb7.value = '10';
    el.inputProb4.value = '30';
    el.inputProb3.value = '60';
    state.probs = { tier7: 10, tier4: 30, tier3: 60 };
    saveState();
    validateProbInputs();
    audio.playClick();
  });

  document.querySelectorAll('[data-add-stock]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const add = Number(btn.getAttribute('data-add-stock')) || 0;
      const cur = Math.max(0, Number(el.inputStock.value) || 0);
      el.inputStock.value = String(cur + add);
      state.stock = cur + add;
      saveState();
      renderAdminAndHud();
      audio.playClick();
    });
  });

  el.btnApplyStock.addEventListener('click', () => {
    state.stock = Math.max(0, Math.floor(Number(el.inputStock.value) || 0));
    saveState();
    renderAdminAndHud();
    audio.playClick();
  });

  el.chkShowStock.addEventListener('change', () => {
    state.showStock = el.chkShowStock.checked;
    saveState();
    renderAdminAndHud();
  });

  el.chkDryRun.addEventListener('change', () => {
    state.dryRunTest = el.chkDryRun.checked;
    saveState();
  });

  el.btnResetStats.addEventListener('click', () => {
    state.stats = {
      totalSpins: 0,
      totalSnacks: 0,
      tier7Count: 0,
      tier4Count: 0,
      tier3Count: 0,
    };
    saveState();
    renderAdminAndHud();
    audio.playClick();
  });

  document.querySelectorAll('[data-test-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tier = Number(btn.getAttribute('data-test-tier'));
      el.adminModal.classList.add('hidden');
      el.resultModal.classList.add('hidden');
      spin(tier, true);
    });
  });

  /* =========================================================================
   * 11. Global Button & Keyboard Shortcuts
   * ========================================================================= */
  let isJKeyHeld = false;

  el.btnSpin.addEventListener('click', () => {
    audio.playClick();
    if (isJKeyHeld) {
      spin(7, false, true);
    } else {
      spin();
    }
  });

  el.btnCloseResult.addEventListener('click', closeResultModal);
  el.resultModal.addEventListener('click', (e) => {
    if (e.target === el.resultModal) closeResultModal();
  });

  el.btnClosePin.addEventListener('click', closePinModal);
  el.pinModal.addEventListener('click', (e) => {
    if (e.target === el.pinModal) closePinModal();
  });

  // Invisible top-left 5-tap zone for touch devices without keyboard
  let secretTapCount = 0;
  let secretTapTimer = null;
  el.secretAdminZone.addEventListener('click', () => {
    secretTapCount += 1;
    clearTimeout(secretTapTimer);
    if (secretTapCount >= 5) {
      secretTapCount = 0;
      openPinModal();
      return;
    }
    secretTapTimer = setTimeout(() => {
      secretTapCount = 0;
    }, 2500);
  });

  el.btnCloseAdmin.addEventListener('click', closeAdminModal);
  el.adminModal.addEventListener('click', (e) => {
    if (e.target === el.adminModal) closeAdminModal();
  });

  el.btnMute.addEventListener('click', () => {
    state.isMuted = !state.isMuted;
    saveState();
    renderAdminAndHud();
    if (!state.isMuted) audio.playClick();
  });

  el.btnFullscreen.addEventListener('click', () => {
    audio.playClick();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyJ') {
      isJKeyHeld = true;
    }

    // Staff Panel Shortcut: Ctrl + Shift + S (opens PIN lock; works even in Korean IME via e.code)
    if (e.ctrlKey && e.shiftKey && e.code === 'KeyS') {
      e.preventDefault();
      if (!el.adminModal.classList.contains('hidden')) {
        closeAdminModal();
      } else if (!el.pinModal.classList.contains('hidden')) {
        closePinModal();
      } else {
        openPinModal();
      }
      return;
    }

    if (e.key === 'Escape') {
      if (!el.pinModal.classList.contains('hidden')) closePinModal();
      else if (!el.adminModal.classList.contains('hidden')) closeAdminModal();
      else if (!el.resultModal.classList.contains('hidden')) closeResultModal();
      return;
    }

    // Ignore Space/Enter spin triggers while typing inside PIN or admin modal
    if (!el.pinModal.classList.contains('hidden') || !el.adminModal.classList.contains('hidden')) return;

    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      if (e.repeat) return;
      if (!el.resultModal.classList.contains('hidden')) {
        closeResultModal();
      } else if (!isSpinning) {
        audio.playClick();
        if (e.code === 'Space' && isJKeyHeld) {
          // Hidden guaranteed 777 jackpot key: hold J + press Space
          spin(7, false, true);
        } else {
          spin();
        }
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'KeyJ') {
      isJKeyHeld = false;
    }
  });

  window.addEventListener('blur', () => {
    isJKeyHeld = false;
  });

  // Initial render & reel alignment
  renderAdminAndHud();
  requestAnimationFrame(snapIdleReelsToCurrent);
})();
