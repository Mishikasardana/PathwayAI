<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>PathwayAI — README</title>
<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Fraunces:ital,wght@0,300;0,700;0,900;1,300;1,700&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  :root {
    --bg:        #f5f3ee;
    --surface:   #ffffff;
    --surface2:  #f0ede6;
    --border:    #e2ddd5;
    --ink:       #1a1714;
    --ink2:      #4a453e;
    --muted:     #8c8279;
    --blue:      #1a3faa;
    --blue-lt:   #e8edf8;
    --red:       #c1121f;
    --red-lt:    #fce8ea;
    --amber:     #b45309;
    --amber-lt:  #fef3c7;
    --green:     #166534;
    --green-lt:  #dcfce7;
    --purple:    #6d28d9;
    --purple-lt: #ede9fe;
    --cyan:      #0e7490;
    --cyan-lt:   #cffafe;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--ink);
    font-family: 'DM Sans', sans-serif;
    line-height: 1.65;
    font-size: 15px;
  }

  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: radial-gradient(circle, #c5bfb5 1px, transparent 1px);
    background-size: 28px 28px;
    opacity: 0.45;
    pointer-events: none;
    z-index: 0;
  }

  .wrap {
    max-width: 900px;
    margin: 0 auto;
    padding: 0 24px 80px;
    position: relative;
    z-index: 1;
  }

  /* ── HERO ── */
  .hero {
    padding: 72px 0 60px;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 32px;
    align-items: start;
    border-bottom: 2px solid var(--border);
  }

  .hero-eye {
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .hero-eye::before {
    content: '';
    display: block;
    width: 20px;
    height: 1px;
    background: var(--muted);
  }

  .hero h1 {
    font-family: 'Fraunces', serif;
    font-size: clamp(2.6rem, 6vw, 4.2rem);
    font-weight: 900;
    line-height: 1.0;
    letter-spacing: -0.03em;
    color: var(--ink);
    margin-bottom: 16px;
  }
  .hero h1 em { font-style: italic; color: var(--blue); }

  .hero-sub {
    font-size: 1rem;
    color: var(--ink2);
    max-width: 480px;
    line-height: 1.65;
    margin-bottom: 24px;
  }

  .hero-links { display: flex; gap: 12px; flex-wrap: wrap; }

  .link-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 16px;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 600;
    text-decoration: none;
    border: 1.5px solid;
    transition: all 0.15s;
  }
  .link-primary { background: var(--blue); border-color: var(--blue); color: #fff; }
  .link-primary:hover { background: #162f80; }
  .link-secondary { background: transparent; border-color: var(--border); color: var(--ink2); }
  .link-secondary:hover { border-color: var(--blue); color: var(--blue); }

  .hero-meta { display: flex; flex-direction: column; gap: 8px; padding-top: 8px; flex-shrink: 0; }

  .meta-badge {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--surface);
    font-size: 0.75rem;
    white-space: nowrap;
  }
  .meta-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .meta-label { color: var(--muted); }
  .meta-value { font-weight: 600; color: var(--ink); margin-left: auto; padding-left: 12px; }

  /* ── SECTION ── */
  .section { margin-top: 52px; }

  .sec-label {
    font-family: 'DM Mono', monospace;
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--muted);
    margin-bottom: 8px;
  }

  .sec-title {
    font-family: 'Fraunces', serif;
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--ink);
    letter-spacing: -0.02em;
    margin-bottom: 20px;
  }

  /* ── STAT STRIP ── */
  .stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1px;
    background: var(--border);
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
  }
  .stat { background: var(--surface); padding: 22px 16px; text-align: center; }
  .stat-val {
    font-family: 'Fraunces', serif;
    font-size: 1.5rem;
    font-weight: 900;
    line-height: 1;
    margin-bottom: 6px;
    letter-spacing: -0.02em;
  }
  .stat-label {
    font-size: 0.7rem;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    font-family: 'DM Mono', monospace;
  }

  /* ── PROBLEM ── */
  .problem-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

  .prob-card { padding: 18px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); }

  .prob-card.highlight {
    grid-column: 1 / -1;
    background: var(--blue);
    border-color: var(--blue);
    padding: 20px 24px;
  }
  .prob-card.highlight p { color: rgba(255,255,255,0.88); line-height: 1.65; font-size: 0.95rem; }
  .prob-card.highlight strong { color: #fff; }

  .prob-heading { font-weight: 600; font-size: 0.85rem; margin-bottom: 6px; color: var(--ink); }
  .prob-body { font-size: 0.82rem; color: var(--ink2); line-height: 1.55; }

  /* ── FLOW ── */
  .flow {
    display: flex;
    align-items: stretch;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
  }
  .flow-step {
    flex: 1;
    padding: 18px 12px;
    text-align: center;
    border-right: 1px solid var(--border);
    position: relative;
  }
  .flow-step:last-child { border-right: none; }
  .flow-step::after {
    content: '→';
    position: absolute;
    right: -10px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 0.9rem;
    color: var(--muted);
    z-index: 2;
    background: var(--surface);
    padding: 0 2px;
  }
  .flow-step:last-child::after { display: none; }
  .flow-num { font-family: 'DM Mono', monospace; font-size: 0.62rem; color: var(--muted); margin-bottom: 4px; }
  .flow-icon { font-size: 1.2rem; margin-bottom: 6px; }
  .flow-name { font-size: 0.74rem; font-weight: 600; color: var(--ink); line-height: 1.3; }
  .flow-detail { font-size: 0.67rem; color: var(--muted); margin-top: 3px; line-height: 1.4; }

  /* ── FEATURES ── */
  .feat-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }

  .feat-row {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 14px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    transition: border-color 0.15s;
  }
  .feat-row:hover { border-color: var(--blue); }
  .feat-icon { font-size: 1.2rem; flex-shrink: 0; margin-top: 1px; }
  .feat-name { font-size: 0.84rem; font-weight: 600; color: var(--ink); margin-bottom: 3px; }
  .feat-desc { font-size: 0.76rem; color: var(--muted); line-height: 1.5; }

  /* ── TIMELINE ── */
  .timeline {
    display: flex;
    flex-direction: column;
    gap: 0;
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
    background: var(--surface);
  }
  .tl-row { display: grid; grid-template-columns: 110px 1fr; border-bottom: 1px solid var(--border); }
  .tl-row:last-child { border-bottom: none; }

  .tl-time {
    padding: 18px 16px;
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    background: var(--surface2);
  }
  .tl-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
  .tl-label { font-family: 'DM Mono', monospace; font-size: 0.68rem; font-weight: 500; color: var(--ink); }
  .tl-main { padding: 18px 20px; }
  .tl-heading { font-size: 0.85rem; font-weight: 600; color: var(--ink); margin-bottom: 4px; }
  .tl-body { font-size: 0.78rem; color: var(--muted); line-height: 1.55; }

  /* ── CODE BLOCK ── */
  .code-wrap {
    background: var(--ink);
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid rgba(255,255,255,0.06);
  }
  .code-top {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 10px 16px;
    background: rgba(255,255,255,0.04);
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .cdot { width: 10px; height: 10px; border-radius: 50%; }
  .cdot-r { background: #ff5f57; }
  .cdot-y { background: #ffbd2e; }
  .cdot-g { background: #28c840; }
  .c-fname { font-family: 'DM Mono', monospace; font-size: 0.7rem; color: rgba(255,255,255,0.35); margin-left: 6px; }

  pre {
    padding: 18px 20px;
    font-family: 'DM Mono', monospace;
    font-size: 0.76rem;
    line-height: 1.85;
    color: #d4cfca;
    overflow-x: auto;
  }
  .c-dir  { color: #7ec8e3; }
  .c-cm   { color: #6b6458; }
  .c-hi   { color: #f9c784; }

  /* ── STEPS ── */
  .steps-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }

  .step-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    overflow: hidden;
    position: relative;
  }
  .step-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; }
  .step-card.s1::before { background: linear-gradient(90deg, var(--cyan), var(--blue)); }
  .step-card.s2::before { background: linear-gradient(90deg, var(--amber), var(--green)); }

  .step-head {
    padding: 12px 14px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .step-num {
    width: 24px; height: 24px;
    border-radius: 6px;
    display: flex; align-items: center; justify-content: center;
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    font-weight: 500;
    flex-shrink: 0;
  }
  .step-title { font-size: 0.84rem; font-weight: 600; color: var(--ink); }
  .step-port {
    font-family: 'DM Mono', monospace;
    font-size: 0.65rem;
    margin-left: auto;
    padding: 2px 7px;
    border-radius: 4px;
    background: var(--surface2);
    color: var(--muted);
  }
  .step-body { padding: 12px 14px; font-family: 'DM Mono', monospace; font-size: 0.72rem; line-height: 2; color: var(--muted); }
  .step-body .cmd { color: var(--ink); }
  .step-body .cmt { color: #c5bfb5; }

  /* ── API TABLE ── */
  .api-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.82rem;
    background: var(--surface);
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid var(--border);
  }
  .api-table thead { background: var(--surface2); }
  .api-table th {
    padding: 10px 14px;
    text-align: left;
    font-family: 'DM Mono', monospace;
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--muted);
    border-bottom: 1px solid var(--border);
    font-weight: 500;
  }
  .api-table td { padding: 11px 14px; border-bottom: 1px solid #f0ece6; vertical-align: middle; }
  .api-table tr:last-child td { border-bottom: none; }
  .api-table tr:hover td { background: var(--surface2); }

  .method {
    font-family: 'DM Mono', monospace;
    font-size: 0.68rem;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 4px;
    display: inline-block;
  }
  .method-post  { background: var(--green-lt); color: var(--green); }
  .method-patch { background: var(--amber-lt); color: var(--amber); }
  .path-code { font-family: 'DM Mono', monospace; font-size: 0.76rem; color: var(--blue); }

  /* ── ARCH ── */
  .arch-layers { display: flex; flex-direction: column; gap: 1px; border-radius: 12px; overflow: hidden; border: 1px solid var(--border); }
  .arch-layer { display: grid; grid-template-columns: 150px 1fr; background: var(--surface); }
  .arch-layer:nth-child(even) { background: #fafaf8; }
  .arch-side {
    padding: 16px;
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
  }
  .arch-name { font-size: 0.8rem; font-weight: 700; color: var(--ink); }
  .arch-tech { font-family: 'DM Mono', monospace; font-size: 0.67rem; color: var(--muted); }
  .arch-main { padding: 14px 16px; display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
  .arch-chip { padding: 4px 10px; border-radius: 6px; font-size: 0.74rem; font-weight: 500; border: 1px solid; }

  /* ── ENV ── */
  .env-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .env-card { border-radius: 10px; overflow: hidden; border: 1px solid var(--border); background: var(--surface); }
  .env-head {
    padding: 9px 14px;
    background: var(--surface2);
    border-bottom: 1px solid var(--border);
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--ink);
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .env-dot { width: 6px; height: 6px; border-radius: 50%; }
  .env-body { padding: 12px 14px; font-family: 'DM Mono', monospace; font-size: 0.72rem; line-height: 2.1; }
  .ek   { color: var(--blue); }
  .ev   { color: var(--muted); }
  .ereq { color: var(--red); font-size: 0.65rem; }

  /* ── BIZ MODEL ── */
  .biz-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .biz-card {
    padding: 16px;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--surface);
    transition: border-color 0.15s;
  }
  .biz-card:hover { border-color: var(--blue); }
  .biz-label { font-size: 0.68rem; font-family: 'DM Mono', monospace; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); margin-bottom: 6px; }
  .biz-name { font-size: 0.9rem; font-weight: 700; color: var(--ink); margin-bottom: 5px; }
  .biz-desc { font-size: 0.78rem; color: var(--ink2); line-height: 1.55; }
  .biz-amount { font-family: 'Fraunces', serif; font-size: 1.05rem; font-weight: 700; margin-top: 8px; }

  /* ── PRODUCTION ── */
  .prod-list { display: flex; flex-direction: column; gap: 8px; }
  .prod-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 13px 15px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    font-size: 0.84rem;
  }
  .prod-icon { font-size: 1rem; flex-shrink: 0; margin-top: 1px; }
  .prod-text strong { color: var(--ink); display: block; margin-bottom: 2px; font-size: 0.84rem; }
  .prod-text span { color: var(--muted); font-size: 0.77rem; }

  code {
    font-family: 'DM Mono', monospace;
    font-size: 0.75em;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 1px 5px;
    color: var(--blue);
  }

  /* ── NOVELTY ── */
  .novelty-list { display: flex; flex-direction: column; gap: 8px; }
  .novelty-item {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 12px 14px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--surface);
  }
  .novelty-check {
    width: 20px; height: 20px;
    border-radius: 50%;
    background: var(--green-lt);
    color: var(--green);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.7rem;
    flex-shrink: 0;
    margin-top: 1px;
    font-weight: 700;
  }
  .novelty-text strong { color: var(--ink); display: block; margin-bottom: 2px; font-size: 0.84rem; }
  .novelty-text span { color: var(--muted); font-size: 0.77rem; }

  /* ── DIVIDER / FOOTER ── */
  hr { border: none; border-top: 1px solid var(--border); margin: 52px 0 0; }

  .footer {
    padding: 36px 0 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 16px;
  }
  .footer-logo { font-family: 'Fraunces', serif; font-size: 1.2rem; font-weight: 900; color: var(--ink); letter-spacing: -0.02em; }
  .footer-logo span { color: var(--blue); }
  .footer-right { font-size: 0.78rem; color: var(--muted); text-align: right; line-height: 1.7; }

  @media (max-width: 640px) {
    .hero         { grid-template-columns: 1fr; }
    .hero-meta    { flex-direction: row; flex-wrap: wrap; }
    .stats        { grid-template-columns: repeat(2, 1fr); }
    .problem-grid { grid-template-columns: 1fr; }
    .feat-grid    { grid-template-columns: 1fr; }
    .steps-grid   { grid-template-columns: 1fr; }
    .biz-grid     { grid-template-columns: 1fr; }
    .env-grid     { grid-template-columns: 1fr; }
    .arch-layer   { grid-template-columns: 1fr; }
    .arch-side    { border-right: none; border-bottom: 1px solid var(--border); }
    .flow         { flex-direction: column; }
    .flow-step::after { content: '↓'; right: auto; top: auto; bottom: -10px; left: 50%; transform: translateX(-50%); }
    .tl-row       { grid-template-columns: 1fr; }
    .tl-time      { border-right: none; border-bottom: 1px solid var(--border); flex-direction: row; align-items: center; }
  }
</style>
</head>
<body>
<div class="wrap">

  <!-- HERO -->
  <div class="hero">
    <div>
      <div class="hero-eye">Agentic Study-Abroad Copilot · India</div>
      <h1>Pathway<em>AI</em></h1>
      <p class="hero-sub">The first AI agent that remembers a student's entire study-abroad journey and converts them to a loan applicant — with zero human intervention.</p>
      <div class="hero-links">
        <a class="link-pill link-primary" href="http://localhost:5173" target="_blank">↗ Open App</a>
        <a class="link-pill link-secondary" href="http://localhost:3001" target="_blank">⚙ Backend API</a>
        <a class="link-pill link-secondary" href="#quickstart">→ Quick Start</a>
      </div>
    </div>
    <div class="hero-meta">
      <div class="meta-badge">
        <div class="meta-dot" style="background:var(--blue)"></div>
        <span class="meta-label">AI Core</span>
        <span class="meta-value">Claude Sonnet</span>
      </div>
      <div class="meta-badge">
        <div class="meta-dot" style="background:var(--cyan)"></div>
        <span class="meta-label">Frontend</span>
        <span class="meta-value">React + Vite</span>
      </div>
      <div class="meta-badge">
        <div class="meta-dot" style="background:var(--amber)"></div>
        <span class="meta-label">Backend</span>
        <span class="meta-value">Express :3001</span>
      </div>
      <div class="meta-badge">
        <div class="meta-dot" style="background:var(--green)"></div>
        <span class="meta-label">DB Ready</span>
        <span class="meta-value">Supabase</span>
      </div>
    </div>
  </div>

  <!-- STATS -->
  <div class="section">
    <div class="stats">
      <div class="stat">
        <div class="stat-val" style="color:var(--blue)">₹1.5L Cr</div>
        <div class="stat-label">Loan Market</div>
      </div>
      <div class="stat">
        <div class="stat-val" style="color:var(--purple)">7.5 Lakh</div>
        <div class="stat-label">Students / Year</div>
      </div>
      <div class="stat">
        <div class="stat-val" style="color:var(--amber)">12–18 Mo</div>
        <div class="stat-label">Avg Journey</div>
      </div>
      <div class="stat">
        <div class="stat-val" style="color:var(--green)">Zero</div>
        <div class="stat-label">Human Steps</div>
      </div>
    </div>
  </div>

  <!-- PROBLEM -->
  <div class="section">
    <div class="sec-label">// The problem</div>
    <div class="sec-title">Students are drowning — every tool abandons them mid-journey</div>
    <div class="problem-grid">
      <div class="prob-card">
        <div class="prob-heading">💬 Reactive Tools Only</div>
        <div class="prob-body">Yocket, Leap Finance, BankBazaar answer questions only when you ask. No tool proactively guides students through their journey.</div>
      </div>
      <div class="prob-card">
        <div class="prob-heading">🧩 Fragmented Journey</div>
        <div class="prob-body">Students switch 6–10 different platforms across profile building, test prep, applications, visa, and loans — with no single thread.</div>
      </div>
      <div class="prob-card">
        <div class="prob-heading">🚧 Human Bottlenecks</div>
        <div class="prob-body">Every critical step — loan eligibility, document review, counsellor calls — requires a human in the loop, slowing everything down.</div>
      </div>
      <div class="prob-card highlight">
        <p><strong>PathwayAI owns the full 12–18 month gap.</strong> One persistent AI agent that lives with the student from profile building through loan disbursement — remembering everything, acting autonomously, converting them into a pre-qualified loan applicant <em>with zero human intervention.</em></p>
      </div>
    </div>
  </div>

  <!-- JOURNEY TIMELINE -->
  <div class="section">
    <div class="sec-label">// Journey</div>
    <div class="sec-title">Meet Arjun — MS Computer Science, Top-20 US</div>
    <div class="timeline">
      <div class="tl-row">
        <div class="tl-time">
          <div class="tl-dot" style="background:var(--blue)"></div>
          <div class="tl-label">Day 1</div>
        </div>
        <div class="tl-main">
          <div class="tl-heading">Arjun types his goals</div>
          <div class="tl-body">PathwayAI generates his Dream Path — MS Computer Science, Top-20 US, ₹28L budget, 14-month plan with ROI projection built in.</div>
        </div>
      </div>
      <div class="tl-row">
        <div class="tl-time">
          <div class="tl-dot" style="background:var(--purple)"></div>
          <div class="tl-label">Week 3</div>
        </div>
        <div class="tl-main">
          <div class="tl-heading">Arjun returns after 2 weeks</div>
          <div class="tl-body">"Welcome back Arjun — your GRE is in 6 weeks. You've completed 40% of your target schools list. Here's your updated plan." No re-input required.</div>
        </div>
      </div>
      <div class="tl-row">
        <div class="tl-time">
          <div class="tl-dot" style="background:var(--cyan)"></div>
          <div class="tl-label">Month 4</div>
        </div>
        <div class="tl-main">
          <div class="tl-heading">GRE score received: 318</div>
          <div class="tl-body">Agent re-ranks shortlist, flags 3 new target schools, updates Loan Readiness Score to 74/100 — early signal sent to NBFC partner.</div>
        </div>
      </div>
      <div class="tl-row">
        <div class="tl-time">
          <div class="tl-dot" style="background:var(--amber)"></div>
          <div class="tl-label">Month 8</div>
        </div>
        <div class="tl-main">
          <div class="tl-heading">Applications submitted</div>
          <div class="tl-body">Agent autonomously tracks portals, sends deadline alerts, pre-fills reusable document data — zero manual chasing.</div>
        </div>
      </div>
      <div class="tl-row">
        <div class="tl-time">
          <div class="tl-dot" style="background:var(--green)"></div>
          <div class="tl-label">Month 11</div>
        </div>
        <div class="tl-main">
          <div class="tl-heading">Admits arrive → NBFC handoff triggered</div>
          <div class="tl-body">ROI Comparator runs on each admit — salary vs. loan cost. Loan Readiness Score hits 88/100. Automated handoff to NBFC with full dossier.</div>
        </div>
      </div>
    </div>
  </div>

  <!-- AGENT LOOP -->
  <div class="section">
    <div class="sec-label">// Agent loop</div>
    <div class="sec-title">Every other team built a chatbot. We built a loop.</div>
    <div class="flow">
      <div class="flow-step">
        <div class="flow-num">01</div>
        <div class="flow-icon">👁️</div>
        <div class="flow-name">Observe Student State</div>
        <div class="flow-detail">Profile, scores, deadlines, docs</div>
      </div>
      <div class="flow-step">
        <div class="flow-num">02</div>
        <div class="flow-icon">🧠</div>
        <div class="flow-name">Plan Next Action</div>
        <div class="flow-detail">Claude reasons over full context</div>
      </div>
      <div class="flow-step">
        <div class="flow-num">03</div>
        <div class="flow-icon">⚡</div>
        <div class="flow-name">Execute Autonomously</div>
        <div class="flow-detail">Reminders, alerts, re-ranking</div>
      </div>
      <div class="flow-step">
        <div class="flow-num">04</div>
        <div class="flow-icon">💾</div>
        <div class="flow-name">Update Memory &amp; Score</div>
        <div class="flow-detail">Loan readiness refreshed live</div>
      </div>
      <div class="flow-step">
        <div class="flow-num">05</div>
        <div class="flow-icon">🏦</div>
        <div class="flow-name">NBFC Handoff</div>
        <div class="flow-detail">Pre-qualified lead delivered</div>
      </div>
    </div>
  </div>

  <!-- FEATURES -->
  <div class="section">
    <div class="sec-label">// Features</div>
    <div class="sec-title">Six engines, all working</div>
    <div class="feat-grid">
      <div class="feat-row">
        <div class="feat-icon">🎯</div>
        <div>
          <div class="feat-name">Onboarding</div>
          <div class="feat-desc">Student profile creation with goals, GRE/IELTS scores, target countries, and budget preferences</div>
        </div>
      </div>
      <div class="feat-row">
        <div class="feat-icon">📊</div>
        <div>
          <div class="feat-name">Dashboard</div>
          <div class="feat-desc">Journey progress overview with milestone tracking, stats, and upcoming deadline alerts</div>
        </div>
      </div>
      <div class="feat-row">
        <div class="feat-icon">🗺️</div>
        <div>
          <div class="feat-name">Dream Path Generator</div>
          <div class="feat-desc">Live Claude API call — 6 universities, timeline, budget breakdown and ROI projection in 60 seconds</div>
        </div>
      </div>
      <div class="feat-row">
        <div class="feat-icon">✅</div>
        <div>
          <div class="feat-name">Tasks</div>
          <div class="feat-desc">AI-generated personalised action list with checkable milestones, updates as journey progresses</div>
        </div>
      </div>
      <div class="feat-row">
        <div class="feat-icon">🤖</div>
        <div>
          <div class="feat-name">AI Copilot</div>
          <div class="feat-desc">Memory-aware chat with full student profile context — greets by name, resumes from last session, no re-input</div>
        </div>
      </div>
      <div class="feat-row">
        <div class="feat-icon">💳</div>
        <div>
          <div class="feat-name">Loan Readiness Score</div>
          <div class="feat-desc">Live creditworthiness signal updated throughout the journey — interactive sliders, GRE input, early NBFC intel</div>
        </div>
      </div>
    </div>
  </div>

  <!-- QUICK START -->
  <div class="section" id="quickstart">
    <div class="sec-label">// Setup</div>
    <div class="sec-title">Quick Start</div>
    <div class="steps-grid">
      <div class="step-card s1">
        <div class="step-head">
          <div class="step-num" style="background:var(--blue-lt);color:var(--blue)">01</div>
          <span class="step-title">Backend</span>
          <span class="step-port">:3001</span>
        </div>
        <div class="step-body">
          <div class="cmt"># Enter backend directory</div>
          <div class="cmd">cd backend</div>
          <div class="cmt"># Configure environment</div>
          <div class="cmd">cp .env.example .env</div>
          <div class="cmt"># Add ANTHROPIC_API_KEY to .env</div>
          <div class="cmd">npm install</div>
          <div class="cmd">npm run dev</div>
        </div>
      </div>
      <div class="step-card s2">
        <div class="step-head">
          <div class="step-num" style="background:var(--amber-lt);color:var(--amber)">02</div>
          <span class="step-title">Frontend</span>
          <span class="step-port">:5173</span>
        </div>
        <div class="step-body">
          <div class="cmt"># Enter frontend directory</div>
          <div class="cmd">cd frontend</div>
          <div class="cmt"># Configure environment</div>
          <div class="cmd">cp .env.example .env</div>
          <div>&nbsp;</div>
          <div class="cmd">npm install</div>
          <div class="cmd">npm run dev</div>
        </div>
      </div>
    </div>
    <div style="margin-top:14px;font-size:0.82rem;color:var(--muted);font-family:'DM Mono',monospace;">
      Open <span style="color:var(--blue)">http://localhost:5173</span> &nbsp;·&nbsp; API at <span style="color:var(--blue)">http://localhost:3001</span>
    </div>
  </div>

  <!-- STRUCTURE -->
  <div class="section">
    <div class="sec-label">// Structure</div>
    <div class="sec-title">Repository layout</div>
    <div class="code-wrap">
      <div class="code-top">
        <div class="cdot cdot-r"></div>
        <div class="cdot cdot-y"></div>
        <div class="cdot cdot-g"></div>
        <span class="c-fname">pathwayai/</span>
      </div>
      <pre><span class="c-dir">pathwayai/</span>
├── <span class="c-dir">backend/</span>                    <span class="c-cm"># Express API  ·  port 3001</span>
│   └── <span class="c-dir">src/routes/</span>
│       ├── <span class="c-hi">profile.js</span>          <span class="c-cm"># POST /api/profile  ·  PATCH /api/profile/:id</span>
│       ├── <span class="c-hi">dreampath.js</span>        <span class="c-cm"># POST /api/dreampath/generate  (Claude API)</span>
│       ├── <span class="c-hi">chat.js</span>             <span class="c-cm"># POST /api/chat/message  (memory-aware)</span>
│       ├── <span class="c-hi">loan.js</span>             <span class="c-cm"># POST /api/loan/score</span>
│       └── <span class="c-hi">tasks.js</span>            <span class="c-cm"># POST /api/tasks/generate</span>
│
└── <span class="c-dir">frontend/</span>                   <span class="c-cm"># React + Vite  ·  port 5173</span>
    └── <span class="c-dir">src/</span>
        ├── <span class="c-dir">pages/</span>
        │   ├── <span class="c-hi">Onboarding.jsx</span>      <span class="c-cm"># Profile creation</span>
        │   ├── <span class="c-hi">Dashboard.jsx</span>       <span class="c-cm"># Journey overview &amp; stats</span>
        │   ├── <span class="c-hi">DreamPath.jsx</span>       <span class="c-cm"># AI university plan</span>
        │   ├── <span class="c-hi">Copilot.jsx</span>         <span class="c-cm"># Memory-aware chat</span>
        │   ├── <span class="c-hi">Tasks.jsx</span>           <span class="c-cm"># Personalised task list</span>
        │   └── <span class="c-hi">LoanScore.jsx</span>       <span class="c-cm"># Live score widget</span>
        └── <span class="c-dir">components/</span></pre>
    </div>
  </div>

  <!-- API ENDPOINTS -->
  <div class="section">
    <div class="sec-label">// API</div>
    <div class="sec-title">Endpoints</div>
    <table class="api-table">
      <thead>
        <tr>
          <th>Method</th>
          <th>Path</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><span class="method method-post">POST</span></td>
          <td><span class="path-code">/api/profile</span></td>
          <td>Create student profile</td>
        </tr>
        <tr>
          <td><span class="method method-patch">PATCH</span></td>
          <td><span class="path-code">/api/profile/:id</span></td>
          <td>Update profile fields</td>
        </tr>
        <tr>
          <td><span class="method method-post">POST</span></td>
          <td><span class="path-code">/api/dreampath/generate</span></td>
          <td>AI generates university plan, timeline &amp; ROI</td>
        </tr>
        <tr>
          <td><span class="method method-post">POST</span></td>
          <td><span class="path-code">/api/chat/message</span></td>
          <td>Send message to memory-aware copilot</td>
        </tr>
        <tr>
          <td><span class="method method-post">POST</span></td>
          <td><span class="path-code">/api/loan/score</span></td>
          <td>Calculate live loan readiness score</td>
        </tr>
        <tr>
          <td><span class="method method-post">POST</span></td>
          <td><span class="path-code">/api/tasks/generate</span></td>
          <td>Generate personalised task list</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- ARCHITECTURE -->
  <div class="section">
    <div class="sec-label">// Architecture</div>
    <div class="sec-title">Production-ready stack</div>
    <div class="arch-layers">
      <div class="arch-layer">
        <div class="arch-side">
          <div class="arch-name">Frontend</div>
          <div class="arch-tech">React + Tailwind</div>
        </div>
        <div class="arch-main">
          <span class="arch-chip" style="background:var(--blue-lt);border-color:#bfcaf5;color:var(--blue)">Student Dashboard</span>
          <span class="arch-chip" style="background:var(--blue-lt);border-color:#bfcaf5;color:var(--blue)">Score Widget</span>
          <span class="arch-chip" style="background:var(--blue-lt);border-color:#bfcaf5;color:var(--blue)">Dream Path UI</span>
          <span class="arch-chip" style="background:var(--blue-lt);border-color:#bfcaf5;color:var(--blue)">AI Chat Interface</span>
        </div>
      </div>
      <div class="arch-layer">
        <div class="arch-side">
          <div class="arch-name">AI Core</div>
          <div class="arch-tech">Claude Sonnet API</div>
        </div>
        <div class="arch-main">
          <span class="arch-chip" style="background:var(--purple-lt);border-color:#c4b5fd;color:var(--purple)">Dream Path Generation</span>
          <span class="arch-chip" style="background:var(--purple-lt);border-color:#c4b5fd;color:var(--purple)">ROI Analysis</span>
          <span class="arch-chip" style="background:var(--purple-lt);border-color:#c4b5fd;color:var(--purple)">Autonomous Reasoning</span>
          <span class="arch-chip" style="background:var(--purple-lt);border-color:#c4b5fd;color:var(--purple)">Conversation Memory</span>
        </div>
      </div>
      <div class="arch-layer">
        <div class="arch-side">
          <div class="arch-name">Memory Layer</div>
          <div class="arch-tech">Session + Vector Store</div>
        </div>
        <div class="arch-main">
          <span class="arch-chip" style="background:var(--amber-lt);border-color:#fcd34d;color:var(--amber)">Student Profile</span>
          <span class="arch-chip" style="background:var(--amber-lt);border-color:#fcd34d;color:var(--amber)">Scores &amp; Deadlines</span>
          <span class="arch-chip" style="background:var(--amber-lt);border-color:#fcd34d;color:var(--amber)">Document State</span>
          <span class="arch-chip" style="background:var(--amber-lt);border-color:#fcd34d;color:var(--amber)">Persistent Context</span>
        </div>
      </div>
      <div class="arch-layer">
        <div class="arch-side">
          <div class="arch-name">Data Layer</div>
          <div class="arch-tech">Supabase + PostgREST</div>
        </div>
        <div class="arch-main">
          <span class="arch-chip" style="background:var(--green-lt);border-color:#86efac;color:var(--green)">Student Profiles</span>
          <span class="arch-chip" style="background:var(--green-lt);border-color:#86efac;color:var(--green)">Loan Scores</span>
          <span class="arch-chip" style="background:var(--green-lt);border-color:#86efac;color:var(--green)">University Data</span>
          <span class="arch-chip" style="background:var(--green-lt);border-color:#86efac;color:var(--green)">Program ROI DB</span>
        </div>
      </div>
      <div class="arch-layer">
        <div class="arch-side">
          <div class="arch-name">Integration</div>
          <div class="arch-tech">NBFC Webhook</div>
        </div>
        <div class="arch-main">
          <span class="arch-chip" style="background:var(--red-lt);border-color:#fca5a5;color:var(--red)">Loan API Bridge</span>
          <span class="arch-chip" style="background:var(--red-lt);border-color:#fca5a5;color:var(--red)">Score Threshold Trigger</span>
          <span class="arch-chip" style="background:var(--red-lt);border-color:#fca5a5;color:var(--red)">DPDP Compliant</span>
          <span class="arch-chip" style="background:var(--red-lt);border-color:#fca5a5;color:var(--red)">Encrypted at Rest</span>
        </div>
      </div>
    </div>
  </div>

  <!-- ENV -->
  <div class="section">
    <div class="sec-label">// Config</div>
    <div class="sec-title">Environment Variables</div>
    <div class="env-grid">
      <div class="env-card">
        <div class="env-head">
          <div class="env-dot" style="background:var(--blue)"></div>
          backend/.env
        </div>
        <div class="env-body">
          <div><span class="ek">ANTHROPIC_API_KEY</span>=<span class="ereq">sk-ant-...  # required</span></div>
          <div><span class="ek">PORT</span>=<span class="ev">3001</span></div>
          <div><span class="ek">FRONTEND_URL</span>=<span class="ev">http://localhost:5173</span></div>
          <div><span class="ek">NODE_ENV</span>=<span class="ev">development</span></div>
        </div>
      </div>
      <div class="env-card">
        <div class="env-head">
          <div class="env-dot" style="background:var(--amber)"></div>
          frontend/.env
        </div>
        <div class="env-body">
          <div><span class="ek">VITE_API_URL</span>=<span class="ev">http://localhost:3001</span></div>
        </div>
      </div>
    </div>
  </div>

  <!-- BUSINESS MODEL -->
  <div class="section">
    <div class="sec-label">// Business Model</div>
    <div class="sec-title">PathwayAI makes money when students succeed</div>
    <div class="biz-grid">
      <div class="biz-card">
        <div class="biz-label">Revenue Stream 01</div>
        <div class="biz-name">NBFC Lead Fee</div>
        <div class="biz-desc">Per qualified loan applicant delivered to partner NBFCs — pre-verified, doc-ready, score above threshold.</div>
        <div class="biz-amount" style="color:var(--blue)">₹8,000 – ₹15,000 / lead</div>
      </div>
      <div class="biz-card">
        <div class="biz-label">Revenue Stream 02</div>
        <div class="biz-name">SaaS Premium</div>
        <div class="biz-desc">Student subscription for advanced features — ROI Comparator across 50+ programs, priority support, document vault.</div>
        <div class="biz-amount" style="color:var(--purple)">₹499 / month</div>
      </div>
      <div class="biz-card">
        <div class="biz-label">Revenue Stream 03</div>
        <div class="biz-name">University Referral</div>
        <div class="biz-desc">Referral fee from partner universities for enrolled students directed through PathwayAI's shortlisting engine.</div>
        <div class="biz-amount" style="color:var(--green)">2 – 5% of tuition</div>
      </div>
      <div class="biz-card">
        <div class="biz-label">Revenue Stream 04</div>
        <div class="biz-name">Data Intelligence</div>
        <div class="biz-desc">Anonymised loan-readiness signals sold to NBFCs for risk modelling — 12+ months of behavioural data per student.</div>
        <div class="biz-amount" style="color:var(--amber)">B2B Licensing</div>
      </div>
    </div>
  </div>

  <!-- DIFFERENTIATORS -->
  <div class="section">
    <div class="sec-label">// Differentiator</div>
    <div class="sec-title">What no competitor has</div>
    <div class="novelty-list">
      <div class="novelty-item">
        <div class="novelty-check">✓</div>
        <div class="novelty-text">
          <strong>Persistent Memory Across Sessions</strong>
          <span>Agent greets returning students by name, surfaces the right deadline automatically, resumes from last action — no re-input ever</span>
        </div>
      </div>
      <div class="novelty-item">
        <div class="novelty-check">✓</div>
        <div class="novelty-text">
          <strong>Live Loan Readiness Score for NBFCs</strong>
          <span>Creditworthiness signal updated throughout the 12-month journey — early risk intel long before the student applies for a loan</span>
        </div>
      </div>
      <div class="novelty-item">
        <div class="novelty-check">✓</div>
        <div class="novelty-text">
          <strong>ROI Comparator Across 50+ Programs</strong>
          <span>Real post-degree salary data benchmarked against total loan cost — students make informed decisions, NBFCs get better borrowers</span>
        </div>
      </div>
      <div class="novelty-item">
        <div class="novelty-check">✓</div>
        <div class="novelty-text">
          <strong>Autonomous Action Loop</strong>
          <span>Proactively sends reminders, fetches deadlines, re-ranks university shortlists after new test scores — zero human in the loop</span>
        </div>
      </div>
      <div class="novelty-item">
        <div class="novelty-check">✓</div>
        <div class="novelty-text">
          <strong>Full Journey Ownership — Not a Fragment</strong>
          <span>Competitors cover one slice each. PathwayAI owns the entire 12–18 month arc from profile building to loan disbursement</span>
        </div>
      </div>
    </div>
  </div>

  <!-- PRODUCTION -->
  <div class="section">
    <div class="sec-label">// Deploy</div>
    <div class="sec-title">Production Checklist</div>
    <div class="prod-list">
      <div class="prod-item">
        <div class="prod-icon">🗄️</div>
        <div class="prod-text">
          <strong>Replace In-Memory Store</strong>
          <span>Swap in-memory profile store in <code>backend/src/routes/profile.js</code> with Supabase / Postgres for persistence</span>
        </div>
      </div>
      <div class="prod-item">
        <div class="prod-icon">🌐</div>
        <div class="prod-text">
          <strong>Update CORS Origin</strong>
          <span>Set <code>FRONTEND_URL</code> to your deployed frontend domain before going live</span>
        </div>
      </div>
      <div class="prod-item">
        <div class="prod-icon">⚙️</div>
        <div class="prod-text">
          <strong>Set Production Mode</strong>
          <span>Set <code>NODE_ENV=production</code> — enables stricter CORS, disables verbose debug logging</span>
        </div>
      </div>
      <div class="prod-item">
        <div class="prod-icon">🔒</div>
        <div class="prod-text">
          <strong>Secure API Key</strong>
          <span>Never commit <code>ANTHROPIC_API_KEY</code> — use environment secrets in your host (Render, Railway, Fly.io)</span>
        </div>
      </div>
    </div>
  </div>

  <!-- FOOTER -->
  <hr>
  <div class="footer">
    <div class="footer-logo">Pathway<span>AI</span></div>
    <div class="footer-right">
      Built on Claude Sonnet (Anthropic API) · React · Express · Supabase<br>
      DPDP-Compliant · All student data encrypted at rest and in transit<br>
      <em style="color:var(--muted);font-size:0.74rem">"One agent. Full journey. Zero human intervention."</em>
    </div>
  </div>

</div>
</body>
</html>
