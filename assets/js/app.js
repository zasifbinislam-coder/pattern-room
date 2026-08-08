/* THREADBOUND — gallery, lookbook and detail plate wiring. */
(function () {
  'use strict';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const state = {
    query: '',
    category: 'All',
    sort: 'default',
    visible: KITS.slice(),
    page: 0,
    detail: { kit: null, view: 'front', variant: null }
  };

  /* ───────── theme ───────── */

  const themeBtn = $('#themeBtn');
  const themeLabel = $('#themeLabel');
  const savedTheme = localStorage.getItem('tb-theme');
  if (savedTheme) setTheme(savedTheme);

  function setTheme(mode) {
    document.documentElement.dataset.theme = mode;
    themeLabel.textContent = mode === 'dark' ? 'Dark' : 'Paper';
    localStorage.setItem('tb-theme', mode);
  }
  themeBtn.addEventListener('click', () => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  /* ───────── hero ───────── */

  function buildHero() {
    const picks = ['k01', 'k10', 'k08'].map((id) => KITS.find((k) => k.id === id));
    $('#heroArt').innerHTML = picks
      .map((k) => `<div class="float">${renderJersey(k, { view: 'front' })}</div>`)
      .join('');
  }

  function buildStats() {
    $('#statKits').textContent = KITS.length;
    $('#statSports').textContent = new Set(KITS.map((k) => k.category)).size;
    $('#statClubs').textContent = new Set(KITS.map((k) => k.team)).size;
  }

  /* ───────── filters ───────── */

  function buildChips() {
    const cats = ['All'].concat(Array.from(new Set(KITS.map((k) => k.category))).sort());
    $('#chips').innerHTML = cats
      .map((c) => `<button class="chip" type="button" data-cat="${c}" aria-pressed="${c === 'All'}">${c}</button>`)
      .join('');
    $('#chips').addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      state.category = btn.dataset.cat;
      $$('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === btn)));
      applyFilters();
    });
  }

  function matches(kit) {
    if (state.category !== 'All' && kit.category !== state.category) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    return [kit.name, kit.team, kit.category, kit.kitType, kit.sponsor, kit.player, kit.pattern, kit.season]
      .join(' ').toLowerCase().includes(q);
  }

  const SORTERS = {
    default: null,
    az: (a, b) => a.name.localeCompare(b.name),
    club: (a, b) => a.team.localeCompare(b.team) || a.name.localeCompare(b.name),
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price
  };

  function applyFilters() {
    let list = KITS.filter(matches);
    const cmp = SORTERS[state.sort];
    if (cmp) list = list.slice().sort(cmp);
    state.visible = list;
    renderGrid();
  }

  /* ───────── gallery ───────── */

  function cardMarkup(kit, i) {
    const c = kit.colors;
    const flag = kit.badge ? `<span class="flag">${kit.badge}</span>` : '';
    return `<article class="card" role="button" tabindex="0" data-id="${kit.id}"
      aria-label="${kit.name}, ${kit.team}" style="animation-delay:${Math.min(i, 12) * 35}ms">
      ${flag}
      <div class="card-art">
        <div class="face front">${renderJersey(kit, { view: 'front' })}</div>
        <div class="face back">${renderJersey(kit, { view: 'back' })}</div>
        <span class="flip-hint">Back view</span>
      </div>
      <div class="card-body">
        <p class="card-club">${kit.team} · ${kit.season}</p>
        <h3 class="card-name">${kit.name}</h3>
        <div class="card-meta">
          <span class="card-tag">${kit.category} · ${kit.kitType}</span>
          <span class="card-price">$${kit.price}</span>
        </div>
        <div class="swatches">
          <span class="sw" style="background:${c.primary}"></span>
          <span class="sw" style="background:${c.secondary}"></span>
          <span class="sw" style="background:${c.accent}"></span>
        </div>
      </div>
    </article>`;
  }

  function renderGrid() {
    const grid = $('#grid');
    grid.innerHTML = state.visible.map(cardMarkup).join('');
    $('#resultCount').textContent = state.visible.length;
    $('#empty').hidden = state.visible.length !== 0;
  }

  $('#grid').addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (card) openDetail(card.dataset.id);
  });

  $('#grid').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.card');
    if (!card) return;
    e.preventDefault();
    openDetail(card.dataset.id);
  });

  $('#search').addEventListener('input', (e) => {
    state.query = e.target.value;
    applyFilters();
  });

  $('#sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    applyFilters();
  });

  /* ───────── lookbook ───────── */

  function specList(kit) {
    const rows = [
      ['Sport', kit.category],
      ['Kit', kit.kitType + ' · ' + kit.season],
      ['Fabric', kit.fabric],
      ['Weight', kit.weight],
      ['Fit', kit.fit],
      ['Squad no.', kit.number + ' — ' + kit.player]
    ];
    return `<dl class="spec-list">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  }

  function paintSpread() {
    const kit = KITS[state.page];
    $('#pageLeft').innerHTML = `<div class="plate">${renderJersey(kit, { view: 'front' })}</div>`;
    $('#pageRight').innerHTML = `
      <p class="plate-club">${kit.team} · ${kit.category}</p>
      <h3 class="plate-name">${kit.name}</h3>
      <p class="plate-story">${kit.story}</p>
      ${specList(kit)}
      <div class="size-row">${kit.sizes.map((s) => `<span class="size">${s}</span>`).join('')}</div>
      <p class="detail-price">$${kit.price} <small>retail</small></p>`;
    $('#bookFolio').textContent =
      'Plate ' + String(state.page + 1).padStart(2, '0') + ' / ' + KITS.length;
    $$('#bookDots .dot').forEach((d, i) =>
      d.setAttribute('aria-current', String(i === state.page)));
  }

  function buildDots() {
    $('#bookDots').innerHTML = KITS
      .map((k, i) => `<button class="dot" type="button" data-i="${i}" aria-label="Plate ${i + 1}: ${k.name}"></button>`)
      .join('');
    $('#bookDots').addEventListener('click', (e) => {
      const d = e.target.closest('.dot');
      if (d) turn(Number(d.dataset.i));
    });
  }

  let turning = false;
  function turn(index) {
    const next = (index + KITS.length) % KITS.length;
    if (turning || next === state.page) return;
    turning = true;
    const spread = $('#spread');
    spread.classList.add('turn-out');
    setTimeout(() => {
      state.page = next;
      paintSpread();
      spread.classList.remove('turn-out');
      spread.classList.add('turn-in');
      setTimeout(() => { spread.classList.remove('turn-in'); turning = false; }, 300);
    }, 260);
  }

  $('#bookPrev').addEventListener('click', () => turn(state.page - 1));
  $('#bookNext').addEventListener('click', () => turn(state.page + 1));

  /* ───────── detail plate ───────── */

  const modal = $('#modal');
  let lastFocus = null;

  function colorways(kit) {
    const c = kit.colors;
    return [
      { label: 'As issued', variant: null, dot: c.primary },
      { label: 'Inverted', variant: { primary: c.secondary, secondary: c.primary }, dot: c.secondary },
      { label: 'Blackout', variant: { primary: '#141416', secondary: '#2b2b30', collar: c.accent, text: c.accent }, dot: '#141416' },
      { label: 'Chalk', variant: { primary: '#f3f0e9', secondary: '#dcd7ca', collar: c.primary, text: c.primary }, dot: '#f3f0e9' }
    ];
  }

  function paintDetail() {
    const { kit, view, variant } = state.detail;
    const ways = colorways(kit);
    $('#modalBody').innerHTML = `
      <div class="detail">
        <div class="detail-art">
          <div class="detail-stage" id="detailStage">${renderJersey(kit, { view, variant })}</div>
          <div class="view-toggle" id="viewToggle">
            <button type="button" data-view="front" aria-pressed="${view === 'front'}">Front</button>
            <button type="button" data-view="back" aria-pressed="${view === 'back'}">Back</button>
          </div>
        </div>
        <div class="detail-info">
          <div class="detail-badges">
            ${kit.badge ? `<span class="pill hot">${kit.badge}</span>` : ''}
            <span class="pill">${kit.category}</span>
            <span class="pill">${kit.kitType}</span>
            <span class="pill">${kit.season}</span>
          </div>
          <p class="plate-club">${kit.team}</p>
          <h3 id="mTitle">${kit.name}</h3>
          <p class="plate-story">${kit.story}</p>
          ${specList(kit)}
          <div>
            <p class="card-club">Colourway</p>
            <div class="colorways" id="colorways">
              ${ways.map((w, i) => `<button class="cw" type="button" data-i="${i}" title="${w.label}"
                  aria-label="${w.label}" style="background:${w.dot}"
                  aria-pressed="${i === state.detail.wayIndex}"></button>`).join('')}
            </div>
          </div>
          <div>
            <p class="card-club">Sizes</p>
            <div class="size-row">${kit.sizes.map((s) => `<span class="size">${s}</span>`).join('')}</div>
          </div>
          <p class="detail-price">$${kit.price} <small>retail</small></p>
        </div>
      </div>`;

    $('#viewToggle').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      state.detail.view = b.dataset.view;
      paintDetail();
    });

    $('#colorways').addEventListener('click', (e) => {
      const b = e.target.closest('.cw');
      if (!b) return;
      const i = Number(b.dataset.i);
      state.detail.wayIndex = i;
      state.detail.variant = ways[i].variant;
      paintDetail();
    });
  }

  function openDetail(id) {
    const kit = KITS.find((k) => k.id === id);
    if (!kit) return;
    lastFocus = document.activeElement;
    state.detail = { kit, view: 'front', variant: null, wayIndex: 0 };
    paintDetail();
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    $('.modal-close').focus();
  }

  function closeDetail() {
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus();
  }

  modal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) closeDetail();
  });

  /* ───────── keyboard ───────── */

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) { closeDetail(); return; }
    if (!modal.hidden) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (e.key === 'ArrowLeft') turn(state.page - 1);
    if (e.key === 'ArrowRight') turn(state.page + 1);
  });

  /* ───────── boot ───────── */

  buildHero();
  buildStats();
  buildChips();
  buildDots();
  applyFilters();
  paintSpread();
})();
