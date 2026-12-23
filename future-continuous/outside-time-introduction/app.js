/* ============================================================
   OUTSIDE TIME — app logic
   Animated intro → comic timeline → drag mission → writing mission
   ============================================================ */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad2 = (n) => String(n).padStart(2, '0');
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const REPLAY_ICON = '<svg class="btn-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>';

  /* ------------------------------------------------------------
     Content data
     ------------------------------------------------------------ */
  const PAST_BUBBLES = [
    { key: 'p-baby', cls: 'past-1', label: 'When I was a baby', art: () => ART.baby() },
    { key: 'p-five', cls: 'past-2', label: 'When I was five', art: () => ART.five() },
    { key: 'p-school', cls: 'past-3', label: 'When I started school', art: () => ART.school() },
    { key: 'p-manhole', cls: 'past-4', label: 'One minute ago', art: () => ART.manhole() }
  ];

  const FUTURE_BUBBLES = [
    { key: 'f-football', cls: 'future-1', label: 'At 8 p.m. tomorrow', art: () => ART.football() },
    { key: 'f-plane', cls: 'future-2', label: 'This time next week', art: () => ART.plane() },
    { key: 'f-farm', cls: 'future-3', label: 'Next summer', art: () => ART.farm() }
  ];

  const DRAG_SLOTS = [
    { id: 'football', time: 'At 8 p.m. tomorrow', tone: 'green', art: () => ART.football() },
    { id: 'plane', time: 'This time next week', tone: 'blue', art: () => ART.plane() },
    { id: 'farm', time: 'Next summer', tone: 'gold', art: () => ART.farm() }
  ];

  const DRAG_ITEMS = {
    football: { text: "He'll be playing football with his friends." },
    plane: { text: "He'll be flying to New York." },
    farm: { text: "He'll be working on his uncle's farm." }
  };

  const DRAG_START_BANK = ['farm', 'football', 'plane'];

  const WRITE_ITEMS = [
    {
      id: 'run',
      time: 'At 7 a.m. tomorrow',
      art: () => ART.running(),
      rule: /\bhe(?:'ll| will) be running\b/,
      model: "He'll be running in the park."
    },
    {
      id: 'ski',
      time: 'Next winter',
      art: () => ART.skiing(),
      rule: /\bhe(?:'ll| will) be skiing\b/,
      model: "He'll be skiing in the mountains."
    },
    {
      id: 'sleep',
      time: "At 11 o'clock tonight",
      art: () => ART.sleeping(),
      rule: /\bhe(?:'ll| will) be sleeping\b/,
      model: "He'll be sleeping."
    }
  ];

  const FUTURE_SUMMARY =
    "Timeline of Leo's life. The past and present are clear. The future shows: at 8 p.m. tomorrow, Leo will be playing football; this time next week, he will be flying to New York; next summer, he will be working on his uncle's farm.";

  const CINE_CAPTIONS = [
    'Tuesday, 6:42 p.m. Leo is walking home.',
    'He is not looking at the road…',
    'Wait… why is the manhole glowing?',
    'Whoa! It is a portal!',
    'This is the space outside time. Here, he can see all of time.'
  ];

  /* ------------------------------------------------------------
     App state
     ------------------------------------------------------------ */
  let state;
  let cineTimers = [];
  let pageTimers = [];
  let toastTimer = null;
  let activeDragCleanup = null;

  const cine = { running: false };

  function initialState() {
    return {
      page: 1,
      futureSeen: new Set(),
      futureClear: false,
      drag: {
        placements: {},
        bank: [...DRAG_START_BANK],
        selected: null,
        checked: false,
        solved: false
      },
      write: {
        values: {},
        results: {},
        checked: false,
        solved: false,
        attempts: 0
      }
    };
  }

  function resetState() {
    state = initialState();
  }

  let pageStarsSpawned = false;

  /* ------------------------------------------------------------
     Small UI helpers
     ------------------------------------------------------------ */
  function setPageTimeout(fn, ms) {
    const id = window.setTimeout(fn, ms);
    pageTimers.push(id);
    return id;
  }

  function clearPageTimers() {
    pageTimers.forEach((id) => window.clearTimeout(id));
    pageTimers = [];
  }

  function clearCineTimers() {
    cineTimers.forEach((id) => window.clearTimeout(id));
    cineTimers = [];
  }

  function showToast(message, ms = 2600) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-on'), ms);
  }

  function hideToast() {
    const toast = $('#toast');
    if (!toast) return;
    toast.classList.remove('is-on');
    window.clearTimeout(toastTimer);
  }

  /* Seeded random so stars don't jump around on every frame. */
  function seededRandom(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function spawnStars(container, count, seed = 7, opts = {}) {
    if (!container) return;
    const rand = seededRandom(seed);
    const frag = document.createDocumentFragment();
    const tint = opts.tint || '#ffffff';
    const minSize = opts.minSize ?? 1.2;
    const maxSize = opts.maxSize ?? 3.2;
    for (let i = 0; i < count; i++) {
      const star = document.createElement('span');
      star.className = 'star';
      const size = minSize + rand() * (maxSize - minSize);
      const color = rand() > 0.82 ? '#bff4ff' : rand() > 0.74 ? '#ffe9b8' : tint;
      star.style.cssText = [
        `--x:${(rand() * 100).toFixed(2)}%`,
        `--y:${(rand() * 100).toFixed(2)}%`,
        `--s:${size.toFixed(2)}px`,
        `--o:${(0.35 + rand() * 0.6).toFixed(2)}`,
        `--delay:${(rand() * 5).toFixed(2)}s`,
        `--dur:${(2.2 + rand() * 4.2).toFixed(2)}s`,
        `--star-color:${color}`
      ].join(';');
      star.style.backgroundColor = color;
      frag.appendChild(star);
    }
    container.appendChild(frag);
  }

  function spawnPortalParticles() {
    const host = $('#portalParticles');
    if (!host || host.dataset.filled === '1') return;
    host.dataset.filled = '1';
    const rand = seededRandom(1612);
    for (let i = 0; i < 16; i++) {
      const p = document.createElement('span');
      p.className = 'portal-particle';
      const size = 3 + rand() * 6;
      p.style.cssText = [
        `--px:${(8 + rand() * 84).toFixed(1)}%`,
        `--ps:${size.toFixed(1)}px`,
        `--pd:${(rand() * 2.6).toFixed(2)}s`,
        `--pt:${(2.4 + rand() * 2.6).toFixed(2)}s`,
        `--pc:${rand() > 0.5 ? '#35f2ff' : '#ff7bd5'}`
      ].join(';');
      host.appendChild(p);
    }
  }

  /* ============================================================
     ACT 1 — THE CINEMATIC INTRO
     ============================================================ */
  function mountCinematic() {
    const skylineHost = $('#skylineHost');
    if (skylineHost) skylineHost.innerHTML = ART.skyline();

    spawnStars($('#streetStars'), 80, 101, { minSize: 1, maxSize: 2.6 });
    spawnStars($('#spaceStars'), 150, 202, { minSize: 1.2, maxSize: 3.4 });
    spawnStars($('#startStars'), 95, 303, { minSize: 1, maxSize: 3.2 });

    const spaceLeo = $('#spaceLeo');
    if (spaceLeo) spaceLeo.innerHTML = ART.leoFloat();
    const watchHost = $('#floatWatch');
    if (watchHost) watchHost.innerHTML = ART.watch();
    const coverHost = $('#floatCover');
    if (coverHost) coverHost.innerHTML = ART.manholeCover();
    const earthHost = $('#floatEarth');
    if (earthHost) earthHost.innerHTML = ART.earth();

    spawnPortalParticles();
  }

  function setCaption(index) {
    const textEl = $('#captionText');
    const countEl = $('#captionCount');
    const dots = $$('#captionBar .cap-dot');
    if (!textEl) return;
    textEl.textContent = CINE_CAPTIONS[index];
    textEl.classList.remove('caption-pop');
    // restart the CSS animation
    void textEl.offsetWidth;
    textEl.classList.add('caption-pop');
    if (countEl) countEl.textContent = `${pad2(index + 1)} / ${pad2(CINE_CAPTIONS.length)}`;
    dots.forEach((dot, i) => dot.classList.toggle('is-on', i === index));
  }

  function flashCinema(kind) {
    const flashEl = $('#cineFlash');
    if (!flashEl) return;
    flashEl.classList.remove('is-on', 'flash-space');
    void flashEl.offsetWidth;
    if (kind === 'space') flashEl.classList.add('flash-space');
    flashEl.classList.add('is-on');
  }

  function scheduleCine(fn, ms) {
    const id = window.setTimeout(fn, ms);
    cineTimers.push(id);
    return id;
  }

  function startStory() {
    if (cine.running) return;
    cine.running = true;

    const startOverlay = $('#startOverlay');
    if (startOverlay) startOverlay.classList.add('is-gone');

    const cinema = $('#cinema');
    cinema.classList.add('is-playing');

    const portal = $('#portal');
    const walker = $('#walker');
    const walkerEmote = $('#walkerEmote');
    const badge = $('#cineBadge');

    setCaption(0);

    // Leo starts his walk shortly after the overlay clears.
    scheduleCine(() => {
      cinema.classList.add('is-walking');
      if (walker) walker.classList.add('is-walking');
    }, 420);

    scheduleCine(() => setCaption(1), 1650);

    scheduleCine(() => {
      setCaption(2);
      if (portal) portal.classList.add('is-calling');
    }, 3300);

    // He reaches the manhole, slips…
    scheduleCine(() => {
      if (!walker) return;
      walker.classList.remove('is-walking');
      walker.classList.add('at-hole', 'is-slipping');
      if (walkerEmote) walkerEmote.classList.add('is-on');
    }, 4720);

    scheduleCine(() => setCaption(3), 5180);

    // …and falls in!
    scheduleCine(() => {
      if (!walker) return;
      walker.classList.add('is-falling');
      if (walkerEmote) walkerEmote.classList.remove('is-on');
      if (portal) portal.classList.add('is-feeding');
      cinema.classList.add('is-falling');
    }, 5560);

    scheduleCine(() => flashCinema('fall'), 5880);

    // Cut to space outside time.
    scheduleCine(() => {
      cinema.classList.add('is-space');
      if (portal) portal.classList.remove('is-feeding');
      flashCinema('space');
    }, 6460);

    scheduleCine(() => {
      setCaption(4);
      if (badge) {
        badge.innerHTML = 'OUTSIDE TIME';
        badge.classList.add('is-space');
      }
    }, 6740);

    scheduleCine(() => {
      cinema.classList.add('is-ready');
    }, 8900);
  }

  function resetCinematicVisuals() {
    clearCineTimers();
    cine.running = false;

    const cinema = $('#cinema');
    const portal = $('#portal');
    const walker = $('#walker');
    const walkerEmote = $('#walkerEmote');
    const badge = $('#cineBadge');
    const flashEl = $('#cineFlash');
    const startOverlay = $('#startOverlay');
    const textEl = $('#captionText');
    const countEl = $('#captionCount');

    cinema.classList.remove('is-playing', 'is-walking', 'is-falling', 'is-space', 'is-ready');
    if (portal) portal.classList.remove('is-calling', 'is-feeding');
    if (walker) walker.classList.remove('is-walking', 'at-hole', 'is-slipping', 'is-falling');
    if (walkerEmote) walkerEmote.classList.remove('is-on');
    if (badge) {
      badge.innerHTML = 'TUESDAY <span>•</span> 6:42 P.M.';
      badge.classList.remove('is-space');
    }
    if (flashEl) flashEl.classList.remove('is-on', 'flash-space');
    if (startOverlay) startOverlay.classList.remove('is-gone');
    if (textEl) {
      textEl.textContent = CINE_CAPTIONS[0];
      textEl.classList.remove('caption-pop');
    }
    if (countEl) countEl.textContent = '01 / 05';
    $$('#captionBar .cap-dot').forEach((dot, i) => dot.classList.toggle('is-on', i === 0));
  }

  function skipIntro() {
    if (!cine.running) return;
    clearCineTimers();
    cine.running = false;
    openComic();
  }

  function openComic() {
    clearCineTimers();
    cine.running = false;

    const cinema = $('#cinema');
    cinema.classList.add('is-gone');
    cinema.hidden = true;

    document.body.classList.remove('cinema-mode');
    document.body.classList.add('comic-mode');

    const comic = $('#comic');
    comic.classList.remove('hidden');
    comic.classList.add('comic-enter');
    window.setTimeout(() => comic.classList.remove('comic-enter'), 700);

    state.page = 1;
    renderPage();
    window.scrollTo(0, 0);
  }

  function restartSite() {
    clearPageTimers();
    clearCineTimers();
    cleanupActiveDrag();
    hideToast();
    resetState();

    const cinema = $('#cinema');
    const comic = $('#comic');
    comic.classList.add('hidden');
    comic.classList.remove('comic-enter');
    $('#comicMain').innerHTML = '';

    document.body.classList.remove('comic-mode');
    document.body.classList.add('cinema-mode');

    cinema.hidden = false;
    cinema.classList.remove('is-gone');
    resetCinematicVisuals();
    window.scrollTo(0, 0);

    const startBtn = $('#startBtn');
    if (startBtn) window.setTimeout(() => startBtn.focus({ preventScroll: true }), 60);
  }

  /* ============================================================
     ACT 2 — PAGE BUILDERS
     ============================================================ */
  function captionBoxHTML(tag, text, extraClass = '') {
    return `<div class="caption-box ${extraClass}"><span class="cap-tag">${tag}</span><span>${text}</span></div>`;
  }

  function bubbleGroupHTML(b, future = false) {
    return `<div class="bubble-group ${b.cls}" data-key="${b.key}">
        <div class="bubble">
          <div class="bubble-art">${b.art()}</div>
          <span class="bubble-shine" aria-hidden="true"></span>
        </div>
        <div class="bubble-tag">${b.label}</div>
      </div>`;
  }

  function page1HTML() {
    return `<article class="comic-frame page-1" tabindex="-1" aria-label="Comic page 1: Outside time">
      <div class="splash-stars" id="splashStars" aria-hidden="true"></div>
      <div class="splash-nebula n1" aria-hidden="true"></div>
      <div class="splash-nebula n2" aria-hidden="true"></div>
      <div class="splash-nebula n3" aria-hidden="true"></div>
      <div class="splash-title" aria-hidden="true"><span>OUTSIDE</span><span>TIME</span></div>
      <div class="splash-copy">
        ${captionBoxHTML('ONE MINUTE AGO', 'Leo fell through a manhole.', 'sp1')}
        ${captionBoxHTML('BUT…', 'It was not a manhole. It was a door.', 'sp2')}
        ${captionBoxHTML('NOW', 'He is outside time.', 'sp3')}
      </div>
      <div class="splash-leo">
        ${ART.leoFloat()}
        <div class="speech-bubble">Where am I?</div>
      </div>
      <div class="splash-watch" aria-hidden="true">${ART.watch()}</div>
      <div class="splash-cover" aria-hidden="true">${ART.manholeCover()}</div>
      <div class="splash-earth" aria-hidden="true">${ART.earth()}</div>
      <div class="splash-sfx" aria-hidden="true">FWOOSH!</div>
      <div class="splash-footer"><span>ISSUE 01</span><span>THE STORY STARTS HERE</span></div>
    </article>`;
  }

  function page2HTML() {
    const futureBase = FUTURE_BUBBLES.map((b) => bubbleGroupHTML(b, true)).join('');
    const futureDup = FUTURE_BUBBLES.map((b) => bubbleGroupHTML(b, true)).join('');

    return `<article class="comic-frame page-2" id="timelineFrame" tabindex="-1" aria-label="Comic page 2: Leo's timeline">
      <header class="panel-title">
        <div class="panel-title-text">
          <span class="panel-kicker">CHAPTER 2 · THE TIMELINE</span>
          <h2>PAST, PRESENT, FUTURE</h2>
        </div>
        <div class="panel-side-note">Leo can see <strong>everything</strong>!</div>
      </header>

      <div class="swipe-hint" aria-hidden="true">Swipe sideways to see the whole timeline <span>↔</span></div>

      <div class="timeline-scroll" id="timelineScroll">
        <div class="timeline-stage" id="timelineStage" role="group" aria-label="Timeline of Leo's life: past, present and future">
          <div class="timeline-sky" id="timelineSky" aria-hidden="true"></div>
          <div class="timeline-wash" aria-hidden="true"></div>

          <div class="ethereal past" aria-hidden="true">PAST</div>
          <div class="ethereal present" aria-hidden="true">PRESENT</div>
          <div class="ethereal future" aria-hidden="true">FUTURE</div>

          <div class="timeline-track" aria-hidden="true">
            <span class="track-line"></span>
            <span class="track-spark ts1"></span>
            <span class="track-spark ts2"></span>
            <span class="track-spark ts3"></span>
            <span class="track-spark ts4"></span>
          </div>

          ${PAST_BUBBLES.map((b) => bubbleGroupHTML(b)).join('')}

          <div class="bubble-group present-group" data-key="present">
            <div class="bubble bubble-now">
              <div class="bubble-art">${ART.leoFloat()}</div>
              <span class="bubble-shine" aria-hidden="true"></span>
              <span class="now-orbit" aria-hidden="true"></span>
              <span class="now-swirl ns1" aria-hidden="true"></span>
              <span class="now-swirl ns2" aria-hidden="true"></span>
            </div>
            <div class="bubble-tag now-tag">now</div>
          </div>

          <div class="future-world" id="futureWorld" aria-hidden="true">${futureBase}</div>

          <div class="future-fog" id="futureFog" aria-hidden="true">
            <span class="fog-blob f1"></span>
            <span class="fog-blob f2"></span>
            <span class="fog-blob f3"></span>
            <span class="fog-blob f4"></span>
            <span class="fog-q q1">?</span>
            <span class="fog-q q2">?</span>
            <span class="fog-q q3">?</span>
          </div>

          <div class="future-glass" id="futureGlass" aria-hidden="true">${futureDup}</div>
          <div class="lens" id="timelineLens" aria-hidden="true">
            <span class="lens-shine"></span>
            <span class="lens-handle"></span>
          </div>
        </div>
      </div>

      <div class="timeline-helper" id="timelineHelper">
        <div class="helper-status">
          <span class="helper-icon" aria-hidden="true">⌕</span>
          <span id="timelineStatus">Move the glass over the fog to see the future.</span>
          <span class="found-pips" id="foundPips" aria-hidden="true">
            <span class="found-pip"></span><span class="found-pip"></span><span class="found-pip"></span>
          </span>
        </div>
        <button id="lensNextBtn" class="lens-btn" type="button">Move the glass <span aria-hidden="true">→</span></button>
      </div>
    </article>`;
  }

  function page3HTML() {
    const solved = state.drag.solved;
    return `<article class="comic-frame page-3 task-frame ${solved ? 'is-solved' : ''}" id="dragFrame" tabindex="-1" aria-label="Mission 1: match the sentences to the times">
      <header class="panel-title mission-head">
        <div class="panel-title-text">
          <span class="panel-kicker">MISSION 1 · MATCH</span>
          <h2>WHAT WILL LEO BE DOING?</h2>
        </div>
        <span class="mission-stamp">DRAG &amp; DROP</span>
      </header>

      <div class="task-area">
        <p class="task-instruction"><span class="instr-mark" aria-hidden="true">✎</span> Drag each sentence to the right time. (Or tap a sentence, then tap a time.)</p>

        <div class="match-grid">
          ${DRAG_SLOTS.map((slot) => `
            <section class="match-card tone-${slot.tone}" data-slot="${slot.id}" aria-label="${slot.time}">
              <div class="match-time"><span class="match-time-label">${slot.time}</span></div>
              <div class="match-art" aria-hidden="true">${slot.art()}</div>
              <div class="drop-zone" data-slot="${slot.id}" role="button" tabindex="0" aria-label="${slot.time}. Empty drop zone.">
                <span class="drop-hint">Drop the sentence here</span>
                <span class="drop-plus" aria-hidden="true">+</span>
              </div>
            </section>`).join('')}
        </div>

        <div class="chip-bank-wrap">
          <span class="bank-label">SENTENCES</span>
          <div class="chip-bank" id="chipBank" aria-label="Sentence bank"></div>
        </div>

        <div class="task-actions">
          <button id="checkDragBtn" class="btn-check" type="button">Check answers</button>
          <button id="clearDragBtn" class="btn-clear" type="button">Clear</button>
          <div id="dragFeedback" class="task-feedback" role="status" aria-live="polite"></div>
        </div>
      </div>
    </article>`;
  }

  function page4HTML() {
    const solved = state.write.solved;
    return `<article class="comic-frame page-4 task-frame write-frame ${solved ? 'is-solved' : ''}" id="writeFrame" tabindex="-1" aria-label="Mission 2: write sentences about Leo's future">
      <header class="panel-title mission-head">
        <div class="panel-title-text">
          <span class="panel-kicker">MISSION 2 · WRITE</span>
          <h2>NOW WRITE THE FUTURE!</h2>
        </div>
        <span class="mission-stamp stamp-write">YOUR TURN</span>
      </header>

      <div class="task-area">
        <p class="task-instruction"><span class="instr-mark" aria-hidden="true">✎</span> Write a sentence for each picture and time. No sentence bank this time!</p>

        <div class="write-grid">
          ${WRITE_ITEMS.map((item) => `
            <section class="write-item" data-id="${item.id}">
              <div class="write-art" aria-hidden="true">${item.art()}</div>
              <div class="write-time">${item.time}</div>
              <input class="write-input" data-id="${item.id}" type="text" maxlength="120" autocomplete="off" autocapitalize="sentences" spellcheck="true" enterkeyhint="done" placeholder="Type your sentence…" aria-label="Write a sentence for: ${item.time}">
            </section>`).join('')}
        </div>

        <div class="task-actions">
          <button id="checkWriteBtn" class="btn-check" type="button">Check my sentences</button>
          <div id="writeFeedback" class="task-feedback" role="status" aria-live="polite"></div>
        </div>
      </div>
    </article>`;
  }

  function page5HTML() {
    return `<article class="comic-frame page-5 finish-frame" tabindex="-1" aria-label="Comic page 5: You did it!">
      <div class="finish-rays" aria-hidden="true"></div>
      <div class="finish-confetti" id="finishConfetti" aria-hidden="true"></div>
      <div class="finish-left">
        <div class="finish-badge">CASE CLOSED!</div>
        <h2 class="finish-title">YOU DID IT!</h2>
        <p class="finish-sub">You travelled through time and became a <strong>Future Detective</strong>.</p>
        <div class="finish-leo">
          ${ART.leoFloat()}
          <div class="finish-bubble">Future expert!</div>
        </div>
      </div>
      <div class="finish-right">
        <div class="recap-card">
          <span class="recap-label">FUTURE CONTINUOUS</span>
          <div class="recap-formula">will / won't + be + verb-ing</div>
          <ul class="recap-examples">
            <li><span class="ex-time">At 8 p.m. tomorrow,</span> he'll be playing football.</li>
            <li><span class="ex-time">This time next week,</span> he'll be flying to New York.</li>
            <li><span class="ex-time">Next summer,</span> he'll be working on his uncle's farm.</li>
            <li><span class="ex-time">At 11 o'clock tonight,</span> he won't be working. He'll be sleeping.</li>
            <li><span class="ex-time">Will he be sleeping?</span> Yes, he will. / No, he won't.</li>
          </ul>
          <p class="recap-note">Use the Future Continuous for an action that will be in progress at a certain time in the future.</p>
        </div>
        <div class="finish-actions">
          <button id="finishReplayBtn" class="btn-check" type="button">${REPLAY_ICON} Play again</button>
          <button id="finishTimelineBtn" class="btn-clear" type="button">Back to the timeline</button>
        </div>
      </div>
    </article>`;
  }

  function pageHTML() {
    switch (state.page) {
      case 1: return page1HTML();
      case 2: return page2HTML();
      case 3: return page3HTML();
      case 4: return page4HTML();
      case 5: return page5HTML();
      default: return page1HTML();
    }
  }

  /* ------------------------------------------------------------
     Navigation
     ------------------------------------------------------------ */
  function navConfig() {
    const p = state.page;
    let prev = p > 1 && p < 5;
    let nextDisabled = false;
    let nextLabel = 'Next →';
    let hint = '';

    if (p === 1) {
      nextLabel = 'See the timeline →';
      hint = 'Step into the comic';
    } else if (p === 2) {
      nextDisabled = !state.futureClear;
      nextLabel = 'To the mission →';
      hint = state.futureClear ? 'Next: match the sentences' : 'Find 3 future bubbles to continue';
    } else if (p === 3) {
      nextDisabled = !state.drag.solved;
      nextLabel = 'Write the future →';
      hint = state.drag.solved
        ? 'Next: write the future'
        : state.drag.checked
          ? 'Check the red cards and try again'
          : 'Match all 3 sentences';
    } else if (p === 4) {
      nextDisabled = !state.write.solved;
      nextLabel = 'Finish ✓';
      hint = state.write.solved
        ? 'Next: your certificate'
        : state.write.checked
          ? 'Check the red cards and try again'
          : 'Write all 3 sentences';
    } else if (p === 5) {
      prev = false;
      nextLabel = 'Play again';
    }
    return { prev, nextDisabled, nextLabel, hint };
  }

  function pageNavHTML() {
    const c = navConfig();
    return `<nav class="page-nav" aria-label="Page navigation">
      <button id="prevBtn" class="nav-btn nav-prev" type="button"${c.prev ? '' : ' hidden'}>← Back</button>
      <span class="nav-hint" id="navHint">${c.hint}</span>
      <button id="nextBtn" class="nav-btn nav-next" type="button"${c.nextDisabled ? ' disabled' : ''}>${c.nextLabel}</button>
    </nav>`;
  }

  function refreshNav() {
    if (state.page === 5) return;
    const c = navConfig();
    const nextBtn = $('#nextBtn');
    const prevBtn = $('#prevBtn');
    const hint = $('#navHint');
    if (nextBtn) {
      nextBtn.disabled = c.nextDisabled;
      nextBtn.innerHTML = c.nextLabel;
    }
    if (prevBtn) prevBtn.hidden = !c.prev;
    if (hint) hint.textContent = c.hint;
  }

  function bindNav() {
    const nextBtn = $('#nextBtn');
    const prevBtn = $('#prevBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (nextBtn.disabled) return;
        if (state.page === 5) {
          restartSite();
        } else {
          goToPage(state.page + 1);
        }
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (state.page > 1) goToPage(state.page - 1);
      });
    }
  }

  function updateTopbar() {
    $$('#pageTrack li').forEach((li) => {
      const step = Number(li.dataset.step);
      const active = step === state.page;
      const done = step < state.page || (state.page === 5 && step === 5);
      li.classList.toggle('is-active', active);
      li.classList.toggle('is-done', done);
      if (active) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
  }

  function cleanupActiveDrag() {
    if (typeof activeDragCleanup === 'function') {
      activeDragCleanup();
      activeDragCleanup = null;
    }
  }

  function renderPage() {
    clearPageTimers();
    cleanupActiveDrag();

    const p = state.page;
    const nav = p === 5 ? '' : pageNavHTML();

    $('#comicMain').innerHTML = `<div class="comic-wrap">${pageHTML()}${nav}</div>`;

    updateTopbar();
    bindNav();
    refreshNav();

    if (p === 1) initPage1();
    if (p === 2) initTimeline();
    if (p === 3) initDrag();
    if (p === 4) initWrite();
    if (p === 5) initFinish();

    const frame = $('.comic-frame');
    if (frame) {
      if (!prefersReduced) {
        frame.classList.remove('page-enter');
        void frame.offsetWidth;
        frame.classList.add('page-enter');
      }
      window.setTimeout(() => frame.focus({ preventScroll: true }), 30);
    }
  }

  function goToPage(n) {
    if (n < 1 || n > 5 || n === state.page) return;
    cleanupActiveDrag();
    clearPageTimers();
    state.page = n;
    renderPage();
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  }

  /* ============================================================
     PAGE 1 — SPLASH
     ============================================================ */
  function initPage1() {
    const host = $('#splashStars');
    if (host) spawnStars(host, 85, 404, { minSize: 1, maxSize: 3.4 });
  }

  /* ============================================================
     PAGE 2 — THE TIMELINE & MAGNIFYING GLASS
     ============================================================ */
  function initTimeline() {
    const stage = $('#timelineStage');
    if (!stage) return;

    const futureWorld = $('#futureWorld');
    const futureGlass = $('#futureGlass');
    const bubbles = $$('.future-world .bubble-group', stage);
    const lensNextBtn = $('#lensNextBtn');
    const statusEl = $('#timelineStatus');
    const pips = $$('#foundPips .found-pip');
    const lensEl = $('#timelineLens');
    const scrollEl = $('#timelineScroll');
    const sky = $('#timelineSky');

    if (sky) spawnStars(sky, 46, 505, { minSize: 1, maxSize: 2.4, tint: '#e7f6ff' });

    if (state.futureClear) {
      bubbles.forEach((b) => state.futureSeen.add(b.dataset.key));
    }

    let lensX = 0;
    let lensY = 0;
    let tweenRaf = null;
    let busy = false;

    function setLens(x, y) {
      lensX = x;
      lensY = y;
      stage.style.setProperty('--lens-x', `${x}px`);
      stage.style.setProperty('--lens-y', `${y}px`);
    }

    function lensRadius() {
      return lensEl ? lensEl.offsetWidth / 2 : 88;
    }

    function clampLens(x, y) {
      const r = lensRadius();
      return {
        x: clamp(x, r, Math.max(r, stage.clientWidth - r)),
        y: clamp(y, r, Math.max(r, stage.clientHeight - r))
      };
    }

    function initialLens() {
      const p = clampLens(stage.clientWidth * 0.66, stage.clientHeight * 0.68);
      setLens(p.x, p.y);
    }

    initialLens();
    requestAnimationFrame(initialLens);

    function onResize() {
      if (!document.body.contains(stage)) {
        window.removeEventListener('resize', onResize);
        return;
      }
      const p = clampLens(lensX, lensY);
      setLens(p.x, p.y);
    }
    window.addEventListener('resize', onResize);

    // Reveal the glass only after the bubbles have popped in.
    setPageTimeout(() => stage.classList.add('is-ready'), prefersReduced ? 0 : 900);

    function bubbleCentre(group) {
      const sr = stage.getBoundingClientRect();
      const br = group.querySelector('.bubble').getBoundingClientRect();
      return {
        x: br.left - sr.left + br.width / 2,
        y: br.top - sr.top + br.height / 2,
        radius: br.width / 2
      };
    }

    function updateFoundUI() {
      const n = state.futureSeen.size;
      pips.forEach((pip, i) => pip.classList.toggle('is-on', i < n));

      if (!statusEl || !lensNextBtn) return;

      if (state.futureClear) {
        statusEl.textContent = 'The future is clear! All 3 future bubbles found.';
        lensNextBtn.hidden = true;
        stage.setAttribute('aria-label', FUTURE_SUMMARY);
      } else if (n === 0) {
        statusEl.textContent = 'Move the glass over the fog to see the future.';
        lensNextBtn.hidden = false;
        lensNextBtn.disabled = false;
      } else {
        statusEl.textContent = `${n} of 3 future bubbles found. Keep looking!`;
        lensNextBtn.hidden = false;
        lensNextBtn.disabled = false;
      }
    }

    function markFound(key) {
      state.futureSeen.add(key);
      const twin = futureGlass.querySelector(`.bubble-group[data-key="${key}"]`);
      if (twin) {
        twin.classList.add('is-ping');
        setPageTimeout(() => twin.classList.remove('is-ping'), 600);
      }
    }

    function clearFuture() {
      if (state.futureClear) return;
      state.futureClear = true;
      if (tweenRaf) {
        cancelAnimationFrame(tweenRaf);
        tweenRaf = null;
      }
      busy = false;
      if (lensNextBtn) lensNextBtn.disabled = true;
      updateFoundUI();
      refreshNav();

      setPageTimeout(() => {
        if (!document.body.contains(stage)) return;
        stage.classList.add('is-ready');
        stage.classList.add('is-clear');
        futureWorld.setAttribute('aria-hidden', 'false');
        stage.setAttribute('aria-label', FUTURE_SUMMARY);
      }, prefersReduced ? 0 : 430);
    }

    function checkAt(x, y) {
      if (state.futureClear) return;
      let foundNow = false;

      bubbles.forEach((group) => {
        const key = group.dataset.key;
        if (state.futureSeen.has(key)) return;
        const c = bubbleCentre(group);
        if (Math.hypot(x - c.x, y - c.y) <= c.radius * 0.64) {
          markFound(key);
          foundNow = true;
        }
      });

      if (foundNow) {
        updateFoundUI();
        if (state.futureSeen.size === bubbles.length) clearFuture();
      }
    }

    function moveFromPointer(e) {
      if (state.futureClear) return;
      if (tweenRaf) {
        cancelAnimationFrame(tweenRaf);
        tweenRaf = null;
        busy = false;
        if (lensNextBtn) lensNextBtn.disabled = false;
      }
      const r = stage.getBoundingClientRect();
      const p = clampLens(e.clientX - r.left, e.clientY - r.top);
      setLens(p.x, p.y);
      checkAt(p.x, p.y);
    }

    stage.addEventListener('pointermove', moveFromPointer);
    stage.addEventListener('pointerdown', moveFromPointer);

    function glideLensTo(tx, ty, duration, done) {
      if (tweenRaf) cancelAnimationFrame(tweenRaf);
      const target = clampLens(tx, ty);
      const startX = lensX;
      const startY = lensY;
      const t0 = performance.now();
      busy = true;

      function tick(now) {
        const t = clamp((now - t0) / Math.max(1, duration), 0, 1);
        const e = 1 - Math.pow(1 - t, 3);
        setLens(startX + (target.x - startX) * e, startY + (target.y - startY) * e);
        if (t < 1) {
          tweenRaf = requestAnimationFrame(tick);
        } else {
          tweenRaf = null;
          busy = false;
          checkAt(target.x, target.y);
          if (typeof done === 'function') done();
        }
      }
      tweenRaf = requestAnimationFrame(tick);
    }

    if (lensNextBtn) {
      lensNextBtn.addEventListener('click', () => {
        if (state.futureClear || busy) return;
        const next = bubbles.find((g) => !state.futureSeen.has(g.dataset.key));
        if (!next) return;

        const c = bubbleCentre(next);
        lensNextBtn.disabled = true;

        // On narrow screens the timeline scrolls sideways — bring the bubble into view.
        if (scrollEl && scrollEl.scrollWidth > scrollEl.clientWidth + 4) {
          const sr = stage.getBoundingClientRect();
          const srect = scrollEl.getBoundingClientRect();
          const screenX = sr.left + c.x;
          if (screenX < srect.left + 90 || screenX > srect.right - 90) {
            scrollEl.scrollTo({
              left: scrollEl.scrollLeft + (screenX - (srect.left + srect.width / 2)),
              behavior: prefersReduced ? 'auto' : 'smooth'
            });
          }
        }

        glideLensTo(c.x, c.y, prefersReduced ? 1 : 420, () => {
          if (!document.body.contains(stage)) return;
          if (!state.futureClear && lensNextBtn) lensNextBtn.disabled = false;
        });
      });
    }

    if (state.futureClear) {
      stage.classList.add('is-ready', 'is-clear');
      futureWorld.setAttribute('aria-hidden', 'false');
      stage.setAttribute('aria-label', FUTURE_SUMMARY);
    } else {
      futureWorld.setAttribute('aria-hidden', 'true');
    }

    updateFoundUI();
  }

  /* ============================================================
     PAGE 3 — DRAG / TAP MATCHING MISSION
     ============================================================ */
  function initDrag() {
    const frame = $('#dragFrame');
    if (!frame) return;

    const bankEl = $('#chipBank');
    const feedbackEl = $('#dragFeedback');
    const checkBtn = $('#checkDragBtn');
    const clearBtn = $('#clearDragBtn');
    const zones = $$('.drop-zone', frame);

    let drag = null;
    let suppressClickUntil = 0;

    function textOf(id) {
      return DRAG_ITEMS[id].text;
    }

    function allFilled() {
      return DRAG_SLOTS.every((s) => Boolean(state.drag.placements[s.id]));
    }

    function setFeedback(message, tone = '') {
      if (!feedbackEl) return;
      feedbackEl.textContent = message;
      feedbackEl.classList.remove('is-info', 'is-warn', 'is-good');
      if (tone) feedbackEl.classList.add(`is-${tone}`);
    }

    function chipHTML(id, inZone = false) {
      const selected = state.drag.selected === id;
      const solved = state.drag.solved;
      return `<div class="sentence-chip${inZone ? ' is-placed' : ''}${selected ? ' is-selected' : ''}" data-chip="${id}" role="button" tabindex="${solved ? '-1' : '0'}" aria-pressed="${selected}" aria-disabled="${solved}" aria-label="Sentence: ${textOf(id)}">${textOf(id)}</div>`;
    }

    function refresh() {
      DRAG_SLOTS.forEach((slot) => {
        const card = frame.querySelector(`.match-card[data-slot="${slot.id}"]`);
        const zone = frame.querySelector(`.drop-zone[data-slot="${slot.id}"]`);
        if (!card || !zone) return;
        const chipId = state.drag.placements[slot.id];
        const checked = state.drag.checked;

        card.classList.toggle('is-right', checked && chipId === slot.id);
        card.classList.toggle('is-wrong', checked && (!chipId || chipId !== slot.id));
        zone.classList.toggle('is-filled', Boolean(chipId));
        zone.classList.toggle('has-selection', Boolean(state.drag.selected));

        if (chipId) {
          zone.innerHTML = chipHTML(chipId, true);
          zone.setAttribute('aria-label', `${slot.time}. ${textOf(chipId)}. ${state.drag.solved ? 'Correct.' : 'Click to pick up this sentence.'}`);
        } else {
          zone.innerHTML = `<span class="drop-hint">Drop the sentence here</span><span class="drop-plus" aria-hidden="true">+</span>`;
          zone.setAttribute('aria-label', `${slot.time}. Empty drop zone.`);
        }
        zone.setAttribute('aria-disabled', state.drag.solved ? 'true' : 'false');
      });

      if (bankEl) {
        bankEl.innerHTML = state.drag.bank.map((id) => chipHTML(id)).join('');
        bankEl.classList.toggle('is-empty', state.drag.bank.length === 0);
        if (state.drag.bank.length === 0) {
          let emptyMsg = 'All sentences are on the page. Press <strong>Check answers</strong>!';
          if (state.drag.solved) {
            emptyMsg = 'All sentences are in the right place! <strong>✓</strong>';
          } else if (state.drag.checked) {
            emptyMsg = 'All sentences are on the page. Check the red cards and try again!';
          }
          bankEl.innerHTML = `<span class="bank-empty">${emptyMsg}</span>`;
        }
      }

      checkBtn.disabled = !allFilled() || state.drag.solved;
      checkBtn.textContent = state.drag.solved ? 'All correct ✓' : 'Check answers';
      checkBtn.classList.toggle('is-done', state.drag.solved);
      clearBtn.disabled = state.drag.solved || (Object.keys(state.drag.placements).length === 0 && !state.drag.selected);
      clearBtn.hidden = state.drag.solved;
    }

    function afterChange() {
      state.drag.checked = false;
      refresh();
      refreshNav();
    }

    function placeChip(chipId, slotId) {
      const p = state.drag.placements;
      const bank = state.drag.bank;
      const fromSlot = Object.keys(p).find((s) => p[s] === chipId) || null;
      if (fromSlot === slotId) return;
      const displaced = p[slotId] || null;

      if (fromSlot) delete p[fromSlot];

      if (displaced && displaced !== chipId) {
        if (fromSlot) {
          p[fromSlot] = displaced;
        } else if (!bank.includes(displaced)) {
          bank.push(displaced);
        }
      }

      p[slotId] = chipId;
      const idx = bank.indexOf(chipId);
      if (idx >= 0) bank.splice(idx, 1);
    }

    function removeFromSlot(slotId) {
      const chip = state.drag.placements[slotId];
      if (!chip) return;
      delete state.drag.placements[slotId];
      if (!state.drag.bank.includes(chip)) state.drag.bank.push(chip);
    }

    function returnChipToBank(chipId) {
      const p = state.drag.placements;
      const fromSlot = Object.keys(p).find((s) => p[s] === chipId);
      if (fromSlot) delete p[fromSlot];
      if (!state.drag.bank.includes(chipId)) state.drag.bank.push(chipId);
    }

    function selectChip(id) {
      if (state.drag.solved) return;
      const already = state.drag.selected === id;
      state.drag.selected = already ? null : id;
      afterChange();
      if (already) setFeedback('', '');
      else setFeedback('Now choose a time for this sentence.', 'info');
    }

    function handleZoneClick(slotId) {
      if (state.drag.solved) return;
      if (state.drag.selected) {
        const chipId = state.drag.selected;
        if (state.drag.placements[slotId] === chipId) {
          removeFromSlot(slotId);
          state.drag.selected = null;
          afterChange();
          setFeedback('Sentence returned to the sentences bank.', 'info');
        } else {
          placeChip(chipId, slotId);
          state.drag.selected = null;
          afterChange();
          if (allFilled()) setFeedback('All 3 are filled. Press Check answers!', 'info');
          else setFeedback('Sentence placed. Keep going!', 'info');
        }
      } else if (state.drag.placements[slotId]) {
        state.drag.selected = state.drag.placements[slotId];
        afterChange();
        setFeedback('Now choose a new time for this sentence.', 'info');
      } else {
        setFeedback('Pick a sentence first, then choose a time.', 'info');
      }
    }

    function checkDrag() {
      if (state.drag.solved) return;
      if (!allFilled()) {
        setFeedback('Put one sentence in each time first.', 'warn');
        return;
      }

      state.drag.checked = true;
      let correct = 0;
      DRAG_SLOTS.forEach((slot) => {
        if (state.drag.placements[slot.id] === slot.id) correct++;
      });
      state.drag.solved = correct === DRAG_SLOTS.length;

      refresh();

      if (state.drag.solved) {
        frame.classList.add('is-solved');
        setFeedback('All 3 are correct! Fantastic work!', 'good');
        refreshNav();
        showToast('Great work! Opening the writing mission…');
        setPageTimeout(() => {
          if (state.page === 3 && state.drag.solved) goToPage(4);
        }, 2550);
      } else {
        setFeedback(`${correct} of 3 are correct. Try again!`, 'warn');
        refreshNav();
        $$('.match-card.is-wrong', frame).forEach((card) => {
          card.classList.remove('shake');
          void card.offsetWidth;
          card.classList.add('shake');
        });
      }
    }

    function startDrag(e) {
      if (state.drag.solved) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const chipEl = e.target.closest('.sentence-chip');
      if (!chipEl) return;

      drag = {
        id: chipEl.dataset.chip,
        chipEl,
        startX: e.clientX,
        startY: e.clientY,
        pointerId: e.pointerId,
        moved: false,
        ghost: null,
        offsetX: 0,
        offsetY: 0
      };

      window.addEventListener('pointermove', onPointerMove, { passive: false });
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerCancel);
    }

    function onPointerMove(e) {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;

      if (!drag.moved && Math.hypot(dx, dy) < 7) return;

      if (!drag.moved) {
        drag.moved = true;
        const r = drag.chipEl.getBoundingClientRect();
        drag.offsetX = drag.startX - r.left;
        drag.offsetY = drag.startY - r.top;

        const ghost = document.createElement('div');
        ghost.className = 'drag-ghost';
        ghost.textContent = textOf(drag.id);
        ghost.style.width = `${r.width}px`;
        document.body.appendChild(ghost);
        drag.ghost = ghost;

        drag.chipEl.classList.add('is-drag-source');
        document.body.classList.add('is-dragging-chip');

        // Clear check marks during a drag (without replacing the chip element).
        if (state.drag.checked) {
          state.drag.checked = false;
          $$('.match-card.is-right, .match-card.is-wrong', frame).forEach((c) => c.classList.remove('is-right', 'is-wrong'));
          setFeedback('', '');
        }
      }

      e.preventDefault();
      drag.ghost.style.left = `${e.clientX - drag.offsetX}px`;
      drag.ghost.style.top = `${e.clientY - drag.offsetY}px`;

      const under = document.elementFromPoint(e.clientX, e.clientY);
      const zone = under ? under.closest('.drop-zone') : null;
      $$('.drop-zone.is-hover', frame).forEach((z) => {
        if (z !== zone) z.classList.remove('is-hover');
      });
      if (zone) zone.classList.add('is-hover');
    }

    function cleanupDragSession() {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      if (drag && drag.ghost) drag.ghost.remove();
      document.body.classList.remove('is-dragging-chip');
      if (frame) {
        frame.classList.remove('is-dragging');
        $$('.drop-zone.is-hover', frame).forEach((z) => z.classList.remove('is-hover'));
      }
      drag = null;
    }

    activeDragCleanup = cleanupDragSession;

    function onPointerUp(e) {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const local = drag;
      cleanupDragSession();

      if (!local.moved) return;

      suppressClickUntil = performance.now() + 350;
      e.preventDefault();

      const under = document.elementFromPoint(e.clientX, e.clientY);
      const zone = under ? under.closest('.drop-zone') : null;
      const fromSlot = Object.keys(state.drag.placements).find((s) => state.drag.placements[s] === local.id) || null;

      if (zone) {
        const slotId = zone.dataset.slot;
        placeChip(local.id, slotId);
        state.drag.selected = null;
        afterChange();
        if (allFilled()) setFeedback('All 3 are filled. Press Check answers!', 'info');
        else setFeedback('Sentence placed. Keep going!', 'info');
      } else if (fromSlot) {
        returnChipToBank(local.id);
        state.drag.selected = null;
        afterChange();
        setFeedback('Sentence returned to the sentences bank.', 'info');
      } else {
        afterChange();
        setFeedback('Drop the sentence on a time card.', 'info');
      }
    }

    function onPointerCancel(e) {
      if (!drag || (e && e.pointerId !== drag.pointerId)) return;
      const wasMoved = drag.moved;
      cleanupDragSession();
      if (wasMoved) {
        state.drag.checked = false;
        state.drag.selected = null;
        refresh();
        refreshNav();
      }
    }

    // Click / tap to select and place
    frame.addEventListener('click', (e) => {
      if (performance.now() < suppressClickUntil) return;

      const chipEl = e.target.closest('.sentence-chip');
      if (chipEl) {
        e.preventDefault();
        selectChip(chipEl.dataset.chip);
        return;
      }

      const zone = e.target.closest('.drop-zone');
      if (zone) {
        e.preventDefault();
        handleZoneClick(zone.dataset.slot);
      }
    });

    // Keyboard equivalent for the custom buttons
    frame.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (e.target.closest('button')) return;

      const chipEl = e.target.closest('.sentence-chip');
      if (chipEl) {
        e.preventDefault();
        selectChip(chipEl.dataset.chip);
        return;
      }
      const zone = e.target.closest('.drop-zone');
      if (zone) {
        e.preventDefault();
        handleZoneClick(zone.dataset.slot);
      }
    });

    frame.addEventListener('pointerdown', startDrag);

    checkBtn.addEventListener('click', checkDrag);

    clearBtn.addEventListener('click', () => {
      if (state.drag.solved) return;
      state.drag.placements = {};
      state.drag.bank = [...DRAG_START_BANK];
      state.drag.selected = null;
      state.drag.checked = false;
      refresh();
      refreshNav();
      setFeedback('All clear. Try again!', 'info');
    });

    refresh();

    // Re-apply feedback / marks after navigating back to this page.
    if (state.drag.solved) {
      setFeedback('All 3 are correct! Fantastic work!', 'good');
    } else if (state.drag.checked) {
      const correct = DRAG_SLOTS.filter((s) => state.drag.placements[s.id] === s.id).length;
      setFeedback(`${correct} of 3 are correct. Try again!`, 'warn');
    }
  }

  /* ============================================================
     PAGE 4 — WRITING MISSION
     ============================================================ */
  function normalizeAnswer(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[’‘‛`´]/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  }

  function initWrite() {
    const frame = $('#writeFrame');
    if (!frame) return;

    const inputs = $$('.write-input', frame);
    const checkBtn = $('#checkWriteBtn');
    const feedbackEl = $('#writeFeedback');

    function setFeedback(message, tone = '') {
      if (!feedbackEl) return;
      feedbackEl.textContent = message;
      feedbackEl.classList.remove('is-info', 'is-warn', 'is-good');
      if (tone) feedbackEl.classList.add(`is-${tone}`);
    }

    function itemEl(id) {
      return frame.querySelector(`.write-item[data-id="${id}"]`);
    }

    function inputEl(id) {
      return frame.querySelector(`.write-input[data-id="${id}"]`);
    }

    function applyMark(id, ok) {
      const item = itemEl(id);
      const input = inputEl(id);
      if (!item || !input) return;
      item.classList.toggle('is-right', Boolean(ok));
      item.classList.toggle('is-wrong', !ok);
      if (ok) input.removeAttribute('aria-invalid');
      else input.setAttribute('aria-invalid', 'true');
    }

    function clearMark(id) {
      const item = itemEl(id);
      const input = inputEl(id);
      if (!item || !input) return;
      item.classList.remove('is-right', 'is-wrong');
      input.removeAttribute('aria-invalid');
    }

    function updateButton() {
      if (state.write.solved) return;
      const filled = WRITE_ITEMS.every((w) => String(state.write.values[w.id] || '').trim().length > 0);
      checkBtn.disabled = !filled;
    }

    function checkWrite() {
      if (state.write.solved) return;

      const missing = WRITE_ITEMS.filter((w) => !String(state.write.values[w.id] || '').trim());
      if (missing.length) {
        missing.forEach((w) => {
          const item = itemEl(w.id);
          const input = inputEl(w.id);
          if (item) {
            item.classList.remove('is-right');
            item.classList.add('is-wrong');
          }
          if (input) input.setAttribute('aria-invalid', 'true');
        });
        setFeedback('Write all three sentences first.', 'warn');
        const first = inputEl(missing[0].id);
        if (first) first.focus();
        return;
      }

      let correct = 0;
      const results = {};
      WRITE_ITEMS.forEach((w) => {
        const answer = normalizeAnswer(state.write.values[w.id]);
        const ok = w.rule.test(answer);
        results[w.id] = ok;
        if (ok) correct++;
        applyMark(w.id, ok);
      });

      state.write.results = results;
      state.write.checked = true;
      state.write.attempts += 1;
      state.write.solved = correct === WRITE_ITEMS.length;

      if (state.write.solved) {
        frame.classList.add('is-solved');
        inputs.forEach((input) => { input.readOnly = true; });
        checkBtn.disabled = true;
        checkBtn.textContent = 'All correct ✓';
        checkBtn.classList.add('is-done');
        setFeedback('All 3 are correct! Fantastic! Opening your certificate…', 'good');
        updateButton();
        refreshNav();
        showToast('Perfect! Opening your Future Detective certificate…');
        setPageTimeout(() => {
          if (state.page === 4 && state.write.solved) goToPage(5);
        }, 2550);
      } else {
        setFeedback(`${correct} of 3 are correct. Check the red cards and try again!`, 'warn');
        updateButton();
        refreshNav();
        const firstWrong = WRITE_ITEMS.find((w) => !results[w.id]);
        if (firstWrong) {
          const firstInput = inputEl(firstWrong.id);
          if (firstInput) firstInput.focus();
        }
      }
    }

    inputs.forEach((input) => {
      const id = input.dataset.id;
      input.value = state.write.values[id] || '';
      if (state.write.solved) input.readOnly = true;

      if (state.write.checked && typeof state.write.results[id] === 'boolean' && !state.write.solved) {
        applyMark(id, state.write.results[id]);
      }

      input.addEventListener('input', () => {
        if (state.write.solved) return;
        state.write.values[id] = input.value;
        clearMark(id);
        if (state.write.checked) {
          state.write.checked = false;
          setFeedback('', '');
        }
        updateButton();
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          checkWrite();
        }
      });
    });

    checkBtn.addEventListener('click', checkWrite);

    if (state.write.solved) {
      frame.classList.add('is-solved');
      checkBtn.disabled = true;
      checkBtn.textContent = 'All correct ✓';
      checkBtn.classList.add('is-done');
      setFeedback('All 3 are correct! Fantastic work!', 'good');
    } else if (state.write.checked) {
      const correct = WRITE_ITEMS.filter((w) => state.write.results[w.id]).length;
      setFeedback(`${correct} of 3 are correct. Check the red cards and try again!`, 'warn');
      updateButton();
    } else {
      updateButton();
    }
  }

  /* ============================================================
     PAGE 5 — CERTIFICATE / RECAP
     ============================================================ */
  function initFinish() {
    const host = $('#finishConfetti');
    if (host) {
      const colors = ['#ff5a3c', '#ffc53d', '#20c7b6', '#8b5cf6', '#57b8ff', '#ff7ab8', '#fff4dc'];
      const rand = seededRandom(1612);
      for (let i = 0; i < 72; i++) {
        const piece = document.createElement('span');
        piece.className = 'confetti-piece';
        const size = 6 + rand() * 8;
        piece.style.cssText = [
          `--cx:${(rand() * 100).toFixed(2)}%`,
          `--cd:${(rand() * 4.5).toFixed(2)}s`,
          `--ct:${(4.5 + rand() * 4.5).toFixed(2)}s`,
          `--cr:${(rand() * 720 - 360).toFixed(0)}deg`,
          `--cs:${size.toFixed(1)}px`,
          `--cc:${colors[Math.floor(rand() * colors.length)]}`,
          `--ch:${(size * (rand() > 0.5 ? 0.45 : 1)).toFixed(1)}px`
        ].join(';');
        host.appendChild(piece);
      }
    }

    const replay = $('#finishReplayBtn');
    if (replay) replay.addEventListener('click', restartSite);

    const timeline = $('#finishTimelineBtn');
    if (timeline) timeline.addEventListener('click', () => goToPage(2));
  }

  /* ============================================================
     GLOBAL BINDINGS & BOOT
     ============================================================ */
  function bindCinematic() {
    const startBtn = $('#startBtn');
    if (startBtn) startBtn.addEventListener('click', startStory);

    const skipBtn = $('#skipBtn');
    if (skipBtn) skipBtn.addEventListener('click', skipIntro);

    const enterBtn = $('#enterComicBtn');
    if (enterBtn) enterBtn.addEventListener('click', openComic);
  }

  function bindChrome() {
    const restartBtn = $('#restartBtn');
    if (restartBtn) restartBtn.addEventListener('click', restartSite);

    // If the visitor leaves "skip intro" or captions before starting, keep them hidden.
    // (The start overlay is always on top until "Start the story" is pressed.)
  }

  function init() {
    resetState();
    mountCinematic();
    bindCinematic();
    bindChrome();

    // Preload/first paint of the comic is lazy; nothing to do until the user enters.
    const startBtn = $('#startBtn');
    if (startBtn) {
      window.setTimeout(() => startBtn.focus({ preventScroll: true }), 120);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
