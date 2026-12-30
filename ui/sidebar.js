'use strict';
// Sidebar component for NovaFox (lightweight wrapper around existing sidebar DOM).

function createSidebar(ax) {
  const $ = (s, r = document) => r.querySelector(s);
  const side = $('#side');
  const top = $('#sideTop');

  const sections = [
    { id: 'bookmarks', icon: 'star', label: 'Закладки', action: () => ax.openSettings?.('data') },
    { id: 'history', icon: 'clock', label: 'Історія', action: () => ax.send?.({ cmd: 'open_history' }) },
    { id: 'downloads', icon: 'download', label: 'Завантаження', action: () => ax.send?.({ cmd: 'open_downloads' }) },
    { id: 'extensions', icon: 'puzzle', label: 'Розширення', action: () => ax.openSettings?.('extensions') },
    { id: 'settings', icon: 'sliders', label: 'Налаштування', action: () => ax.openSettings?.() },
  ];

  function renderSection(section) {
    return `<button class="side-sec" data-side-sec="${section.id}" title="${ax.esc?.(section.label) || section.label}" aria-label="${ax.esc?.(section.label) || section.label}">
      <span class="side-sec-ic">${ax.icon?.(section.icon) || ''}</span>
      <span class="side-sec-t">${ax.esc?.(section.label) || section.label}</span>
    </button>`;
  }

  function renderSidebar() {
    if (!side) return;
    // Preserve existing top controls (pin/spaces) managed by app.js; add a lightweight section list if missing.
    let list = side.querySelector('.side-sections');
    if (!list) {
      list = document.createElement('div');
      list.className = 'side-sections';
      list.innerHTML = sections.map(renderSection).join('');
      side.appendChild(list);
    } else {
      list.innerHTML = sections.map(renderSection).join('');
    }
    if (top && !top.dataset.ready) top.dataset.ready = '1';
  }

  function toggleSidebar(force) {
    if (!side) return;
    const collapsed = typeof force === 'boolean' ? force : !side.classList.contains('collapsed');
    side.classList.toggle('collapsed', collapsed);
    ax.setA?.('sideFold', collapsed ? 'icons' : 'hide');
  }

  function onSectionClick(e) {
    const btn = e.target.closest('[data-side-sec]');
    if (!btn) return;
    const sec = sections.find(s => s.id === btn.dataset.sideSec);
    if (sec) sec.action();
  }

  function onCollapseToggle() {
    toggleSidebar();
  }

  function updateSidebar() {
    renderSidebar();
  }

  side?.addEventListener('click', onSectionClick);

  return {
    renderSidebar,
    renderSection,
    toggleSidebar,
    onSectionClick,
    onCollapseToggle,
    updateSidebar,
  };
}
