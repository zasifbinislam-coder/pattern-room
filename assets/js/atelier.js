/* THE PATTERN ROOM — horizontal plate deck, lazily hydrated. */
(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  const deck = $('#deck');
  const body = document.body;

  const state = {
    sport: 'All',
    mode: localStorage.getItem('pr-mode') || 'colour',
    face: 'front',
    surface: localStorage.getItem('pr-surface') || 'paper',
    kits: KITS.slice(),
    index: 0
  };

  const setView = () => { body.dataset.view = state.mode + '-' + state.face; };

  /* ───────── plate markup ───────── */

  const specRow = (k, v) => `<div class="row"><span class="k">${k}</span><i class="lead"></i><span class="v">${v}</span></div>`;

  function notesList(face) {
    return `<ul class="notes" data-face-block="${face}">${TECH_NOTES[face].map((n, i) =>
      `<li><b>${i + 1}</b><span><em>${n.label}</em>${n.note}</span></li>`).join('')}</ul>`;
  }

  function plateInner(kit, n, total) {
    const c = kit.colors;
    const chip = (hex, label) =>
      `<div class="chip-col"><i style="background:${hex}"></i><small>${label}<br>${hex.toUpperCase()}</small></div>`;

    return `
      <div class="ghost" aria-hidden="true">${String(n).padStart(2, '0')}</div>

      <div class="band">
        <div class="band-l">
          <span class="plate-no">${String(n).padStart(2, '0')}</span>
          <h2 class="kit-name">${kit.name}</h2>
        </div>
        <div class="band-r">
          <b>${kit.team}</b>
          <span class="u">${kit.category} · ${kit.kitType} · ${kit.season}</span>
        </div>
      </div>

      <div class="cols">
        <div class="col col-left">
          <div>
            <p class="block-title">Note</p>
            <p class="story">${kit.story}</p>
          </div>
          <div>
            <p class="block-title">Construction</p>
            ${notesList('front')}${notesList('back')}
          </div>
          <div class="stamp"><span>Threadbound Archive</span><b>${kit.id.toUpperCase()}</b><span>Plate ${String(n).padStart(2, '0')} / ${total}</span></div>
        </div>

        <div class="col col-mid">
          <div class="stage">
            <div data-key="colour-front">${renderJersey(kit, { view: 'front' })}</div>
            <div data-key="colour-back">${renderJersey(kit, { view: 'back' })}</div>
            <div data-key="tech-front">${renderTechnical(kit, { view: 'front' })}</div>
            <div data-key="tech-back">${renderTechnical(kit, { view: 'back' })}</div>
          </div>
        </div>

        <div class="col col-right">
          <div>
            <p class="block-title">Specification</p>
            <div class="spec">
              ${specRow('Pattern', kit.pattern)}
              ${specRow('Fabric', kit.fabric)}
              ${specRow('Weight', kit.weight)}
              ${specRow('Block', kit.fit)}
              ${specRow('Squad no.', kit.number)}
              ${specRow('Name', kit.player)}
              ${specRow('Sponsor', kit.sponsor || '—')}
              ${specRow('Retail', '$' + kit.price)}
            </div>
          </div>
          <div>
            <p class="block-title">Colourway</p>
            <div class="chips">
              ${chip(c.primary, 'Ground')}${chip(c.secondary, 'Second')}${chip(c.accent, 'Accent')}
            </div>
          </div>
          <div>
            <p class="block-title">Size run</p>
            <div class="sizes">${kit.sizes.map((s) => `<span>${s}</span>`).join('')}</div>
          </div>
        </div>
      </div>`;
  }

  function coverPlate(total) {
    return `<section class="plate cover" data-static="1">
      <div class="cover-rule"></div>
      <p class="u">Threadbound · Volume One · Season 2025/26</p>
      <h1>The<br>Pattern<br><em>Room</em></h1>
      <p class="sub">An archive of ${KITS.length} match kits, filed sideways. Every shirt is drawn — never photographed — so it can be stripped back to a construction plate whenever you want to see how it is actually put together.</p>
      <div class="cover-meta">
        <div><b>${KITS.length}</b><span class="u">Plates</span></div>
        <div><b>${new Set(KITS.map((k) => k.category)).size}</b><span class="u">Sports</span></div>
        <div><b>${new Set(KITS.map((k) => k.team)).size}</b><span class="u">Clubs</span></div>
        <div><b>${new Set(KITS.map((k) => k.pattern)).size}</b><span class="u">Patterns</span></div>
      </div>
      <div class="hint"><i></i> Scroll, drag or press → to file through</div>
      <div class="cover-rule"></div>
    </section>`;
  }

  function colophonPlate() {
    return `<section class="plate colophon" data-static="1">
      <p class="u">End of volume</p>
      <h2>Drawn, not<br>photographed.</h2>
      <p>Each plate is generated from a single record — colours, pattern, fabric, size run — and rendered twice: once as cloth, once as a construction drawing with the seams, dimensions and callouts exposed. Nothing here is a bitmap.</p>
      <p>Toggle <strong>BLUEPRINT</strong> in the masthead to read the whole archive as cyanotype. The earlier gallery layout is still filed at <a href="classic.html">classic.html</a>.</p>
      <p class="u">Threadbound · Pattern Room · Volume One</p>
    </section>`;
  }

  /* ───────── deck build + lazy hydration ───────── */

  let observer = null;

  function hydrate(plate) {
    if (!plate || plate.dataset.ready === '1' || plate.dataset.static === '1') return;
    const kit = state.kits[Number(plate.dataset.i)];
    plate.innerHTML = plateInner(kit, Number(plate.dataset.i) + 1, state.kits.length);
    plate.dataset.ready = '1';
  }

  /* Hydrate a plate and its neighbours up front. The observer below is only a
     top-up — jumping straight to a deep link must not wait on it. */
  function hydrateAround(i) {
    const plates = $$('.plate', deck);
    for (let n = i - 1; n <= i + 1; n++) hydrate(plates[n]);
  }

  function buildDeck() {
    if (observer) observer.disconnect();

    deck.innerHTML = coverPlate() +
      state.kits.map((k, i) =>
        `<section class="plate" data-i="${i}" aria-label="Plate ${i + 1}: ${k.name}"></section>`).join('') +
      colophonPlate();

    const plates = $$('.plate', deck);

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) hydrate(e.target); });
      }, { root: deck, rootMargin: '0px 150%' });
      plates.forEach((p) => observer.observe(p));
    } else {
      plates.forEach(hydrate);
    }
    // the opening plates are needed immediately, before the observer has run
    plates.slice(0, 3).forEach(hydrate);
    hydrateAround(state.index);

    buildTicks(plates.length);
    state.index = 0;
    deck.scrollLeft = 0;
    paintFolio();
  }

  const plateCount = () => $$('.plate', deck).length;

  /* ───────── ruler ───────── */

  function buildTicks(n) {
    $('#ticks').innerHTML = Array.from({ length: n }, (_, i) =>
      `<button class="tick" type="button" data-i="${i}" data-major="${i % 5 === 0 ? 1 : 0}"
        aria-label="Go to plate ${i}"></button>`).join('');
  }

  function paintFolio() {
    const n = plateCount();
    const label = state.index === 0 ? 'COVER'
      : state.index === n - 1 ? 'COLOPHON'
      : 'PLATE ' + String(state.index).padStart(2, '0');
    $('#folio').innerHTML = `<b>${label}</b> / ${String(n - 2).padStart(2, '0')} PLATES`;
    $$('#ticks .tick').forEach((t, i) => t.setAttribute('aria-current', String(i === state.index)));
    syncHash();
  }

  /* ───────── navigation ───────── */

  let locked = false;

  function goTo(i, instant) {
    const n = plateCount();
    const target = Math.max(0, Math.min(n - 1, i));
    hydrateAround(target);
    if (target === state.index && deck.scrollLeft === target * deck.clientWidth) return;
    state.index = target;
    locked = true;
    deck.scrollTo({ left: target * deck.clientWidth, behavior: instant ? 'auto' : 'smooth' });
    paintFolio();
    setTimeout(() => { locked = false; }, instant ? 60 : 460);
  }

  const step = (d) => goTo(state.index + d);

  deck.addEventListener('scroll', () => {
    if (locked) return;
    const i = Math.round(deck.scrollLeft / deck.clientWidth);
    if (i !== state.index) { state.index = i; hydrateAround(i); paintFolio(); }
  }, { passive: true });

  // vertical wheels drive the horizontal deck, one plate per gesture
  deck.addEventListener('wheel', (e) => {
    const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(d) < 4) return;
    e.preventDefault();
    if (locked) return;
    step(d > 0 ? 1 : -1);
  }, { passive: false });

  $('#next').addEventListener('click', () => step(1));
  $('#prev').addEventListener('click', () => step(-1));
  $('#ticks').addEventListener('click', (e) => {
    const t = e.target.closest('.tick');
    if (t) goTo(Number(t.dataset.i));
  });

  document.addEventListener('keydown', (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const keys = {
      ArrowRight: () => step(1), ArrowLeft: () => step(-1),
      PageDown: () => step(1), PageUp: () => step(-1),
      Home: () => goTo(0), End: () => goTo(plateCount() - 1),
      ' ': () => step(1)
    };
    if (keys[e.key]) { e.preventDefault(); keys[e.key](); }
    if (e.key === 't' || e.key === 'T') setMode(state.mode === 'tech' ? 'colour' : 'tech');
    if (e.key === 'f' || e.key === 'F') setFace(state.face === 'front' ? 'back' : 'front');
  });

  /* drag to pan */
  let drag = null;
  deck.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a')) return;
    drag = { x: e.clientX, left: deck.scrollLeft, moved: false };
    deck.classList.add('dragging');
  });
  deck.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) drag.moved = true;
    deck.scrollLeft = drag.left - dx;
  });
  function endDrag() {
    if (!drag) return;
    deck.classList.remove('dragging');
    const wasMoved = drag.moved;
    drag = null;
    if (wasMoved) goTo(Math.round(deck.scrollLeft / deck.clientWidth));
  }
  deck.addEventListener('pointerup', endDrag);
  deck.addEventListener('pointercancel', endDrag);
  deck.addEventListener('pointerleave', endDrag);

  window.addEventListener('resize', () => {
    deck.scrollLeft = state.index * deck.clientWidth;
  });

  /* ───────── toggles ───────── */

  function press(groupSel, value, attr) {
    $$(groupSel + ' button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[attr] === value)));
  }

  function setMode(m) {
    state.mode = m; setView(); press('#modeSeg', m, 'mode');
    localStorage.setItem('pr-mode', m);
  }
  function setFace(f) {
    state.face = f; setView(); press('#faceSeg', f, 'face');
  }
  function setSurface(s) {
    state.surface = s;
    document.documentElement.dataset.surface = s;
    press('#surfaceSeg', s, 'surface');
    localStorage.setItem('pr-surface', s);
  }

  $('#modeSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (b) setMode(b.dataset.mode);
  });
  $('#faceSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (b) setFace(b.dataset.face);
  });
  $('#surfaceSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (b) setSurface(b.dataset.surface);
  });

  /* ───────── sport index ───────── */

  function buildTabs() {
    const cats = ['All'].concat(Array.from(new Set(KITS.map((k) => k.category))));
    $('#tabs').innerHTML = cats.map((c) =>
      `<button class="tab" type="button" data-cat="${c}" aria-pressed="${c === 'All'}">${c === 'All' ? 'All Plates' : c}</button>`).join('');
    $('#tabs').addEventListener('click', (e) => {
      const b = e.target.closest('.tab');
      if (!b) return;
      state.sport = b.dataset.cat;
      $$('#tabs .tab').forEach((t) => t.setAttribute('aria-pressed', String(t === b)));
      state.kits = state.sport === 'All' ? KITS.slice() : KITS.filter((k) => k.category === state.sport);
      buildDeck();
      goTo(1);
    });
  }

  /* ───────── deep links: ?view=tech-back#p07 ───────── */

  function readLink() {
    const view = new URLSearchParams(location.search).get('view');
    if (view) {
      const [m, f] = view.split('-');
      if (m === 'colour' || m === 'tech') state.mode = m;
      if (f === 'front' || f === 'back') state.face = f;
    }
    const surface = new URLSearchParams(location.search).get('surface');
    if (surface === 'paper' || surface === 'blueprint') state.surface = surface;
  }

  function jumpToHash(instant) {
    const m = /^#p(\d+)$/.exec(location.hash);
    if (m) goTo(Math.min(Number(m[1]), plateCount() - 1), instant);
  }

  let hashTimer;
  function syncHash() {
    clearTimeout(hashTimer);
    hashTimer = setTimeout(() => {
      const h = state.index === 0 ? ' ' : '#p' + String(state.index).padStart(2, '0');
      history.replaceState(null, '', state.index === 0 ? location.pathname + location.search : h);
    }, 300);
  }

  window.addEventListener('hashchange', jumpToHash);

  /* ───────── boot ───────── */

  readLink();
  setSurface(state.surface);
  setMode(state.mode);
  setFace(state.face);
  buildTabs();
  buildDeck();
  jumpToHash(true);
})();

