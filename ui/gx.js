'use strict';
// GX-док (ui/gx.js): боковая панель с GX Control (живые RAM/CPU и лимиты),
// заметками на диске (notes_get/notes_save), доком мессенджеров и музыки,
// чисткой кэша (gx_clean) и звуками интерфейса на WebAudio. Виджет RAM/CPU
// показывается на новой вкладке. Всё локальное, сеть не запрашивается.
function createGx(ax) {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const MB = 1024 * 1024;
  const GB = MB * 1024;
  const LINKS = [
    ['WhatsApp', 'https://web.whatsapp.com/', 'chat'],
    ['Telegram', 'https://web.telegram.org/', 'chat'],
    ['Discord', 'https://discord.com/app', 'chat'],
    ['VK', 'https://vk.com/', 'chat'],
    ['Spotify', 'https://open.spotify.com/', 'play'],
    ['YouTube Music', 'https://music.youtube.com/', 'play'],
    ['Яндекс Музыка', 'https://music.yandex.ru/', 'play'],
    ['SoundCloud', 'https://soundcloud.com/', 'play'],
  ];
  const TONES = {
    tap: [520, 660, 0.05],
    open: [420, 640, 0.1],
    close: [520, 320, 0.09],
    tab: [600, 760, 0.06],
    clean: [700, 980, 0.12],
  };

  const root = document.createElement('aside');
  root.className = 'gx-dock';
  root.id = 'gx';
  root.hidden = true;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-label', 'GX-док');
  root.innerHTML = `
    <header class="gx-head">
      <span class="gx-brand">${ax.icon('cpu')}<b>GX Control</b></span>
      <span class="gx-head-acts">
        <button type="button" class="ib sm gx-mute" id="gxMute" aria-label="Звуки интерфейса" aria-pressed="false">${ax.icon('vol')}</button>
        <button type="button" class="ib sm" id="gxClose" aria-label="Закрыть GX-док" title="Закрыть (Esc)">${ax.icon('x')}</button>
      </span>
    </header>
    <nav class="gx-tabs" role="tablist" aria-label="Разделы GX-дока">
      <button type="button" class="gx-tab on" data-gx="control" role="tab" aria-selected="true">${ax.icon('cpu')}<span>Обзор</span></button>
      <button type="button" class="gx-tab" data-gx="notes" role="tab" aria-selected="false">${ax.icon('pen')}<span>Заметки</span></button>
      <button type="button" class="gx-tab" data-gx="dock" role="tab" aria-selected="false">${ax.icon('sparkles')}<span>Док</span></button>
      <button type="button" class="gx-tab" data-gx="clean" role="tab" aria-selected="false">${ax.icon('trash')}<span>Чистка</span></button>
      <button type="button" class="gx-tab" data-gx="sound" role="tab" aria-selected="false">${ax.icon('mute')}<span>Звук</span></button>
    </nav>
    <div class="gx-body">
      <section class="gx-pane" data-gxp="control" role="tabpanel">
        <div class="gx-cards">
          <div class="gx-card"><span class="gx-k">Память браузера</span><b class="gx-v" id="gxRam">—</b><span class="gx-sub" id="gxRamSub">Жду замер…</span><i class="gx-meter"><i id="gxRamBar"></i></i></div>
          <div class="gx-card"><span class="gx-k">Процессор</span><b class="gx-v" id="gxCpu">—</b><span class="gx-sub" id="gxCpuSub">Жду замер…</span><i class="gx-meter"><i id="gxCpuBar"></i></i></div>
          <div class="gx-card"><span class="gx-k">Свободно в системе</span><b class="gx-v" id="gxFree">—</b><span class="gx-sub" id="gxFreeSub">—</span></div>
        </div>
        <label class="gx-lim" for="gxMem"><span><b>Лимит памяти</b><small id="gxMemOut">Без лимита</small></span><input type="range" id="gxMem" min="0" max="8192" step="256"></label>
        <label class="gx-lim" for="gxCpuLim"><span><b>Лимит процессора</b><small id="gxCpuOut">Без лимита</small></span><input type="range" id="gxCpuLim" min="0" max="100" step="5"></label>
        <p class="gx-note" id="gxStatus">Лимиты действуют, пока NovaFox открыт и виден на экране.</p>
        <button type="button" class="btn" id="gxSleep">${ax.icon('cup')} Усыпить неактивные вкладки</button>
      </section>
      <section class="gx-pane" data-gxp="notes" role="tabpanel" hidden>
        <textarea class="gx-notes" id="gxNotes" placeholder="Заметки сохраняются на диск сами…" spellcheck="false" aria-label="Заметки"></textarea>
        <small class="gx-note" id="gxNotesState">—</small>
      </section>
      <section class="gx-pane" data-gxp="dock" role="tabpanel" hidden>
        <div class="gx-links" id="gxLinks"></div>
      </section>
      <section class="gx-pane" data-gxp="clean" role="tabpanel" hidden>
        <div class="gx-card"><span class="gx-k">Кэш движка</span><b class="gx-v" id="gxCleanOut">—</b><span class="gx-sub">Куки, пароли, история и закладки не трогаются. Занятые файлы уйдут при следующей чистке</span></div>
        <button type="button" class="btn primary" id="gxClean">${ax.icon('trash')} Очистить кэш</button>
      </section>
      <section class="gx-pane" data-gxp="sound" role="tabpanel" hidden>
        <label class="gx-lim" for="gxSfx"><span><b>Звуки интерфейса</b><small>Тихие щелчки и переключения, синтез без сети</small></span><input type="checkbox" class="tg" id="gxSfx"></label>
        <button type="button" class="btn" id="gxBeep">${ax.icon('spark')} Проверить звук</button>
      </section>
    </div>`;
  document.body.append(root);

  $('#gxLinks', root).innerHTML = LINKS.map(([name, url, icon]) =>
    `<button type="button" class="gx-link" data-url="${ax.esc(url)}">${ax.icon(icon)}<span>${ax.esc(name)}</span></button>`).join('');

  const widgetEl = $('#gxWidget');
  if (widgetEl) {
    widgetEl.innerHTML = `
      <div class="gx-w"><span class="gx-w-k">RAM</span><b id="gxwRam">—</b><i class="gx-meter"><i id="gxwRamBar"></i></i></div>
      <div class="gx-w"><span class="gx-w-k">CPU</span><b id="gxwCpu">—</b><i class="gx-meter"><i id="gxwCpuBar"></i></i></div>`;
  }

  let openFlag = false;
  let tab = 'control';
  let view = null;
  let newtabOn = false;
  let widgetShown = false;
  let notesLoaded = false;
  let notesDirty = false;
  let notesTimer = 0;
  let lastAutoSleep = 0;
  let ac = null;

  const fmt = (b) => {
    if (!Number.isFinite(b) || b <= 0) return '0 МБ';
    if (b >= GB) return `${(b / GB).toFixed(b >= 10 * GB ? 1 : 2)} ГБ`;
    return `${Math.max(1, Math.round(b / MB))} МБ`;
  };
  const pct = (part, whole) => (whole > 0 ? Math.max(0, Math.min(100, (part / whole) * 100)) : 0);
  const setText = (sel, text) => { const el = $(sel, root); if (el) el.textContent = text; };
  const setBar = (sel, width) => { const el = $(sel, root); if (el) el.style.width = `${width.toFixed(1)}%`; };

  // ---------- звук ----------
  function tone(kind) {
    if (ax.A.sfx === false) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const [f0, f1, dur] = TONES[kind] || TONES.tap;
      const now = ac.currentTime;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f0, now);
      o.frequency.exponentialRampToValueAtTime(f1, now + dur);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.035, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start(now);
      o.stop(now + dur + 0.02);
    } catch { /* звук интерфейса не обязателен */ }
  }
  document.addEventListener('pointerdown', (e) => {
    if (!(e.target instanceof Element)) return;
    const b = e.target.closest('button');
    if (!b || b.id === 'gxBeep' || b.closest('.gx-tab')) return;
    tone('tap');
  }, true);

  // ---------- GX Control: замеры и лимиты ----------
  function paint(m) {
    const mem = m.total?.memory || 0;
    const ramTotal = m.ram_total || 0;
    const ramFree = m.ram_free || 0;
    const cpu = m.cpu_ready ? m.total.cpu : null;
    const memLimit = +ax.A.gxMemLimit || 0;
    const cpuLimit = +ax.A.gxCpuLimit || 0;
    setText('#gxRam', fmt(mem));
    setText('#gxRamSub', ramTotal ? `из ${fmt(ramTotal)} в системе` : `Процессов: ${m.total?.procs || 0}`);
    setBar('#gxRamBar', pct(mem, memLimit ? memLimit * MB : ramTotal || mem));
    setText('#gxCpu', cpu == null ? '…' : `${cpu.toFixed(1)}%`);
    setText('#gxCpuSub', `${m.cpus || '—'} ядер${cpuLimit ? ` · лимит ${cpuLimit}%` : ''}`);
    setBar('#gxCpuBar', cpu == null ? 0 : cpu);
    setText('#gxFree', ramTotal ? fmt(ramFree) : '—');
    setText('#gxFreeSub', ramTotal ? `из ${fmt(ramTotal)} · ${m.cpus || '—'} ядер` : 'Нет данных системы');
    setBar('#gxwRamBar', pct(mem, ramTotal || mem));
    const wRam = $('#gxwRam');
    if (wRam) wRam.textContent = fmt(mem);
    const wCpu = $('#gxwCpu');
    if (wCpu) wCpu.textContent = cpu == null ? '…' : `${Math.round(cpu)}%`;
    const wCpuBar = $('#gxwCpuBar');
    if (wCpuBar) wCpuBar.style.width = `${(cpu == null ? 0 : Math.max(0, Math.min(100, cpu))).toFixed(1)}%`;
  }

  function checkLimits(m) {
    const memLimit = +ax.A.gxMemLimit || 0;
    const cpuLimit = +ax.A.gxCpuLimit || 0;
    const memOver = memLimit > 0 && m.total.memory > memLimit * MB;
    const cpuOver = cpuLimit > 0 && m.cpu_ready && m.total.cpu > cpuLimit;
    document.documentElement.toggleAttribute('data-gx-throttle', cpuOver);
    if (memOver && Date.now() - lastAutoSleep > 30000) {
      lastAutoSleep = Date.now();
      ax.send({ cmd: 'tasks_sleep_all' });
    }
    const st = $('#gxStatus', root);
    if (st) {
      st.textContent = memOver ? 'Память выше лимита — усыпляю неактивные вкладки'
        : cpuOver ? 'Процессор выше лимита — анимации фона остановлены'
        : 'Лимиты действуют, пока NovaFox открыт и виден на экране.';
      st.classList.toggle('warn', memOver || cpuOver);
    }
  }

  function onTasks(m) {
    if (!m || typeof m !== 'object' || !m.total) return;
    view = m;
    paint(m);
    checkLimits(m);
  }

  function ask() {
    if (document.visibilityState === 'visible') ax.send({ cmd: 'tasks' });
  }

  // ---------- заметки ----------
  const notesEl = $('#gxNotes', root);
  const notesState = $('#gxNotesState', root);
  function loadNotes() {
    if (notesLoaded) return;
    notesState.textContent = 'Загружаю…';
    ax.send({ cmd: 'notes_get' });
  }
  function flushNotes() {
    clearTimeout(notesTimer);
    notesTimer = 0;
    if (!notesDirty) return;
    ax.send({ cmd: 'notes_save', text: notesEl.value });
  }
  notesEl.addEventListener('input', () => {
    notesDirty = true;
    notesState.textContent = 'Сохранение…';
    clearTimeout(notesTimer);
    notesTimer = setTimeout(flushNotes, 450);
  });
  notesEl.addEventListener('blur', flushNotes);
  function onNotes(m) {
    if (!m || typeof m.text !== 'string') return;
    notesLoaded = true;
    if (!notesDirty || notesEl.value === m.text) {
      notesEl.value = m.text;
      notesDirty = false;
      notesState.textContent = 'Сохранено на диск';
    }
  }

  // ---------- чистка ----------
  const cleanBtn = $('#gxClean', root);
  cleanBtn.addEventListener('click', () => {
    cleanBtn.disabled = true;
    setText('#gxCleanOut', 'Чищу…');
    ax.send({ cmd: 'gx_clean' });
  });
  function onClean(m) {
    cleanBtn.disabled = false;
    const bytes = +(m?.bytes || 0);
    const files = +(m?.files || 0);
    const text = bytes > 0 || files > 0 ? `${fmt(bytes)} · файлов: ${files}` : 'Кэш уже пуст';
    setText('#gxCleanOut', text);
    if (bytes > 0) tone('clean');
    ax.toast(bytes > 0 ? `Кэш очищен: ${fmt(bytes)} (файлов: ${files})` : 'Кэш уже пуст');
  }

  // ---------- разделы, открытие и закрытие ----------
  function showTab(name) {
    const changed = tab !== name;
    tab = name;
    $$('[data-gx]', root).forEach((b) => {
      const on = b.dataset.gx === name;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', String(on));
    });
    $$('[data-gxp]', root).forEach((p) => { p.hidden = p.dataset.gxp !== name; });
    if (name === 'notes') loadNotes();
    if (name === 'control') ask();
    if (changed && openFlag) tone('tab');
  }
  function open(which) {
    if (which) showTab(which);
    if (openFlag) return;
    ax.beforeOpen?.();
    openFlag = true;
    root.hidden = false;
    root.classList.add('on');
    configure();
    if (tab === 'control') ask();
    tone('open');
    ax.onChange?.(true);
  }
  function close() {
    if (!openFlag) return;
    flushNotes();
    openFlag = false;
    root.hidden = true;
    root.classList.remove('on');
    tone('close');
    ax.onChange?.(false);
  }
  const toggle = () => (openFlag ? close() : open());

  root.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('[data-gx]');
    if (tabBtn) { showTab(tabBtn.dataset.gx); return; }
    const link = e.target.closest('[data-url]');
    if (link) {
      close();
      ax.send({ cmd: 'new_tab', input: link.dataset.url });
    }
  });
  $('#gxClose', root).addEventListener('click', close);
  $('#gxMute', root).addEventListener('click', () => {
    ax.setA('sfx', ax.A.sfx === false);
    configure();
  });
  $('#gxSleep', root).addEventListener('click', () => {
    ax.send({ cmd: 'tasks_sleep_all' });
    ax.toast('Усыпляю неактивные вкладки');
  });
  $('#gxBeep', root).addEventListener('click', () => tone('tab'));
  const sfxBox = $('#gxSfx', root);
  sfxBox.addEventListener('change', () => ax.setA('sfx', sfxBox.checked));
  const memRange = $('#gxMem', root);
  const cpuRange = $('#gxCpuLim', root);
  const fmtMem = (v) => (v ? (v >= 1024 ? `${(v / 1024).toFixed(v % 1024 ? 1 : 0)} ГБ` : `${v} МБ`) : 'Без лимита');
  memRange.addEventListener('input', () => { setText('#gxMemOut', fmtMem(+memRange.value)); });
  cpuRange.addEventListener('input', () => { setText('#gxCpuOut', +cpuRange.value ? `${cpuRange.value}%` : 'Без лимита'); });
  memRange.addEventListener('change', () => ax.setA('gxMemLimit', +memRange.value));
  cpuRange.addEventListener('change', () => ax.setA('gxCpuLimit', +cpuRange.value));

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !openFlag) return;
    if (e.target?.closest?.('input, textarea, select, [contenteditable=\"true\"]')) return;
    e.preventDefault();
    e.stopPropagation();
    close();
  }, true);

  // ---------- виджет RAM/CPU на новой вкладке ----------
  function syncWidget() {
    const want = newtabOn && ax.A.gxWidget !== false && !!widgetEl;
    if (widgetShown !== want) {
      widgetShown = want;
      if (widgetEl) widgetEl.hidden = !want;
      if (want) ask();
    }
  }
  function render(on) {
    newtabOn = !!on;
    syncWidget();
  }
  if (widgetEl) widgetEl.addEventListener('click', () => open('control'));

  function configure() {
    const A = ax.A;
    const sfx = A.sfx !== false;
    sfxBox.checked = sfx;
    const mute = $('#gxMute', root);
    mute.classList.toggle('off', !sfx);
    mute.title = sfx ? 'Выключить звуки (Mute)' : 'Включить звуки интерфейса';
    mute.setAttribute('aria-pressed', String(!sfx));
    mute.innerHTML = ax.icon(sfx ? 'vol' : 'vol0');
    const mem = Math.max(0, +A.gxMemLimit || 0);
    if (document.activeElement !== memRange) memRange.value = String(Math.min(8192, mem));
    setText('#gxMemOut', fmtMem(mem));
    const cpu = Math.max(0, Math.min(100, +A.gxCpuLimit || 0));
    if (document.activeElement !== cpuRange) cpuRange.value = String(cpu);
    setText('#gxCpuOut', cpu ? `${cpu}%` : 'Без лимита');
    if (!cpu) document.documentElement.removeAttribute('data-gx-throttle');
    syncWidget();
    if (view) paint(view);
  }

  const timer = setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    const limits = (+ax.A.gxMemLimit || 0) > 0 || (+ax.A.gxCpuLimit || 0) > 0;
    if ((openFlag && tab === 'control') || widgetShown || limits) ask();
  }, 1000);

  return { open, close, toggle, isOpen: () => openFlag, render, onTasks, onNotes, onClean, configure, tone };
}
