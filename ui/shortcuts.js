'use strict';

const DEFAULT_SHORTCUTS = {
  newTab: 'Ctrl+T',
  closeTab: 'Ctrl+W',
  reopenTab: 'Ctrl+Shift+T',
  nextTab: 'Ctrl+Tab',
  prevTab: 'Ctrl+Shift+Tab',
  focusAddress: 'Ctrl+L',
  aiPanel: 'Ctrl+Shift+K',
  commandPalette: 'Ctrl+K',
  splitView: 'Ctrl+Shift+S',
  askAI: 'Ctrl+Enter',
  openInNewTab: 'Alt+Enter',
  bookmark: 'Ctrl+D',
  history: 'Ctrl+H',
  downloads: 'Ctrl+J',
  find: 'Ctrl+F',
  reload: 'F5',
  hardReload: 'Ctrl+Shift+R',
  back: 'Alt+Left',
  forward: 'Alt+Right',
  settings: 'Ctrl+,',
  zoomIn: 'Ctrl+=',
  zoomOut: 'Ctrl+-',
  zoomReset: 'Ctrl+0',
  muteTab: 'Ctrl+M',
  print: 'Ctrl+P',
  viewSource: 'Ctrl+U',
  devTools: 'F12',
  taskManager: 'Shift+Esc',
  toggleSidebar: 'Ctrl+Shift+B',
};

function getShortcutLabel(action) {
  return DEFAULT_SHORTCUTS[action] || '';
}

function showShortcutsHelp() {
  const rows = Object.entries(DEFAULT_SHORTCUTS)
    .map(([k, v]) => `<div class="krow"><span>${k}</span><kbd>${v}</kbd></div>`)
    .join('');
  const host = document.body;
  let el = document.getElementById('shortcutsHelp');
  if (!el) {
    el = document.createElement('div');
    el.id = 'shortcutsHelp';
    el.className = 'dlp on';
    el.style.maxWidth = '560px';
    el.innerHTML = `<div class="dlp-head"><b>Клавіатурні скорочення</b><button class="lnk" data-close>Закрити</button></div><div class="dlp-list">${rows}</div>`;
    el.addEventListener('click', (e) => { if (e.target.closest('[data-close]') || e.target === el) el.classList.remove('on'); });
    host.appendChild(el);
  } else {
    el.querySelector('.dlp-list').innerHTML = rows;
    el.classList.add('on');
  }
}

function handleKeydown(e) {
  const tag = (e.target?.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) return false;
  if ((e.ctrlKey || e.metaKey) && e.key === '/') { e.preventDefault(); showShortcutsHelp(); return true; }
  return false;
}

function setupShortcuts() {
  addEventListener('keydown', handleKeydown);
}
