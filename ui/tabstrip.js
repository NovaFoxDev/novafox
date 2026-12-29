'use strict';
// Tab Strip Component for NovaFox

function createTabstrip(ax) {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const { send, esc, icon, speed } = ax;

  const tablist = $('#tablist');
  const tabsEl = $('#tabs');
  const newTabBtn = $('#newTabBtn');
  const tabsBack = $('#tabsBack');
  const tabsNext = $('#tabsNext');
  const stripStep = $('.strip-step');

  let dragTab = null;
  let dragStartX = 0;
  let scrollTimer = null;

  // ---------- Render ----------
  function renderTabs(tabs, activeId, groups, spaces, space) {
    if (!tablist) return;
    const shownTabs = tabs.filter(t => !t.wsx && (space === null || t.space === space));
    const activeTab = shownTabs.find(t => t.id === activeId);

    const html = shownTabs.map((tab, index) => {
      const isActive = tab.id === activeId;
      const isPinned = tab.pinned;
      const group = groups.find(g => g.id === tab.group);
      const groupColor = group ? `var(--g-${group.color})` : 'transparent';
      const isGroupCollapsed = group && group.collapsed;

      let favHtml = '';
      if (tab.url === 'novafox://newtab') {
        favHtml = '<span class="fav ax-mark"></span>';
      } else if (tab.url === 'novafox://history') {
        favHtml = '<span class="fav set">' + icon('clock') + '</span>';
      } else if (tab.url === 'novafox://tasks') {
        favHtml = '<span class="fav set">' + icon('cpu') + '</span>';
      } else if (tab.url === 'novafox://downloads') {
        favHtml = '<span class="fav set">' + icon('download') + '</span>';
      } else if (tab.url === 'novafox://settings') {
        favHtml = '<span class="fav set">' + icon('sliders') + '</span>';
      } else {
        const u = new URL(tab.url);
        const host = u.hostname.replace(/^www\./, '');
        let h = 0;
        for (const ch of host) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
        const color = ax.colors[h % ax.colors.length];
        favHtml = '<span class="fav" style="--f:' + color + '"><b>' + esc((host[0] || '?').toUpperCase()) + '</b></span>';
      }

      const title = esc(tab.title || tab.url);
      const pinnedClass = isPinned ? ' pin' : '';
      const activeClass = isActive ? ' on' : '';
      const groupClass = group ? ' grp' : '';
      const groupCollapsedClass = isGroupCollapsed ? ' gx' : '';
      const loadingClass = tab.loading ? ' ld' : '';
      const sleepingClass = tab.sleeping ? ' zz' : '';
      const audioClass = tab.audio === 'playing' ? ' snd' : (tab.audio === 'muted' ? ' muted' : '');
      const mutedClass = tab.muted ? ' muted' : '';

      return '<button class="tab' + pinnedClass + activeClass + groupClass + groupCollapsedClass + loadingClass + sleepingClass + audioClass + mutedClass + '" data-id="' + tab.id + '" data-g="' + (group ? group.id : '') + '" title="' + esc(tab.url) + '">' +
        '<span class="favslot">' + favHtml + '</span>' +
        '<span class="tt">' + title + '</span>' +
        '<span class="tmem"></span>' +
        (isPinned ? '' : '<span class="tx" data-i="x"></span>') +
        (isActive && !isPinned ? '<span class="ta" data-i="volume"></span>' : '') +
      '</button>';
    }).join('');

    tablist.innerHTML = html;

    // Render group labels
    renderGroupLabels(groups, spaces, space);

    // Update scroll buttons
    updateScrollButtons();
  }

  function renderGroupLabels(groups, spaces, space) {
    const groupLabels = groups.filter(g => {
      const hasTabs = S.tabs.some(t => t.group === g.id && (!space || t.space === space));
      return hasTabs;
    });

    // Remove existing group labels
    $$('.tgrp', tablist).forEach(el => el.remove());

    // Insert group labels before their first tab
    groupLabels.forEach(group => {
      const firstTab = $$('.tab[data-g="' + group.id + '"]', tablist)[0];
      if (!firstTab) return;

      const label = document.createElement('div');
      label.className = 'tgrp' + (group.collapsed ? ' gc' : '') + (group.name ? '' : ' anon');
      label.dataset.g = group.id;
      label.style.setProperty('--g', 'var(--g-' + group.color + ')');
      label.style.setProperty('--g-fg', 'var(--g-' + group.color + '-fg)');
      label.innerHTML = '<span class="tgrp-n">' + esc(group.name || '') + '</span>' +
        '<span class="tgrp-c"></span>' +
        '<span class="tgrp-ch"><span data-i="chevrons"></span></span>';
      tablist.insertBefore(label, firstTab);
    });
  }

  function updateScrollButtons() {
    if (!tablist || !tabsBack || !tabsNext) return;
    const scrollLeft = tablist.scrollLeft;
    const maxScroll = tablist.scrollWidth - tablist.clientWidth;
    tabsBack.disabled = scrollLeft <= 0;
    tabsNext.disabled = scrollLeft >= maxScroll - 1;
    stripStep.forEach(el => el.hidden = false);
  }

  function scrollTabs(direction) {
    if (!tablist) return;
    const scrollAmount = 300;
    tablist.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
  }

  // ---------- Event Handlers ----------
  function onTabClick(e) {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    const id = tab.dataset.id;
    send({ cmd: 'activate_tab', id });
  }

  function onTabClose(e) {
    const btn = e.target.closest('.tx');
    if (!btn) return;
    e.stopPropagation();
    const tab = btn.closest('.tab');
    if (!tab) return;
    const id = tab.dataset.id;
    send({ cmd: 'close_tab', id });
  }

  let dragStartX = 0;
  let dragTab = null;
  let dragPlaceholder = null;

  function onTabDragStart(e) {
    const tab = e.target.closest('.tab');
    if (!tab || tab.classList.contains('pin')) return;
    dragTab = tab;
    dragStartX = e.clientX;
    tab.classList.add('drag');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', tab.dataset.id);
  }

  function onTabDragOver(e) {
    if (!dragTab) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    const tabs = $$('.tab:not(.out):not(.drag)', tablist);
    const target = tabs.find(t => {
      const rect = t.getBoundingClientRect();
      return e.clientX < rect.left + rect.width / 2;
    });

    if (target) {
      tablist.insertBefore(dragTab, target);
    } else {
      tablist.appendChild(dragTab);
    }
  }

  function onTabDragEnd(e) {
    if (!dragTab) return;
    dragTab.classList.remove('drag');
    const tabs = $$('.tab', tablist);
    const ids = Array.from(tabs).map(t => t.dataset.id);
    send({ cmd: 'reorder_tabs', ids });
    dragTab = null;
  }

  function onNewTab() {
    send({ cmd: 'new_tab' });
  }

  function onScrollBack() {
    scrollTabs(-1);
  }

  function onScrollNext() {
    scrollTabs(1);
  }

  function updateTabStrip() {
    // Called from app.js when tabs change
    // The render is handled by app.js render()
  }

  // ---------- Event Listeners ----------
  if (tablist) {
    tablist.addEventListener('click', onTabClick);
    tablist.addEventListener('click', onTabClose);
    tablist.addEventListener('dragstart', onTabDragStart);
    tablist.addEventListener('dragover', onTabDragOver);
    tablist.addEventListener('dragend', onTabDragEnd);
  }

  if (newTabBtn) newTabBtn.addEventListener('click', onNewTab);
  if (tabsBack) tabsBack.addEventListener('click', onScrollBack);
  if (tabsNext) tabsNext.addEventListener('click', onScrollNext);

  // ---------- Public API ----------
  return {
    renderTabs,
    renderTab: (tab, isActive, isPinned, group) => '', // Not used directly
    onTabClick,
    onTabClose,
    onTabDragStart,
    onTabDragOver,
    onTabDragEnd,
    onNewTab,
    updateTabStrip
  };
}