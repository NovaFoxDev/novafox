'use strict';
// NovaFox icon set — 24×24 grid, stroke 1.5px, stroke-linecap/join round
// Single consistent icon set for the entire browser UI

const ICONS = {
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  fwd: '<path d="M9 18l6-6-6-6"/>',
  reload: '<path d="M17 6a10 10 0 0 1 0 20"/><path d="M9 18v-6h6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a10 10 0 0 0 0 20M12 22a10 10 0 0 1 0-20"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>',
  zoomIn: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/><path d="M8 11h6M11 8v6"/>',
  zoomOut: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/><path d="M8 11h6"/>',
  sparkles: '<path d="M12 2l1.5 4.5 5 1.5-4.5 4 1.5 5L12 22l-1.5-4.5-5-1.5 4.5-4-1.5-5L12 2z"/><path d="M18 16l.5 1.5 1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5.5-1.5z"/>',
  spark: '<path d="M12 3l2 5.5 6 2-5.5 2-2 5.5-2-5.5-6-2 5.5-2 2-5.5z"/>',
  sliders: '<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>',
  min: '<path d="M5 12h14"/>',
  max: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
  restore: '<rect x="4" y="7" width="13" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1"/>',
  incognito: '<path d="M3 12h18"/><path d="M6 12l2-6a2 2 0 0 1 2.8-.8L12 7.2l2.2-1a2 2 0 0 1 2.8.8l2 6"/><circle cx="8" cy="17" r="2.5"/><circle cx="16" cy="17" r="2.5"/><path d="M10.5 17c1.5-1 3-1 4.5 0"/>',
  popout: '<path d="M13 4h6v6"/><path d="M19 4l-7 7"/><path d="M16 14V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  heart: '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>',
  star: '<path d="M12 2l2.5 5.5 6 .8-4.5 4 1 5.5L12 18l-5 2.7 1-5.5-4.5-4 5.5-.8L12 2z"/>',
  translate: '<path d="M4 6h8M8 3v3"/><path d="M10 6c-1.5 4.5-4.5 7-8 9"/><path d="M6 10c2 3 4.5 5 7 6"/><path d="M14 21l4-10 4 10M15.5 17h4.5"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  cup: '<path class="f" d="M3 10h14v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M17 12h1.5a3 3 0 0 1 0 6H17"/><path d="M9 4v3M15 4v3"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-1.5 0-.5-.2-1-.5-1.5-.3-.3-.5-1-.5-1.5 0-1 1-1.8 2-1.8h2.5A5 5 0 0 0 22 11c0-2.8-2.2-5-5-5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="14.5" cy="7.5" r="1"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3"/>',
  database: '<ellipse cx="12" cy="5" rx="7" ry="2.5"/><path d="M5 5v14c0 1.5 3 2.5 7 2.5s7-1 7-2.5V5"/><path d="M5 11c0 1.5 3 2.5 7 2.5s7-1 7-2.5"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
  keyboard: '<rect x="3" y="6" width="18" height="11" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M7 13.5h.01M17 13.5h.01M10 13.5h4"/>',
  check: '<path d="M5 12l4 4 8-8"/>',
  arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  download: '<path d="M12 5v12M8 11l4 4 4-4M4 17h16"/>',
  chevrons: '<path d="M6 7l5 5-5 5M12 7l5 5-5 5"/>',
  folder: '<path d="M3.5 8a2 2 0 0 1 2-2h4.6l2 2h8.4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  up: '<path d="M12 19V5M7 11l5-5 5 5"/>',
  down: '<path d="M12 5v14M7 13l5 5 5-5"/>',
  copy: '<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M15 8v-2a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/>',
  file: '<path d="M14 4H9a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8z"/><path d="M14 4v4H18"/>',
  vol: '<path d="M4 10h3.2L12 6v12l-4.8-4H4z"/><path d="M15 10a4 4 0 0 1 0 4M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  vol1: '<path d="M4 10h3.2L12 6v12l-4.8-4H4z"/><path d="M15 10a4 4 0 0 1 0 4"/>',
  vol0: '<path d="M4 10h3.2L12 6v12l-4.8-4H4z"/>',
  mute: '<path d="M4 10h3.2L12 6v12l-4.8-4H4z"/><path d="M15 10l4 4M19 10l-4 4"/>',
  undo: '<path d="M9 14.5L4.5 10 9 5.5"/><path d="M4.5 10h10a5 5 0 0 1 0 10H11"/>',
  play: '<path d="M8 6v12a.8.8 0 0 0 1.2.7l9.6-6.2a.8.8 0 0 0 0-1.4L9.2 5.3a.8.8 0 0 0-1.2.7z" fill="currentColor"/>',
  pause: '<rect x="6.5" y="5.5" width="3.8" height="13" rx="1.2" fill="currentColor"/><rect x="13.7" y="5.5" width="3.8" height="13" rx="1.2" fill="currentColor"/>',
  next: '<path d="M6 6.8v10.4a.7.7 0 0 0 1.1.6l7.4-5.2a.7.7 0 0 0 0-1.2L7.1 6.2a.7.7 0 0 0-1.1.6z" fill="currentColor"/><path d="M18 6v12"/>',
  prev: '<path d="M18 6.8v10.4a.7.7 0 0 1-1.1.6l-7.4-5.2a.7.7 0 0 1 0-1.2l7.4-5.2a.7.7 0 0 1 1.1.6z" fill="currentColor"/><path d="M6 6v12"/>',
  pip: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><rect x="12" y="11.5" width="6" height="4.5" rx="1" fill="currentColor"/>',
  fold: '<path d="M6 14.5l5-5 5 5"/>',
  unfold: '<path d="M6 9.5l5 5 5-5"/>',
  grp: '<path d="M3 12.5V6a2 2 0 0 1 2-2h6.5a2 2 0 0 1 1.4.6l6.5 6.5a2 2 0 0 1 0 2.8l-6.5 6.5a2 2 0 0 1-2.8 0l-6.5-6.5A2 2 0 0 1 3 12.5z"/><circle cx="8" cy="8" r="1.5"/>',
  ungrp: '<path d="M3 12.5V6a2 2 0 0 1 2-2h6.5a2 2 0 0 1 1.4.6l6.5 6.5a2 2 0 0 1 0 2.8l-6.5 6.5a2 2 0 0 1-2.8 0l-6.5-6.5A2 2 0 0 1 3 12.5z"/><path d="M3 3l18 18"/>',
  split: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 5v14"/>',
  splitNew: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 5v14M15 10v4M13 12h4"/>',
  swap: '<path d="M5 8.5h13M14 5l4 4-4 4"/><path d="M19 15.5H6M10 12l-4 4 4 4"/>',
  unsplit: '<path d="M10 5H5.5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2H10M14 5h4.5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H14"/><path d="M12 4v3M12 10.5v3M12 17v3"/>',
  net: '<path class="f" d="M12 3.5l7 2.6v5.6c0 4.2-2.9 7.4-7 8.8-4.1-1.4-7-4.6-7-8.8V6.1z"/><path d="M8 12h8M12.5 9.5l3 3-3 3"/>',
  shield: '<path d="M12 3.5l7 2.6v5.6c0 4.2-2.9 7.4-7 8.8-4.1-1.4-7-4.6-7-8.8V6.1z"/><path d="M9 12.5l2 2 4-4"/>',
  mic: '<rect x="9" y="3.5" width="6" height="10.5" rx="3"/><path d="M5 11a6 6 0 0 0 12 0M12 17v3.5"/>',
  camera: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M16.5 10l5-2.5v9l-5-2.5"/>',
  pin: '<path d="M12 20.5s-6-5.5-6-10.5a6 6 0 0 1 12 0c0 5-6 10.5-6 10.5z"/><circle cx="12" cy="10.5" r="2.5"/>',
  chat: '<path d="M6 6h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H12.5l-4 3v-3H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z"/>',
  bell: '<path d="M18.5 16.5h-13l1-1.8V10a5 5 0 0 1 10 0v4.2z"/><path d="M10 19.5a2 2 0 0 0 4 0"/>',
  clipboard: '<rect x="5" y="4.5" width="14" height="16" rx="2"/><path d="M9 4.5V3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V4.5M9 11h8M9 15h6"/>',
  midi: '<path d="M9 17V5l9-2.3v12"/><circle cx="6.5" cy="17" r="2.5"/><circle cx="16" cy="14.5" r="2.5"/>',
  font: '<path d="M4.5 19l5.6-14h1.8L17.5 19M7 13.5h8"/>',
  windows: '<rect x="3" y="4" width="12" height="9" rx="1.5"/><path d="M8 16.5v1.5a1.5 1.5 0 0 0 1.5 1.5h8.5a1.5 1.5 0 0 0 1.5-1.5v-6a1.5 1.5 0 0 0-1.5-1.5h-1.5"/>',
  clip: '<path d="M19 11.5l-6 6a4 4 0 0 1-6-6l6.5-6.5a2.5 2.5 0 0 1 3.5 3.5l-6.5 6.5a1 1 0 0 1-1.5-1.5L15 7.2"/>',
  trash: '<path d="M4 7h16M10 4h4"/><path d="M6 7l1 11a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2L18 7"/><path d="M10 10.5v6M14 10.5v6"/>',
  puzzle: '<path d="M3.5 8a1.5 1.5 0 0 1 1.5-1.5h3V6a2 2 0 1 1 4 0v1h3A1.5 1.5 0 0 1 16.5 8.5v3h1a2 2 0 1 1 0 4h-1v3A1.5 1.5 0 0 1 17.5 18.5z"/>',
  tack: '<path d="M8 4h8M10 4v6l-3 4h11L14 10V4M12 13.5V20"/>',
  untack: '<path d="M8 4h8M10 4v6l-3 4h11L14 10V4M12 13.5V20"/><path d="M3.5 3.5l17 17"/>',
  pen: '<path d="M5 19l1-4.5 9.5-9.5a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L9.4 18z"/><path d="M13.5 6.5l3.5 3.5"/>',
  compose: '<path d="M11 5H7.5A2.5 2.5 0 0 0 5 7.5v9A2.5 2.5 0 0 0 7.5 19h9a2.5 2.5 0 0 0 2.5-2.5v-4"/><path d="M17 5a1.7 1.7 0 0 1 2.4 2.4L12.5 14l-3 .7.7-3z"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2M13.5 9.5l2 2"/>',
  eye: '<path d="M3.5 12s3-5.5 8.5-5.5 8.5 5.5 8.5 5.5-3 5.5-8.5 5.5S3.5 12 3.5 12z"/><circle cx="12" cy="12" r="2.5"/>',
  eyeOff: '<path d="M4 4l16 16M9 7.2A8.5 8.5 0 0 1 12 6.5c5.3 0 8.5 5.5 8.5 5.5a14 14 0 0 1-3 3.5M6 8.4A15 15 0 0 0 3.5 12s3 5.5 8.5 5.5a8.5 8.5 0 0 0 3.5-.8"/>',
  layers: '<path d="M12 4l8 4-8 4-8-4 8-4z"/><path d="M4 12.5l8 4 8-4"/><path d="M4 16.5l8 4 8-4"/>',
  panel: '<rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M10 5v14"/>',
  panelFree: '<rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M10 5v3M10 11v2M10 16v3M14 10l2 2-2 2"/>',
  untack: '<path d="M8 4h8M10 4v6l-3 4h11L14 10V4M12 13.5V20"/><path d="M3.5 3.5l17 17"/>',
};

/// Helper: returns SVG icon element
function icon(name) {
  return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
}

/// NovaFox logo SVG
function logoSvg(size, _id = 'l', animated = false) {
  const cls = animated ? ' class="logo-anim"' : '';
  return '<svg' + cls + ' width="' + size + '" height="' + size + '" viewBox="0 0 256 256" aria-hidden="true">' +
    '<defs>' +
    '<linearGradient id="logo-bg" x1="0%" y1="0%" x2="100%" y2="100%">' +
    '<stop offset="0%" stop-color="#1A132B"/>' +
    '<stop offset="100%" stop-color="#0B0914"/>' +
    '</linearGradient>' +
    '<linearGradient id="logo-acc" x1="0%" y1="0%" x2="100%" y2="100%">' +
    '<stop offset="0%" stop-color="#C4B5FD"/>' +
    '<stop offset="100%" stop-color="#7C3AED"/>' +
    '</linearGradient>' +
    '</defs>' +
    '<rect class="lg-bg" width="256" height="256" rx="64" fill="url(#logo-bg)"/>' +
    '<circle cx="128" cy="128" r="76" fill="none" stroke="url(#logo-acc)" stroke-width="5" opacity=".35"/>' +
    '<path d="M172 78c10 10 18 30 18 50 0 36-28 66-62 66s-62-30-62-66c0-20 8-40 18-50" fill="none" stroke="#A78BFA" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M92 96l14-28 22 18 22-18 14 28c6 12 8 24 8 36 0 24-18 44-44 44s-44-20-44-44c0-12 2-24 8-36Z" fill="none" stroke="#F5F3FF" stroke-width="8" stroke-linejoin="round"/>' +
    '<path d="M112 136l16 12 16-12" fill="none" stroke="#F5F3FF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="111" cy="124" r="5" fill="#F5F3FF"/>' +
    '<circle cx="145" cy="124" r="5" fill="#F5F3FF"/>' +
    '<path d="M184 72l4 9 9 4-9 4-4 9-4-9-9-4 9-4 4-9Z" fill="url(#logo-acc)"/>' +
    '</svg>';
}

/// Window control icons (min/max/restore/close) at device pixel ratio
function capIcon(kind, dpr) {
  dpr = dpr || (window.devicePixelRatio || 1);
  const n = 16 * dpr;
  const g = Math.round(10 * dpr);
  const w = Math.max(1, Math.round(dpr - 0.25));
  const o = Math.round((n - g) / 2);
  const a = o + w / 2;
  const b = o + g - w / 2;
  const s = Math.round(2 * dpr);
  const r = Math.max(1, Math.round(dpr));
  const body = {
    min: '<path d="M' + o + ' ' + Math.floor(n / 2 + w / 2) + 'H' + (o + g) + '"/>',
    max: '<rect x="' + a + '" y="' + a + '" width="' + (g - w) + '" height="' + (g - w) + '" rx="' + r + '"/>',
    restore: '<rect x="' + a + '" y="' + (a + s) + '" width="' + (g - s - w) + '" height="' + (g - s - w) + '" rx="' + r + '"/><path d="M' + (a + s) + ' ' + (a + s) + 'V' + a + 'H' + b + 'V' + (b - s) + 'H' + (b - s) + '"/>',
    x: '<path d="M' + o + ' ' + o + 'L' + (o + g) + ' ' + (o + g) + 'M' + (o + g) + ' ' + o + 'L' + o + ' ' + (o + g) + '"/>',
  }[kind] || '';
  return '<svg class="i cap" viewBox="0 0 ' + n + ' ' + n + '" style="stroke-width:' + w + '" aria-hidden="true">' + body + '</svg>';
}