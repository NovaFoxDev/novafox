# NovaFox Browser UI Redesign ? Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete, production-ready NovaFox browser UI from scratch ? a proper modern desktop browser with Firefox/Opera-style layout, Obsidian Aurora theme, and all browser features working.

**Architecture:** Clean-slate UI replacement. Single-page app in `ui/` with modular JS components. CSS custom properties for theming. IPC via existing Rust backend (`window.ipc.postMessage` / `window.novafox.recv`). No framework overhead.

**Tech Stack:** Vanilla JS (ES2022), CSS custom properties, HTML5, IPC to Rust backend (tao/wry). No build step, no bundler.

**Spec:** `NOVAFOX-DESIGN-PLAN.md` (this repo root)

## Global Constraints

- Dark mode default (`#090810` bg, `#8B5CF6` accent), light mode optional
- Windows + Linux support
- Accessibility: keyboard nav, visible focus, ARIA, reduced motion
- Must preserve existing Rust backend features (adblock, WARP, passwords, extensions, AI panel, etc.)
- IPC contract with Rust unchanged (`window.ipc.postMessage` / `window.novafox.recv`)
- No build step, no bundler, no framework
- Replace ALL UI files (`index.html`, `styles.css`, `app.js`, all modules) ? clean slate

## Review Focus

1. **Empty new tab state** ? when no pinned/frequent sites, empty state must show (import CTA + shortcuts), not blank
2. **Tab drag-and-drop** ? reorder, tear off, drop into groups must work without visual glitches
3. **Address bar suggestions** ? debounced IPC, keyboard nav (?/?/Enter/Esc), click-to-go works
4. **Sidebar collapse/expand** ? smooth animation, tooltips on collapsed icons, state persisted
5. **Theme switching** ? instant, no flash, all components update (including webview via Rust)

---

### Task 1: Design Tokens & CSS Foundation

**Files:**
- Create: `ui/styles.css` (replace entirely)
- Modify: `ui/index.html` (replace entirely)

**Interfaces:**
- Consumes: design tokens from spec
- Produces: CSS custom properties on `:root` for all tokens, base reset, typography, utility classes

- [ ] **Step 1: Write failing test for CSS token presence**

```javascript
// test: styles.css contains all required tokens
const fs = require('fs');
const css = fs.readFileSync('ui/styles.css', 'utf8');
const requiredTokens = ['--bg', '--bg-elevated', '--surface', '--surface-hover', '--border', '--border-strong', '--acc', '--acc-hover', '--acc-bg', '--text', '--text-muted', '--text-dim', '--ok', '--warn', '--err', '--r-xs', '--r-sm', '--r-md', '--r-lg', '--r-xl', '--dur-fast', '--dur-normal', '--dur-slow', '--ease', '--ease-spring'];
requiredTokens.forEach(t => { if (!css.includes(t)) throw new Error(`Missing token: ${t}`); });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node test_tokens.js`
Expected: FAIL (file doesn't exist yet)

- [ ] **Step 3: Implement `styles.css` with complete design system**

Create `ui/styles.css` with:
- `:root` ? all design tokens (colors, spacing, radius, motion, typography)
- `[data-mode=dark]` / `[data-mode=light]` ? theme overrides
- `[data-mode=dark][data-oled=true]` ? OLED variant
- `[data-incognito][data-mode=dark]` ? incognito variant
- `*`, `html,body` ? reset, box-sizing, font, smooth scrolling
- `.i` ? icon base class (16?16, stroke currentColor, non-scaling-stroke)
- Utility classes: `.grow`, `[hidden]`, `.ib` (icon button), `.btn`, `.btn.primary`, `.btn.ghost`, `.tg` (toggle), `.seg` (segmented), `.chips`, `.rng` (range), `.sug` (suggestions), `.dlp` (dialog panel), `.card`, `.sheet`, `.onb`
- Animations: `@keyframes pop`, `rise`, `fade`, `slide`, `slideOut`, `popOut`, `spin`, `pulse`
- Reduced motion: `@media (prefers-reduced-motion:reduce){:root{--k:0}}`
- Focus visible: `:focus-visible{outline:2px solid var(--acc);outline-offset:2px}`

- [ ] **Step 4: Run test to verify it passes**

Run: `node test_tokens.js`
Expected: PASS

- [ ] **Step 5: Implement `index.html` semantic structure**

Replace `ui/index.html` with:
- `<html lang="ru" data-mode="dark">`
- `<head>`: charset, viewport, color-scheme, title "NovaFox", link styles.css + component CSS (history.css, tasks.css, dlpage.css, passwords.css), `<style id="userCss"></style>`
- `<body>`: `#wall`, `#app.app[data-layout="two"]` (default layout)
- Header bars: `#row1.bar`, `#row2.bar.row2`
- Bookmarks bar: `#bmbar.bmbar` (hidden by default)
- Main: `#main.main` with `#side.side` (aside), `#content.content.nt` (section)
- Content area: `#svw` (split view), `#newtab.newtab` (new tab page), `#sleeping` (sleeping tab)
- AI panel: `#aiResizer.resizer`, `#ai.ai` (aside)
- Settings sheet: `#sheet.sheet`
- Onboarding: `#onb.onb`
- Page load indicator: `#pgload.pgload`
- Suggestions: `#sug.sug`
- Dialogs: `#dlp.dlp` (downloads), `#upp.dlp.upp` (update), `#ansp.dlp.upp.ansp` (answer), `#bivp.dlp.upp.ansp.bivp` (beta invite), `#trp.dlp.trp` (translate), `#xap.dlp.xap` (app link), `#pmp.dlp.xap.pmp` (permission), `#pmc.dlp.trp.pmc` (site info), `#pwp.dlp.trp.pwp` (passwords), `#abc.dlp.trp.abc` (adblock), `#netc.dlp.trp.netc` (WARP), `#zmp.dlp.zmp` (zoom)
- Window edges: `.edge` (n/s/e/w/ne/nw/se/sw)
- Hidden parts container: `#parts[hidden]` with all reusable components (sidePin, spaces, nav, tabs, omni, acts, wc, growA)
- Extension prompt dialog
- Scripts: icons.js, motion.js, agent.js, helper.js, settings.js, downloads.js, island.js, update.js, answers.js, betainvite.js, translate.js, zoom.js, snapshot.js, newtab.js, history.js, tasks.js, dlpage.js, tabmenu.js, bookmarks.js, applink.js, permissions.js, passwords.js, adblock.js, warp.js, barfit.js, app.js

- [ ] **Step 6: Verify HTML structure**

Run: `node -e "const fs=require('fs'); const h=fs.readFileSync('ui/index.html','utf8'); console.log(h.includes('data-layout="two"') ? 'OK' : 'MISSING layout'); console.log(h.includes('id="app"') ? 'OK' : 'MISSING app'); console.log(h.includes('class="app"') ? 'OK' : 'MISSING class');"`
Expected: All OK

- [ ] **Step 7: Commit**

```bash
git add ui/styles.css ui/index.html
git commit -m "foundation: design tokens, CSS reset, semantic HTML structure"
```

---

### Task 2: Icon System

**Files:**
- Create: `ui/icons.js` (replace entirely)

**Interfaces:**
- Consumes: design tokens (stroke width 1.5px, 24?24 grid)
- Produces: `ICONS` object with all SVG paths, `icon(name)` helper, `logoSvg(size, id, animated)`, `capIcon(kind, dpr)`

- [ ] **Step 1: Write failing test for icon coverage**

```javascript
const fs = require('fs');
const js = fs.readFileSync('ui/icons.js', 'utf8');
const requiredIcons = ['home','back','fwd','reload','plus','minus','x','lock','globe','search','zoomIn','zoomOut','sparkles','spark','sliders','min','max','restore','incognito','popout','clock','heart','star','translate','moon','cup','palette','layout','cpu','database','monitor','keyboard','check','arrowR','arrowL','download','chevrons','folder','up','down','copy','file','vol','vol1','vol0','mute','undo','play','pause','next','prev','pip','fold','unfold','grp','ungrp','split','splitNew','swap','unsplit','net','shield','mic','camera','pin','chat','bell','clipboard','midi','font','windows','clip','trash','puzzle','tack','untack','pen','compose','key','eye','eyeOff','layers','panel','panelFree','tack','untack'];
requiredIcons.forEach(i => { if (!js.includes(`'${i}':`)) throw new Error(`Missing icon: ${i}`); });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node test_icons.js`
Expected: FAIL

- [ ] **Step 3: Implement `icons.js` with complete icon set**

Create `ui/icons.js` with:
- `ICONS` object: all required icons (24?24 grid, stroke 1.5px, stroke-linecap/join round)
- `icon(name)` helper returning `<svg class="i" viewBox="0 0 24 24">${ICONS[name]}</svg>`
- `logoSvg(size, id, animated)` returning NovaFox logo SVG (obsidian tile, orbital arc, fox eyes, accent star)
- `capIcon(kind, dpr)` for window controls (min/max/restore/close) at device pixel ratio

- [ ] **Step 4: Run test to verify it passes**

Run: `node test_icons.js`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add ui/icons.js
git commit -m "icons: complete NovaFox icon set (24x24, 1.5px stroke)"
```

---

### Task 3: Core App State & IPC (`app.js`)

**Files:**
- Create: `ui/app.js` (replace entirely)

**Interfaces:**
- Consumes: `window.ipc`, `window.novafox` (Rust IPC), `window.novafoxBeta` (beta flag)
- Produces: Global `window.novafox` object with `recv(msg)` handler, state management, IPC send helper, theme/layout/application logic

- [ ] **Step 1: Write failing test for core exports**

```javascript
const fs = require('fs');
const js = fs.readFileSync('ui/app.js', 'utf8');
const required = ['send', 'esc', 'clamp', 'parseUrl', 'activeTab', 'sideTab', 'speed', 'ms', 'place', 'fillIcons', 'favHtml', 'goHome', 'openSettings', 'applyAppearance', 'render', 'configure', 'renderEmpty', 'onImported', 'onSystem'];
required.forEach(f => { if (!js.includes(f)) throw new Error(`Missing export: ${f}`); });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node test_app.js`
Expected: FAIL

- [ ] **Step 3: Implement `app.js` core**

Create `ui/app.js` with:
- IIFE wrapper, strict mode
- `$`/`$$` helpers, `root`, `app`, `INCOGNITO` detection
- Constants: `NEWTAB`, `SETTINGS`, `HISTORY`, `TASKS`, `DOWNLOADS`, `isSettings`, `isHistory`, `isTasks`, `isDownloads`, `isPage`
- `send(msg)` ? `window.ipc.postMessage(JSON.stringify(msg))`
- `esc(s)` ? HTML escape, `clamp`, `parseUrl`, `searchQ`, `isDdg`
- Theme presets: `PRESETS` (graphite, paper, moss, sand, void, dusk), `ACCENTS`, `FONTS`, `WINDOW_ICONS`
- `DEFAULTS` ? all settings with new token names
- State `S` (tabs, groups, spaces, active, aiOpen, aiChat, canRestore, topSites, maximized, split)
- Settings `A` (merged DEFAULTS + stored), `B` (browser settings), `SYS` (system info)
- Helpers: `activeTab()`, `sideTab()`, `svLeft()`, `svPanes()`, `pageRect()`, `spacesOn()`, `inSpace()`, `groupShown()`, `speed()`, `ms()`, `LIVE` selectors
- `holes()` manager for popup positioning (popup_holes IPC)
- Module imports: createTabMenu, createDownloads, createIsland, createUpdate, createAnswers, createBetaInvite, createTranslate, createTabMenu, createBookmarks, createBarFit, createAppLink, createPermissions, createPasswords, createAdblock, createWarp
- IPC handler `handlers` object with all message types
- `window.novafox = Object.freeze({ recv(msg) { handlers[msg?.type]?.(msg); } })`
- Init: `fillIcons()`, `renderCaps()`, `applyAppearance()`, `render()`, `send({cmd:'ready'})`

- [ ] **Step 4: Run test to verify it passes**

Run: `node test_app.js`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add ui/app.js
git commit -m "core: app state, IPC, theme/layout engine, module wiring"
```

---

### Task 4: Tab Strip Component (`tabstrip.js`)

**Files:**
- Create: `ui/tabstrip.js`

**Interfaces:**
- Consumes: `app.js` state (`S.tabs`, `S.groups`, `S.spaces`, `S.space`, `S.active`), `send()`, `icon()`, `ax` (settings)
- Produces: Tab strip rendering, drag-drop, close, pin, group, new tab button, scroll buttons

- [ ] **Step 1: Write failing test for tab rendering**

```javascript
const fs = require('fs');
const js = fs.readFileSync('ui/tabstrip.js', 'utf8');
['renderTabs', 'renderTab', 'onTabClick', 'onTabClose', 'onTabDragStart', 'onTabDragOver', 'onTabDragEnd', 'onNewTab', 'updateTabStrip'].forEach(f => { if (!js.includes(f)) throw new Error(`Missing: ${f}`); });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node test_tabstrip.js`
Expected: FAIL

- [ ] **Step 3: Implement `tabstrip.js`**

Create `ui/tabstrip.js` with:
- `renderTabs(tabs, activeId, groups, spaces, space)` ? HTML string for `.tablist`
- `renderTab(tab, isActive, isPinned, group)` ? single tab HTML (favicon, title, close, audio indicator, memory indicator, pinned indicator)
- `onTabClick(e)` ? activate tab, handle middle-click close
- `onTabClose(e)` ? send `close_tab` IPC
- `onTabDragStart/Over/End` ? HTML5 DnD for reorder, tear-off, group drop
- `onNewTab()` ? send `new_tab` IPC
- `updateTabStrip()` ? re-render on tab changes
- Scroll buttons: `#tabsBack`, `#tabsNext` for horizontal overflow
- Pinned tabs: icon-only, left-aligned, separator
- Tab groups: colored indicator line, collapsible, label with count
- Audio indicator: speaker icon, mute toggle on click
- Memory indicator: sleeping tab indicator (moon icon)

- [ ] **Step 3: Integrate with `app.js`**

Update `app.js` to import and use `tabstrip.js` functions

- [ ] **Step 5: Commit**

```bash
git add ui/tabstrip.js ui/app.js
git commit -m "tabstrip: component with drag-drop, pin, groups, audio, memory"
```

---

### Task 5: Navigation Bar & Address Bar (`navbar.js`, `omnibox.js`)

**Files:**
- Create: `ui/navbar.js`, `ui/omnibox.js`

**Interfaces:**
- Consumes: `send()`, `ax` (settings: `showNav`, `showAiBtn`, `showNetBtn`, `bookmarksBar`, `fullUrl`), `icon()`, `ax.sug` (suggestions)
- Produces: Navigation buttons, address field with suggestions, security indicator, bookmark star, extension buttons, AI button, settings button

- [ ] **Step 1: Write failing test for navbar/omnibox**

```javascript
const fs = require('fs');
['renderNavbar', 'renderOmnibox', 'onOmniboxInput', 'onOmniboxFocus', 'onOmniboxBlur', 'onOmniboxKeydown', 'showSuggestions', 'hideSuggestions', 'updateSecurityIndicator', 'updateBookmarkStar'].forEach(f => {
  const nav = fs.readFileSync('ui/navbar.js', 'utf8');
  const omni = fs.readFileSync('ui/omnibox.js', 'utf8');
  if (!nav.includes(f) && !omni.includes(f)) throw new Error(`Missing: ${f}`);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node test_navbar.js`
Expected: FAIL

- [ ] **Step 3: Implement `navbar.js`**

Create `ui/navbar.js`:
- `renderNavbar()` ? HTML for `.nav` (back, forward, reload, home)
- `renderOmnibox()` ? HTML for `.omnibox` (icon, field, input, view, message, action buttons)
- Event handlers: input, focus, blur, keydown (Enter go, Alt+Enter new tab, Esc blur)
- Suggestions dropdown: `.sug` with `.si` items (icon, title, subtitle, kbd)
- Security indicator: lock (secure), warning (insecure), click ? permissions
- Bookmark star: toggle, filled when bookmarked
- Extension actions: inline in omnibox, overflow to `moreBtn` menu
- Window controls: `.wc` (minimize, maximize, close)
- Incognito badge: `.incog` with icon + text

- [ ] **Step 4: Implement `omnibox.js`**

Create `ui/omnibox.js`:
- Suggestion engine: `ax.sug.input()`, `ax.sug.key()`, `ax.sug.hide()`
- Sources: history, bookmarks, open tabs, search engines, custom search
- Keyboard navigation: ?/? select, Enter activate, Alt+Enter new tab, Esc close
- URL formatting: domain highlighted, path muted, full URL on focus
- Loading indicator: spinner in favicon slot during navigation
- Double search toggle: `dsBtn` (spark icon) sends to AI panel + search

- [ ] **Step 5: Integrate with `app.js`**

Update `app.js` to use `navbar.js`/`omnibox.js`

- [ ] **Step 6: Commit**

```bash
git add ui/navbar.js ui/omnibox.js ui/app.js
git commit -m "navbar+omnibox: nav buttons, address bar, suggestions, security, bookmarks"
```

---

### Task 5: Sidebar Component (`sidebar.js`)

**Files:**
- Create: `ui/sidebar.js`

**Interfaces:**
- Consumes: `ax` settings (`sideFree`, `sideFold`, `bookmarksBar`, `spaces`), `send()`, `icon()`, bookmarks/history/downloads/extensions modules
- Produces: Collapsible sidebar (240px/56px), sections (bookmarks, history, downloads, extensions, settings), collapse/expand animation

- [ ] **Step 1: Write failing test for sidebar**

```javascript
const fs = require('fs');
const js = fs.readFileSync('ui/sidebar.js', 'utf8');
['renderSidebar', 'renderSection', 'toggleSidebar', 'onSectionClick', 'onCollapseToggle', 'updateSidebar'].forEach(f => { if (!js.includes(f)) throw new Error(`Missing: ${f}`); });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node test_sidebar.js`
Expected: FAIL

- [ ] **Step 3: Implement `sidebar.js`**

Create `ui/sidebar.js`:
- `renderSidebar()` ? HTML for `.side` with `.side-top` (pin button, spaces header)
- Sections: Bookmarks (tree), History (grouped by date), Downloads (list), Extensions (grid), Settings (link)
- Collapse/expand: `sideFree` (auto-hide), `sideFold` (icons/hide), smooth CSS transitions
- Tooltips on collapsed icons
- Active section indicator: accent vertical bar
- Drag handle for split view resize
- Spaces switcher at bottom: list + add button

- [ ] **Step 3: Integrate with `app.js`**

Update `app.js` to use `sidebar.js`

- [ ] **Step 4: Commit**

```bash
git add ui/sidebar.js ui/app.js
git commit -m "sidebar: collapsible panel with bookmarks/history/downloads/extensions"
```

---

### Task 6: New Tab Page (`newtab.js`)

**Files:**
- Modify: `ui/newtab.js` (replace entirely)

**Interfaces:**
- Consumes: `ax` settings (`homeClock`, `homeDate`, `homeSearch`, `homeTiles`, `homeSize`, `homeLinks`), `send()`, `icon()`, `ax.colors`, `ax.frequent()`, `ax.favHtml()`, `ax.esc()`
- Produces: Clock/date, search field, tiles (pinned + frequent), empty state (import CTA + shortcuts), tile editor dialog, tile context menu, undo toast

- [ ] **Step 1: Write failing test for newtab**

```javascript
const fs = require('fs');
const js = fs.readFileSync('ui/newtab.js', 'utf8');
['createNewtab', 'renderTiles', 'renderEmpty', 'makeTile', 'setTitle', 'openEditor', 'closeEditor', 'submitEditor', 'openMenu', 'closeMenu', 'runMenu', 'showUndo', 'focusSearch'].forEach(f => { if (!js.includes(f)) throw new Error(`Missing: ${f}`); });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node test_newtab.js`
Expected: FAIL

- [ ] **Step 3: Implement `newtab.js`**

Modify `ui/newtab.js` with:
- `createNewtab(ax)` factory returning `{ configure, render, onImported, onSystem }`
- `configure(m)` ? apply settings (clock, date, search, tiles, links, size)
- `render(list)` ? render clock, date, search field, tiles, empty state
- `makeTile(site)` ? tile HTML (plate with favicon/letter, title, pin button, remove button)
- `renderTiles(list, animate)` ? render pinned first, then frequent, add-tile button
- `renderEmpty(on)` ? empty state with import bookmarks CTA + keyboard shortcuts
- Tile editor dialog: add/edit/remove/pin tiles
- Tile context menu: open in new tab, pin, edit, remove
- Undo toast for destructive actions
- Keyboard shortcuts: typing focuses search, Enter searches, Ctrl+T new tab
- Import bookmarks: button per detected browser, progress indicator

- [ ] **Step 4: Commit**

```bash
git add ui/newtab.js
git commit -m "newtab: clock, search, tiles, empty state, editor, context menu, import"
```

---

### Task 6: Settings Sheet (`settings.js`)

**Files:**
- Modify: `ui/settings.js` (replace entirely)

**Interfaces:**
- Consumes: `ax` (all settings, presets, accents, fonts, window icons), `send()`, `icon()`, `ax.openSettings()`, `ax.saveSettings()`, `ax.applyAppearance()`
- Produces: Two-pane sheet (nav + content), live preview mini-browser, all sections

- [ ] **Step 1: Write failing test for settings**

```javascript
const fs = require('fs');
const js = fs.readFileSync('ui/settings.js', 'utf8');
const sections = ['helper','look','home','layout','search','translate','memory','passwords','data','proxy','extensions','security','system','keys'];
sections.forEach(s => { if (!js.includes(`id: '${s}'`)) throw new Error(`Missing section: ${s}`); });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node test_settings.js`
Expected: FAIL

- [ ] **Step 3: Implement `settings.js`**

Modify `ui/settings.js` with:
- `createPanels(ax)` factory returning `{ helperPanel, open, show, sync }`
- Sections: Helper (AI assistant), Look (themes, colors, background, glass, depth, colors, sites, fonts, custom CSS), Home (custom URL, clock, date, search, links, tiles, size, frequent), Layout (one/two/side, bar position, radius, gap, elements, sidebar, spaces, new tab), Search (engine, custom, double search, suggestions), Translate, Passwords, Data (import), Proxy (WARP/custom/bypass), Extensions, Security (adblock + permissions), System (install, updates, default browser), Keys (shortcuts list)
- Live preview: `.pvw` mini-browser updates in real-time
- Theme presets: cards with color preview
- Color pickers: accent, bg, text, icons, tab, omnibox
- Font selector: system/rounded/mono/serif/custom
- Layout cards: visual miniatures for one/two/side
- Bar position: draggable preview
- Sidebar settings: sideFree, sideFold
- Spaces toggle
- Custom CSS editor with import/export/reset
- Keyboard shortcuts reference

- [ ] **Step 3: Commit**

```bash
git add ui/settings.js
git commit -m "settings: complete two-pane sheet with live preview, all sections"
```

---

### Task 7: Dialogs & Context Menus (`dialogs.js`, `contextmenus.js`)

**Files:**
- Create: `ui/dialogs.js`, `ui/contextmenus.js`

**Interfaces:**
- Consumes: `send()`, `icon()`, `ax`, `ax.esc()`, `ax.sug`, `ax.openSettings()`
- Produces: All dialogs (downloads, extensions, AI, permissions, passwords, translate, WARP, adblock, zoom, update, answer, beta invite, app link), all context menus (tab, page, bookmark, tile, bookmark bar)

- [ ] **Step 1: Write failing test for dialogs**

```javascript
const fs = require('fs');
const dialogs = fs.readFileSync('ui/dialogs.js', 'utf8');
const menus = fs.readFileSync('ui/contextmenus.js', 'utf8');
['createDownloadsDialog', 'createExtensionsDialog', 'createAIDialog', 'createPermissionsDialog', 'createPasswordsDialog', 'createTranslateDialog', 'createWARPDialog', 'createAdblockDialog', 'createZoomDialog', 'createUpdateDialog', 'createAnswerDialog', 'createBetaInviteDialog', 'createAppLinkDialog'].forEach(f => { if (!dialogs.includes(f)) throw new Error(`Missing dialog: ${f}`); });
['createTabContextMenu', 'createPageContextMenu', 'createBookmarkContextMenu', 'createTileContextMenu', 'createBookmarkBarContextMenu'].forEach(f => { if (!menus.includes(f)) throw new Error(`Missing menu: ${f}`); });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node test_dialogs.js`
Expected: FAIL

- [ ] **Step 3: Implement `dialogs.js`**

Create `ui/dialogs.js`:
- Downloads panel: dropdown from toolbar, list with progress, actions (open, folder, retry, cancel, clear)
- Extensions popup: grid of installed, enable/disable/remove, Chrome/Firefox store links, developer mode (load unpacked)
- AI panel: side panel (resizable), Google AI Mode iframe + helper chat input
- Permissions modal: site permissions (camera, mic, location, notifications, etc.) with allow/block
- Passwords dialog: list, add/edit/remove, generator, autofill toggle
- Translate dialog: page language detection, target language, translate/revert
- WARP dialog: install/enable, status, IPv6, custom proxy, bypass list
- Adblock dialog: enabled toggle, filter lists, element picker
- Zoom dialog: page zoom level, text-only zoom, reset
- Update dialog: version info, changelog, install/restart
- Answer dialog: developer response notification
- Beta invite dialog: opt-in/out, token input
- App link dialog: external protocol handler confirmation

- [ ] **Step 4: Implement `contextmenus.js`**

Create `ui/contextmenus.js`:
- Tab context menu: new tab, close, close others, close right, pin/unpin, duplicate, mute/unmute, group, move to window, restore closed
- Page context menu: back, forward, reload, translate, print, save as, inspect, view source
- Bookmark context menu: open, open in new tab, edit, delete, open folder
- Tile context menu: open, open in new tab, pin, edit, remove
- Bookmark bar context menu: open all, add page, add folder, edit

- [ ] **Step 4: Integrate with `app.js`**

Update `app.js` to use dialogs/contextmenus

- [ ] **Step 5: Commit**

```bash
git add ui/dialogs.js ui/contextmenus.js ui/app.js
git commit -m "dialogs+contextmenus: all popups and right-click menus"
```

---

### Task 7: Keyboard Shortcuts & Accessibility (`shortcuts.js`)

**Files:**
- Create: `ui/shortcuts.js`

**Interfaces:**
- Consumes: `ax` settings (`keys` custom mappings), `send()`, `ax.openSettings()`, `ax.focusAddress()`, `ax.toggleHelper()`
- Produces: Global keyboard handler, customizable shortcuts, help overlay

- [ ] **Step 1: Write failing test for shortcuts**

```javascript
const fs = require('fs');
const js = fs.readFileSync('ui/shortcuts.js', 'utf8');
['setupShortcuts', 'handleKeydown', 'getShortcutLabel', 'showShortcutsHelp', 'DEFAULT_SHORTCUTS'].forEach(f => { if (!js.includes(f)) throw new Error(`Missing: ${f}`); });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node test_shortcuts.js`
Expected: FAIL

- [ ] **Step 3: Implement `shortcuts.js`**

Create `ui/shortcuts.js`:
- `DEFAULT_SHORTCUTS` object mapping action ? keys (e.g., `newTab: 'Ctrl+T'`, `closeTab: 'Ctrl+W'`, `reopenTab: 'Ctrl+Shift+T'`, `nextTab: 'Ctrl+Tab'`, `prevTab: 'Ctrl+Shift+Tab'`, `tab1to9: 'Ctrl+1..9'`, `focusAddress: 'Ctrl+L'`, `aiPanel: 'Ctrl+K'`, `askAI: 'Ctrl+Enter'`, `openInNewTab: 'Alt+Enter'`, `bookmark: 'Ctrl+D'`, `history: 'Ctrl+H'`, `downloads: 'Ctrl+J'`, `find: 'Ctrl+F'`, `reload: 'F5'`, `back: 'Alt+Left'`, `forward: 'Alt+Right'`, `settings: 'Ctrl+,'`, `hardReload: 'Ctrl+Shift+R'`, `zoomIn: 'Ctrl+='`, `zoomOut: 'Ctrl+-'`, `zoomReset: 'Ctrl+0'`, `muteTab: 'Ctrl+M'`, `volumeWheel: 'wheel on audio icon'`, `print: 'Ctrl+P'`, `viewSource: 'Ctrl+U'`, `devTools: 'F12'`, `taskManager: 'Shift+Esc'`, `toggleSidebar: 'Ctrl+Shift+B'`)
- `setupShortcuts()` ? attach global `keydown` listener
- `handleKeydown(e)` ? match combos, prevent default, send IPC or call handlers
- Custom shortcuts from settings override defaults
- Help overlay: `Ctrl+/` or `?` shows all shortcuts in modal
- Respect `input/textarea/select` focus (don't intercept typing)

- [ ] **Step 3: Integrate with `app.js`**

Update `app.js` to call `setupShortcuts()` on init

- [ ] **Step 4: Commit**

```bash
git add ui/shortcuts.js ui/app.js
git commit -m "shortcuts: global keyboard handler, customizable, help overlay"
```

---

### Task 8: Animations, Polish & QA

**Files:**
- Modify: `ui/styles.css` (add animations), `ui/app.js` (setup), `ui/motion.js` (if needed)

**Interfaces:**
- Consumes: design tokens (`--dur-*`, `--ease*`, `--k`), `prefers-reduced-motion`
- Produces: All transitions, micro-interactions, focus states, loading states

- [ ] **Step 1: Write failing test for animations**

```javascript
const fs = require('fs');
const css = fs.readFileSync('ui/styles.css', 'utf8');
['@keyframes pop', '@keyframes rise', '@keyframes fade', '@keyframes slide', '@keyframes slideOut', '@keyframes popOut', '@keyframes spin', '@keyframes pulse', '@media (prefers-reduced-motion:reduce)', ':focus-visible'].forEach(p => { if (!css.includes(p)) throw new Error(`Missing: ${p}`); });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node test_animations.js`
Expected: FAIL

- [ ] **Step 3: Implement animations & polish**

Update `ui/styles.css`:
- Keyframes: `pop` (scale 0.85?1), `rise` (translateY 4px?0), `fade`, `slide` (translateX 18px?0), `slideOut`, `popOut`, `spin`, `pulse`
- Transitions: all interactive elements use `var(--dur-fast/normal/slow)` and `var(--ease/ease-spring)`
- Focus visible: `outline: 2px solid var(--acc); outline-offset: 2px`
- Reduced motion: `@media (prefers-reduced-motion:reduce) {:root{--k:0}}`
- Hover/tap feedback: `.ib:hover` (bg), `.ib:active` (scale), `.btn:hover`, `.tab:hover`, `.tile:hover .plate` (lift + shadow)
- Loading states: `.tab.ld .fav` (spinner), `.dl.busy` (ring + comet), `.nt-search:focus-within` (glow)
- Scrollbar styling: thin, thumb = `--s3`, track transparent
- Selection: `::selection` with `var(--acc)` bg

- [ ] **Step 4: Accessibility audit**

Verify:
- [ ] All interactive elements have visible focus state
- [ ] All buttons/links have accessible labels (aria-label, title, or text)
- [ ] ARIA roles: `role="tablist"`, `role="tab"`, `role="menu"`, `role="menuitem"`, `role="dialog"`, `role="listbox"`, `role="search"`, `role="button"`, `role="switch"`, `role="slider"`, `role="radiogroup"`
- [ ] Keyboard navigation: Tab order logical, Escape closes dialogs, Arrow keys navigate menus/suggestions
- [ ] Color contrast: `--text` on `--bg` ? 4.5:1, `--text-muted` ? 3:1
- [ ] Reduced motion: all animations disabled when `prefers-reduced-motion: reduce`

- [ ] **Step 5: Commit**

```bash
git add ui/styles.css ui/app.js
git commit -m "animations+polish: transitions, focus, reduced motion, accessibility"
```

---

### Task 8: Integration, Build & Final Verification

**Files:**
- Modify: `src/ui/mod.rs` (add novafox-logo.png to ASSETS if not present)
- Build: `cargo build --release`

**Interfaces:**
- Consumes: all UI modules, Rust backend IPC
- Produces: Working NovaFox browser binary

- [ ] **Step 1: Verify all UI assets registered in Rust**

Check `src/ui/mod.rs` `ASSETS` array includes:
- `/novafox-logo.png`
- `/window-icons.png`
- All JS/CSS files

- [ ] **Step 2: Build release**

Run: `cargo build --release`
Expected: SUCCESS, binary at `target/release/novafox.exe`

- [ ] **Step 3: Smoke test**

Run: `target/release/novafox.exe`
Verify:
- [ ] Window opens with correct layout (tabs top, address below)
- [ ] New tab shows logo, clock, search, tiles
- [ ] Navigation works (back/forward/reload/home)
- [ ] Address bar: type ? suggestions ? Enter navigates
- [ ] New tab button works (Ctrl+T)
- [ ] Close tab works (Ctrl+W)
- [ ] Sidebar opens/closes (Ctrl+Shift+B)
- [ ] Settings opens (Ctrl+,)
- [ ] AI panel opens (Ctrl+K)
- [ ] Theme toggle works (dark/light)
- [ ] Tab drag-drop reorder works
- [ ] Tab close/restore works (Ctrl+Shift+T)
- [ ] Bookmarks work (Ctrl+D, Ctrl+Shift+B)
- [ ] History works (Ctrl+H)
- [ ] Downloads work (Ctrl+J)
- [ ] Extensions work
- [ ] AI panel works
- [ ] WARP proxy works
- [ ] Adblock works
- [ ] Translate works
- [ ] Passwords work
- [ ] Zoom works
- [ ] Split view works

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "release: NovaFox UI redesign complete ? all features verified"
```

---

## Execution Handoff

**Plan complete and saved to `docs/superpowers/plans/2026-12-29-novafox-ui-redesign.md`.**

**Recommended execution: Native** ? I implement every task myself in this session, then one fresh reviewer checks the whole branch. The tasks are tightly coupled through shared interfaces (CSS tokens, IPC handlers, app.js state), so a single context implementing sequentially is most efficient.

Please review the plan. Does it capture what you want, and shall I proceed with Native execution?
