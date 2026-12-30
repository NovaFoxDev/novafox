'use strict';
// Tab Strip Component for NovaFox (safe wrapper; app.js remains source of truth for tab rendering/behavior).

function createTabstrip(ax) {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const tablist = $('#tablist');
  const newTabBtn = $('#newTabBtn');
  const tabsBack = $('#tabsBack');
  const tabsNext = $('#tabsNext');

  function onTabClick(e) {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    const id = tab.dataset.id;
    ax.send?.({ cmd: 'activate_tab', id });
  }

  function onTabClose(e) {
    const btn = e.target.closest('.tx');
    if (!btn) return;
    e.stopPropagation();
    const tab = btn.closest('.tab');
    if (!tab) return;
    ax.send?.({ cmd: 'close_tab', id: tab.dataset.id });
  }

  function onNewTab() {
    ax.send?.({ cmd: 'new_tab' });
  }

  function scrollTabs(direction) {
    if (!tablist) return;
    tablist.scrollBy({ left: direction * 300, behavior: 'smooth' });
  }

  function updateScrollButtons() {
    if (!tablist || !tabsBack || !tabsNext) return;
    const maxScroll = tablist.scrollWidth - tablist.clientWidth;
    tabsBack.disabled = tablist.scrollLeft <= 0;
    tabsNext.disabled = tablist.scrollLeft >= maxScroll - 1;
  }

  // Placeholders for plan API compatibility (app.js currently owns DnD/render).
  function renderTabs() { /* owned by app.js */ }
  function renderTab() { return ''; }
  function onTabDragStart() {}
  function onTabDragOver() {}
  function onTabDragEnd() {}
  function updateTabStrip() { updateScrollButtons(); }

  // New tab button is wired by app.js (single owner) to avoid double-open.
  tabsBack?.addEventListener('click', () => scrollTabs(-1));
  tabsNext?.addEventListener('click', () => scrollTabs(1));
  tablist?.addEventListener('scroll', updateScrollButtons);

  return {
    renderTabs,
    renderTab,
    onTabClick,
    onTabClose,
    onTabDragStart,
    onTabDragOver,
    onTabDragEnd,
    onNewTab,
    updateTabStrip,
    updateScrollButtons,
  };
}
