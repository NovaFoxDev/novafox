'use strict';
// NovaFox Command Center (Ctrl+K, Ctrl+Space, Ctrl+Shift+P): открытые вкладки,
// история и закладки (через Rust, palette_find), затем команды. Каждая команда
// зовёт настоящие горячие клавиши, панели или страницы.
function createPalette(ax) {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const commands = [
    { id: 'new-tab', group: 'Вкладки', icon: 'plus', label: 'Открыть новую вкладку', hint: 'Ctrl+T', kw: 'new tab вкладка создать', run: () => ax.hotkey('new_tab') },
    { id: 'new-window', group: 'Вкладки', icon: 'popout', label: 'Открыть новое окно', hint: 'Ctrl+N', kw: 'new window окно', run: () => ax.hotkey('new_window') },
    { id: 'new-incognito', group: 'Вкладки', icon: 'incognito', label: 'Новое окно инкогнито', hint: 'Ctrl+Shift+N', kw: 'private incognito приватное инкогнито', run: () => ax.hotkey('new_incognito_window') },
    { id: 'close-tab', group: 'Вкладки', icon: 'x', label: 'Закрыть вкладку', hint: 'Ctrl+W', kw: 'close tab закрыть', run: () => ax.hotkey('close_tab') },
    { id: 'restore-tab', group: 'Вкладки', icon: 'undo', label: 'Вернуть закрытую вкладку', hint: 'Ctrl+Shift+T', kw: 'restore reopen вернуть', run: () => ax.hotkey('restore_tab') },
    { id: 'next-tab', group: 'Вкладки', icon: 'arrowR', label: 'Следующая вкладка', hint: 'Ctrl+Tab', kw: 'next tab следующая', run: () => ax.hotkey('next_tab') },
    { id: 'prev-tab', group: 'Вкладки', icon: 'arrowL', label: 'Предыдущая вкладка', hint: 'Ctrl+Shift+Tab', kw: 'prev tab предыдущая', run: () => ax.hotkey('prev_tab') },
    { id: 'bookmark', group: 'Страница', icon: 'star', label: 'Добавить страницу в закладки', hint: 'Ctrl+D', kw: 'bookmark закладка добавить', run: () => ax.hotkey('bookmark') },
    { id: 'bookmarks-bar', group: 'Страница', icon: 'folder', label: 'Показать или скрыть панель закладок', hint: 'Ctrl+Shift+B', kw: 'bookmarks bar закладки панель', run: () => ax.hotkey('bookmarks_bar') },
    { id: 'find', group: 'Страница', icon: 'search', label: 'Найти на странице', hint: 'Ctrl+F', kw: 'find search найти поиск', run: () => ax.hotkey('find') },
    { id: 'reload', group: 'Страница', icon: 'reload', label: 'Обновить страницу', hint: 'F5', kw: 'reload refresh обновить', run: () => ax.hotkey('reload') },
    { id: 'hard-reload', group: 'Страница', icon: 'reload', label: 'Жёсткая перезагрузка', hint: 'Ctrl+Shift+R', kw: 'hard reload сброс кэш перезагрузка', run: () => ax.hotkey('hard_reload') },
    { id: 'back', group: 'Страница', icon: 'back', label: 'Назад', hint: 'Alt+←', kw: 'back назад', run: () => ax.hotkey('back') },
    { id: 'forward', group: 'Страница', icon: 'fwd', label: 'Вперёд', hint: 'Alt+→', kw: 'forward вперёд', run: () => ax.hotkey('forward') },
    { id: 'zoom-in', group: 'Страница', icon: 'zoomIn', label: 'Увеличить масштаб', hint: 'Ctrl++', kw: 'zoom in масштаб увеличить', run: () => ax.hotkey('zoom_in') },
    { id: 'zoom-out', group: 'Страница', icon: 'zoomOut', label: 'Уменьшить масштаб', hint: 'Ctrl+−', kw: 'zoom out масштаб уменьшить', run: () => ax.hotkey('zoom_out') },
    { id: 'zoom-reset', group: 'Страница', icon: 'zoomIn', label: 'Сбросить масштаб', hint: 'Ctrl+0', kw: 'zoom reset масштаб сброс', run: () => ax.hotkey('zoom_reset') },
    { id: 'mute', group: 'Страница', icon: 'mute', label: 'Выключить или включить звук вкладки', hint: 'Ctrl+M', kw: 'mute sound звук выключить', run: () => ax.hotkey('mute') },
    { id: 'fullscreen', group: 'Страница', icon: 'max', label: 'Во весь экран', hint: 'F11', kw: 'fullscreen полный экран', run: () => ax.hotkey('fullscreen') },
    { id: 'print', group: 'Страница', icon: 'file', label: 'Печать', hint: 'Ctrl+P', kw: 'print печать', run: () => ax.hotkey('print') },
    { id: 'view-source', group: 'Страница', icon: 'file', label: 'Исходный код страницы', hint: 'Ctrl+U', kw: 'source код страницы', run: () => ax.hotkey('view_source') },
    { id: 'devtools', group: 'Страница', icon: 'keyboard', label: 'Инструменты разработчика', hint: 'F12', kw: 'devtools разработчик консоль', run: () => ax.hotkey('devtools') },
    { id: 'bookmarks-panel', group: 'NovaFox', icon: 'star', label: 'Открыть закладки', hint: '', kw: 'bookmarks закладки панель список', run: () => ax.bm.togglePanel() },
    { id: 'history', group: 'NovaFox', icon: 'clock', label: 'История', hint: 'Ctrl+H', kw: 'history история', run: () => ax.hotkey('history') },
    { id: 'downloads', group: 'NovaFox', icon: 'download', label: 'Загрузки', hint: 'Ctrl+J', kw: 'downloads загрузки', run: () => ax.hotkey('downloads') },
    { id: 'ai', group: 'NovaFox', icon: 'sparkles', label: 'Помощник NovaFox', hint: 'Ctrl+Shift+K', kw: 'ai помощник ассистент', run: () => ax.hotkey('toggle_ai') },
    { id: 'gx', group: 'NovaFox', icon: 'cpu', label: 'GX-док: память, заметки, чистка', hint: '', kw: 'gx док панель память заметки чистка звук cpu ram', run: () => ax.gx.toggle() },
    { id: 'extensions', group: 'NovaFox', icon: 'puzzle', label: 'Расширения', hint: '', kw: 'extensions расширения', run: () => ax.openSettings('extensions') },
    { id: 'tasks', group: 'NovaFox', icon: 'cpu', label: 'Менеджер задач', hint: 'Ctrl+Shift+Esc', kw: 'tasks task manager задачи процессы', run: () => ax.hotkey('task_manager') },
    { id: 'sleep-all', group: 'NovaFox', icon: 'cup', label: 'Усыпить все неактивные', kw: 'усыпить неактивные сон вкладки память', run: () => ax.send({ cmd: 'tasks_sleep_all' }) },
    { id: 'close-other', group: 'NovaFox', icon: 'x', label: 'Закрыть другие вкладки', kw: 'закрыть другие вкладки удалить', run: () => { const id = ax.active(); if (id != null) ax.send({ cmd: 'close_other_tabs', id }); } },
    { id: 'copy-url', group: 'NovaFox', icon: 'copy', label: 'Копировать URL вкладки', kw: 'копировать ссылку адрес буфер обмена', run: () => { const t = ax.tabs().find(x => x.id === ax.active()); if (t && t.url) navigator.clipboard.writeText(t.url); } },
    { id: 'settings', group: 'NovaFox', icon: 'sliders', label: 'Настройки', hint: 'Ctrl+,', kw: 'settings настройки', run: () => ax.hotkey('settings') },
    { id: 'about', group: 'NovaFox', icon: 'spark', label: 'О NovaFox', hint: '', kw: 'about о браузере версия информация', run: () => openAbout() },
  ];

  // ---------- Command Center ----------
  const root = document.createElement('div');
  root.className = 'pal';
  root.id = 'pal';
  root.hidden = true;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', 'Командная палитра');
  root.innerHTML = `<div class="pal-back" data-pal="close"></div>
    <section class="pal-panel">
      <header class="pal-head">
        <span class="pal-ic">${ax.icon('search')}</span>
        <input id="palInput" type="text" placeholder="Поиск команд…" spellcheck="false" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="palList" aria-autocomplete="list" aria-label="Поиск команд">
        <kbd class="pal-esc">Esc</kbd>
      </header>
      <div class="pal-list" id="palList" role="listbox" aria-label="Команды"></div>
      <footer class="pal-foot"><span><kbd>↑</kbd><kbd>↓</kbd> навигация</span><span><kbd>Enter</kbd> выполнить</span><span class="pal-brand">NovaFox Command Center</span></footer>
    </section>`;
  document.body.append(root);
  const input = $('#palInput', root);
  const list = $('#palList', root);
  let items = [];
  let sel = 0;
  let lastFocus = null;
  let remote = [];
  let remoteQ = '';
  let remoteTimer = 0;

  const hostOf = (u) => {
    try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; }
  };

  // Вкладки этого окна — сразу; история и закладки — ответом Rust на palette_find.
  function dynamic(q, tokens) {
    const out = [];
    for (const t of ax.tabs() || []) {
      const label = t.title || t.url || 'Новая вкладка';
      const hay = `${label} ${t.url || ''} вкладка tab`.toLowerCase();
      if (!tokens.every((x) => hay.includes(x))) continue;
      out.push({
        id: `tab-${t.id}`, group: 'Открытые вкладки', icon: 'monitor', label,
        hint: '', kw: hay,
        run: () => ax.send({ cmd: 'activate_tab', id: t.id }),
      });
    }
    if (!q) return out;
    for (const it of remote) {
      if (!it || typeof it.url !== 'string') continue;
      const label = it.title || it.url;
      const bookmark = it.kind === 'bookmark';
      out.push({
        id: `url-${bookmark ? 'b' : 'h'}-${it.url}`,
        group: bookmark ? 'Закладки' : 'История',
        icon: bookmark ? 'star' : 'clock',
        label, hint: hostOf(it.url), kw: `${label} ${it.url}`,
        run: () => ax.send({ cmd: 'navigate', input: it.url }),
      });
    }
    return out;
  }

  function searchRemote(q) {
    clearTimeout(remoteTimer);
    if (q !== remoteQ) remote = [];
    if (!q) { remoteQ = ''; return; }
    remoteTimer = setTimeout(() => {
      remoteQ = q;
      ax.send({ cmd: 'palette_find', q });
    }, 90);
  }

  function onFind(m) {
    if (!m || root.hidden || m.q !== remoteQ) return;
    remote = Array.isArray(m.items) ? m.items : [];
    render();
    highlight();
  }

  function render() {
    const q = input.value.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    const found = [
      ...dynamic(q, tokens),
      ...commands.filter((c) => {
        const hay = `${c.label} ${c.kw} ${c.group}`.toLowerCase();
        return tokens.every((t) => hay.includes(t));
      }),
    ];
    if (sel >= found.length) sel = Math.max(0, found.length - 1);
    items = found;
    if (!items.length) {
      sel = 0;
      list.innerHTML = `<div class="pal-empty">${ax.icon('search')}<b>Ничего не нашлось</b><span>Попробуйте другое слово: «вкладка», «история», «закладки», «настройки».</span></div>`;
      return;
    }
    let html = '';
    let group = null;
    found.forEach((c, i) => {
      if (c.group !== group) {
        group = c.group;
        html += `<div class="pal-group" role="presentation">${ax.esc(group)}</div>`;
      }
      html += `<button class="pal-item${i === sel ? ' on' : ''}" id="pal-i-${i}" data-i="${i}" role="option" aria-selected="${i === sel}">
        <span class="pal-item-ic">${ax.icon(c.icon)}</span>
        <span class="pal-item-t">${ax.esc(c.label)}</span>
        ${c.hint ? `<kbd class="pal-kbd">${ax.esc(c.hint)}</kbd>` : ''}
      </button>`;
    });
    list.innerHTML = html;
  }

  function highlight() {
    $$('.pal-item', list).forEach((b) => {
      const on = +b.dataset.i === sel;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', String(on));
    });
    const cur = $(`.pal-item[data-i="${sel}"]`, list);
    if (cur) {
      input.setAttribute('aria-activedescendant', cur.id);
      cur.scrollIntoView({ block: 'nearest' });
    }
  }

  function run(i) {
    const c = items[i];
    if (!c) return;
    close();
    c.run();
  }

  function open() {
    if (!root.hidden) return;
    lastFocus = document.activeElement;
    ax.beforeOpen?.();
    ax.setOverlay('palette', true);
    input.value = '';
    sel = 0;
    remote = [];
    remoteQ = '';
    clearTimeout(remoteTimer);
    root.hidden = false;
    root.classList.add('on');
    render();
    highlight();
    input.focus();
    ax.onChange?.(true);
  }

  function close() {
    if (root.hidden) return;
    clearTimeout(remoteTimer);
    root.hidden = true;
    root.classList.remove('on');
    input.setAttribute('aria-activedescendant', '');
    ax.setOverlay('palette', false);
    ax.onChange?.(false);
    if (lastFocus && document.contains(lastFocus) && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus(); } catch { /* элемент мог исчезнуть */ }
    }
    lastFocus = null;
  }

  const toggle = () => (root.hidden ? open() : close());

  input.addEventListener('input', () => { sel = 0; searchRemote(input.value.trim().toLowerCase()); render(); highlight(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (items.length) { sel = (sel + 1) % items.length; highlight(); } }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (items.length) { sel = (sel - 1 + items.length) % items.length; highlight(); } }
    else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
    else if (e.key === 'Home') { e.preventDefault(); if (items.length) { sel = 0; highlight(); } }
    else if (e.key === 'End') { e.preventDefault(); if (items.length) { sel = items.length - 1; highlight(); } }
    else if (e.key === 'Tab') { e.preventDefault(); }
  });
  list.addEventListener('pointermove', (e) => {
    const b = e.target.closest('.pal-item');
    if (!b) return;
    const i = +b.dataset.i;
    if (i !== sel) { sel = i; highlight(); }
  });
  list.addEventListener('click', (e) => {
    const b = e.target.closest('.pal-item');
    if (b) run(+b.dataset.i);
  });
  root.addEventListener('pointerdown', (e) => { if (e.target.closest('[data-pal="close"]')) close(); });

  // ---------- About ----------
  const about = document.createElement('div');
  about.className = 'aboutm';
  about.id = 'aboutm';
  about.hidden = true;
  about.setAttribute('role', 'dialog');
  about.setAttribute('aria-modal', 'true');
  about.setAttribute('aria-label', 'О NovaFox');
  about.innerHTML = `<div class="aboutm-back" data-about="close"></div>
    <section class="aboutm-card">
      <button class="ib aboutm-x" data-about="close" aria-label="Закрыть" title="Закрыть (Esc)">${ax.icon('x')}</button>
      <img class="aboutm-sym" src="novafox-symbol.png" alt="" draggable="false">
      <h2 class="aboutm-name">Nova<span>Fox</span></h2>
      <p class="aboutm-tag">Browse further.</p>
      <p class="aboutm-desc">Новый способ исследовать интернет. Быстрый, удобный и приватный браузер для Windows и Linux.</p>
      <p class="aboutm-ver" id="aboutVer"></p>
      <div class="aboutm-acts">
        <button class="btn primary" data-about="repo">${ax.icon('globe')} GitHub</button>
        <button class="btn" data-about="settings">${ax.icon('sliders')} Настройки</button>
      </div>
    </section>`;
  document.body.append(about);
  let aboutFocus = null;

  function openAbout() {
    if (!about.hidden) return;
    aboutFocus = document.activeElement;
    ax.beforeOpen?.();
    ax.setOverlay('about', true);
    $('#aboutVer', about).textContent = `Версия ${ax.version?.() || '1.0.0'} · Windows / Linux`;
    about.hidden = false;
    about.classList.add('on');
    $('.aboutm-x', about).focus();
  }
  function closeAbout() {
    if (about.hidden) return;
    about.hidden = true;
    about.classList.remove('on');
    ax.setOverlay('about', false);
    if (aboutFocus && document.contains(aboutFocus) && typeof aboutFocus.focus === 'function') {
      try { aboutFocus.focus(); } catch { /* элемент мог исчезнуть */ }
    }
    aboutFocus = null;
  }
  about.addEventListener('click', (e) => {
    const b = e.target.closest('[data-about]');
    if (!b) return;
    const a = b.dataset.about;
    if (a === 'close') closeAbout();
    else if (a === 'repo') {
      closeAbout();
      ax.send({ cmd: 'navigate', input: 'https://github.com/NovaFoxDev/NovaFox' });
    } else if (a === 'settings') { closeAbout(); ax.openSettings('system'); }
  });

  // Ctrl+K, Ctrl+Space, Ctrl+Shift+P и Escape. Capture phase: the palette wins over other windows.
  document.addEventListener('keydown', (e) => {
    const mod = (e.ctrlKey || e.metaKey) && !e.altKey && !e.getModifierState('AltGraph');
    if (mod && !e.shiftKey && (e.code === 'KeyK' || e.code === 'Space')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      toggle();
      return;
    }
    if (mod && e.shiftKey && e.code === 'KeyP') {
      e.preventDefault();
      e.stopImmediatePropagation();
      toggle();
      return;
    }
    if (e.key !== 'Escape') return;
    if (!root.hidden) {
      e.preventDefault();
      e.stopImmediatePropagation();
      close();
    } else if (!about.hidden) {
      e.preventDefault();
      e.stopImmediatePropagation();
      closeAbout();
    }
  }, true);

  return { open, close, toggle, openAbout, closeAbout, isOpen: () => !root.hidden, onFind, commands: () => commands.map((c) => c.id) };
}
