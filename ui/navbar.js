'use strict';
// Navigation bar component for NovaFox.

function createNavbar(ax) {
  const $ = (s, r = document) => r.querySelector(s);
  const nav = $('#nav');
  const homeBtn = nav?.querySelector('[data-act="home"]');
  const backBtn = nav?.querySelector('[data-act="back"]');
  const fwdBtn = nav?.querySelector('[data-act="forward"]');
  const reloadBtn = nav?.querySelector('[data-act="reload"]');

  function renderNavbar() {
    // Buttons are static in HTML; keep state hooks centralized here.
    const t = ax.activeTab?.();
    if (backBtn) backBtn.toggleAttribute('disabled', !t);
    if (fwdBtn) fwdBtn.toggleAttribute('disabled', !t);
    if (reloadBtn) reloadBtn.toggleAttribute('disabled', !t);
    if (homeBtn) homeBtn.hidden = false;
  }

  function updateSecurityIndicator(tab) {
    ax.renderOmnibox?.(tab);
  }

  function updateBookmarkStar(tab) {
    const star = $('#starBtn');
    if (!star) return;
    const pageOpen = ax.isPage?.(tab);
    star.hidden = !pageOpen;
    star.classList.toggle('on', !!tab?.bookmarked);
    star.setAttribute('aria-pressed', String(!!tab?.bookmarked));
    star.title = tab?.bookmarked ? 'У закладках — прибрати (Ctrl+D)' : 'Додати в закладки (Ctrl+D)';
  }

  // Click handling stays in app.js (single source of truth) to avoid double-binding.

  return {
    renderNavbar,
    updateSecurityIndicator,
    updateBookmarkStar,
  };
}
