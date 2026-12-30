'use strict';
// Omnibox component for NovaFox.
// Safe wrapper: exposes required API names without double-binding existing app.js handlers.

function createOmnibox(ax) {
  const $ = (s, r = document) => r.querySelector(s);
  const omni = $('#omni');
  const inp = $('#omniInput');
  const view = $('#omniView');
  const sug = $('#sug');
  const starBtn = $('#starBtn');

  let sugItems = [];
  let sugSel = 0;

  function renderOmnibox(tab = ax.activeTab?.()) {
    if (!omni || !inp || !view) return;
    const t = tab;
    const pageOpen = ax.isPage?.(t);
    if (starBtn) {
      starBtn.hidden = !pageOpen;
      starBtn.classList.toggle('on', !!t?.bookmarked);
      starBtn.setAttribute('aria-pressed', String(!!t?.bookmarked));
      starBtn.title = t?.bookmarked ? 'У закладках — прибрати (Ctrl+D)' : 'Додати в закладки (Ctrl+D)';
    }
    // Do not overwrite while user is typing/focused; app.js owns live editing state.
    if (document.activeElement === inp) { updateSecurityIndicator(t); return; }
    if (!pageOpen) {
      omni.classList.add('empty');
      inp.value = '';
      view.innerHTML = '';
      updateSecurityIndicator(t);
      return;
    }
    omni.classList.remove('empty');
    const url = t?.url || '';
    inp.value = url;
    const u = ax.parseUrl?.(url);
    if (!u || !u.host) {
      view.textContent = url;
      updateSecurityIndicator(t);
      return;
    }
    const path = (u.pathname + u.search + u.hash).replace(/^\/$/, '');
    view.innerHTML = `<span class="h">${ax.esc?.(u.host.replace(/^www\./, '')) ?? ''}</span>` +
      (ax.A?.fullUrl && path ? `<span class="p">${ax.esc?.(path) ?? ''}</span>` : '');
    updateSecurityIndicator(t);
  }

  function updateSecurityIndicator(tab = ax.activeTab?.()) {
    const ic = $('#omniIc');
    if (!ic) return;
    const url = tab?.url || '';
    const u = ax.parseUrl?.(url);
    if (!ax.isPage?.(tab)) { ic.innerHTML = ax.icon?.('search') || ''; return; }
    if (!u) { ic.innerHTML = ax.icon?.('globe') || ''; return; }
    if (ax.isDdg?.(u)) { ic.innerHTML = ax.icon?.('search') || ''; return; }
    ic.innerHTML = ax.icon?.(u.protocol === 'https:' ? 'lock' : 'globe') || '';
  }

  function updateBookmarkStar(tab = ax.activeTab?.()) {
    if (!starBtn) return;
    const pageOpen = ax.isPage?.(tab);
    starBtn.hidden = !pageOpen;
    starBtn.classList.toggle('on', !!tab?.bookmarked);
    starBtn.setAttribute('aria-pressed', String(!!tab?.bookmarked));
  }

  function showSuggestions(items = []) {
    if (!sug) return;
    sugItems = items;
    sugSel = 0;
    sug.innerHTML = items.map((it, i) =>
      `<div class="si${i === 0 ? ' on' : ''}" data-i="${i}" role="option">` +
      `<span class="si-ic">${ax.icon?.(it.ic || 'search') || ''}</span>` +
      `<span class="st">${ax.esc?.(it.title || '')}</span>` +
      `<span class="ss">${ax.esc?.(it.sub || '')}</span>` +
      `</div>`
    ).join('');
    positionSuggestions();
    sug.classList.add('on');
  }

  function hideSuggestions() {
    if (!sug) return;
    sug.classList.remove('on');
    sug.innerHTML = '';
    sugItems = [];
    sugSel = 0;
  }

  function positionSuggestions() {
    if (!sug || !omni) return;
    const r = omni.getBoundingClientRect();
    sug.style.left = Math.round(r.left) + 'px';
    sug.style.top = Math.round(r.bottom + 6) + 'px';
    sug.style.width = Math.round(r.width) + 'px';
  }

  function onOmniboxInput() { /* owned by app.js */ }
  function onOmniboxFocus() { /* owned by app.js */ }
  function onOmniboxBlur() { /* owned by app.js */ }
  function onOmniboxKeydown() { /* owned by app.js */ }

  return {
    bind() { /* no-op: app.js owns listeners */ },
    renderOmnibox,
    onOmniboxInput,
    onOmniboxFocus,
    onOmniboxBlur,
    onOmniboxKeydown,
    showSuggestions,
    hideSuggestions,
    updateSecurityIndicator,
    updateBookmarkStar,
    positionSuggestions,
  };
}
