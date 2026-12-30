# NovaFox Browser ? Complete UI/UX Redesign Plan

## Intent & Why
Build a complete, production-ready NovaFox browser UI from scratch ? not a rebrand of Novafox. A proper modern desktop browser that rivals Firefox, Opera, Arc in visual quality and usability. The current codebase is a broken Novafox rebrand; we need a clean, deliberate design built for NovaFox identity.

## Goals
- Proper browser layout like Firefox/Opera: tabs on top, address bar below, optional sidebar
- Working new tab page with NovaFox branding, search, tiles, clock
- Working navigation: back, forward, reload, home, address bar with search
- Working tabs: draggable, closable, new tab button, pinned tabs, tab groups
- Sidebar: bookmarks, history, downloads, extensions, settings (collapsible)
- Address bar: search suggestions, URL display, security indicators, bookmark star
- Settings page: organized, searchable, all browser features configurable
- NovaFox identity: Obsidian Aurora theme, proper logo, consistent iconography
- All browser features working: bookmarks, history, downloads, extensions, passwords, translate, AI panel, WARP proxy, adblock

## Non-Goals
- Dont modify Rust backend (keep existing IPC contracts)
- Dont rewrite working backend features (adblock, WARP, passwords, etc.)
- Dont add features not in current scope (sync, accounts, etc.)

## Anti-Goals
- No generic SaaS dashboard look
- No generic card grid layouts
- No default Tailwind/creamy/terracotta aesthetics
- No hairline rules everywhere
- No ALL-CAPS labels
- No generic card grids with soft shadows

## Constraints
- Must work with existing Rust IPC (window.ipc.postMessage, window.novafox.recv)
- Must preserve existing Rust backend features
- Windows + Linux support
- Dark mode default, light mode optional
- Accessibility: keyboard nav, focus states, ARIA, reduced motion

## Current Architecture Analysis
- Rust backend: Handles tabs, webviews, IPC, settings, bookmarks, history, downloads, passwords, adblock, WARP, extensions, AI panel
- UI (ui/): Single-page app in index.html + app.js + multiple JS modules
- CSS: Single styles.css with CSS custom properties for theming
- IPC: window.ipc.postMessage({cmd, ...}) to Rust to window.novafox.recv(msg)
- Theming: CSS custom properties (--bg, --s1, --acc, etc.) controlled by app.js
- Layouts: data-layout=one|two|side, data-bar=top|bottom, data-mode=dark|light

## Design System ? NovaFox Obsidian Aurora

### Color Palette (Dark Mode Primary)
| Token | Hex | Usage |
|-------|-----|-------|
| --bg | #090810 | Main background (deep obsidian) |
| --bg-elevated | #100E19 | Elevated surfaces (tabs bar, sidebar) |
| --surface | #151321 | Cards, panels, dropdowns |
| --surface-hover | #1B1828 | Hover states |
| --border | rgba(255,255,255,0.07) | Subtle borders |
| --border-strong | rgba(255,255,255,0.12) | Focus/active borders |
| --acc | #8B5CF6 | Primary accent (electric purple) |
| --acc-hover | #A78BFA | Accent hover |
| --acc-bg | rgba(139,92,246,0.12) | Accent backgrounds |
| --text | #F5F3FF | Primary text |
| --text-muted | #B5AEC5 | Secondary text |
| --text-dim | #777187 | Tertiary text |
| --ok | #34D399 | Success |
| --warn | #FBBF24 | Warning |
| --err | #FB7185 | Error |

### Light Mode
| Token | Hex |
|-------|-----|
| --bg | #F7F6FB |
| --bg-elevated | #FFFFFF |
| --surface | #F0EDF7 |
| --surface-hover | #E7E2F2 |
| --border | rgba(20,18,26,0.08) |
| --text | #14121A |
| --text-muted | #3C3650 |

### Typography
- UI Font: Inter (system fallback stack) ? all UI text
- Display/Logo: Space Grotesk ? logo, large headings only
- Mono: JetBrains Mono / Cascadia Code ? code, URLs, dev tools

### Spacing & Radius Scale
- Base unit: 4px
- --space-xs: 4px, --space-sm: 8px, --space-md: 12px, --space-lg: 16px, --space-xl: 24px
- --r-xs: 6px (small inputs, badges)
- --r-sm: 8px (buttons, tabs)
- --r-md: 12px (inputs, cards)
- --r-lg: 16px (panels, dialogs)
- --r-xl: 24px (large modals, sheets)

### Motion
- --dur-fast: 120ms (hover, button press)
- --dur-normal: 180ms (dropdowns, tooltips)
- --dur-slow: 240ms (panels, modals)
- --ease: cubic-bezier(0.2, 0.8, 0.2, 1) (standard)
- --ease-spring: cubic-bezier(0.2, 0.9, 0.2, 1) (playful)
- Respect prefers-reduced-motion: reduce -> disable all motion

### Iconography
- Single icon set: Custom SVG icons (24x24 grid, 1.5px stroke)
- Style: Clean, consistent stroke weight, rounded caps/joins
- No mixed icon libraries

## Layout Architecture

### Primary Layout: Classic (Firefox/Opera style)
Tabs on top, address bar below, optional sidebar

### Alternative Layouts (user-configurable)
- Layout one: Single bar (tabs + address inline) ? compact
- Layout two: Two rows (tabs top, address below) ? classic default
- Layout side: Vertical tabs in sidebar ? power user

### Bar Position
- barPos: top (default) / bottom ? where nav+tabs live

## Component Specifications

### 1. Tab Strip
- Height: 36px (compact), 40px (comfortable)
- Active tab: Elevated surface, accent bottom border (2px), bold text
- Inactive tab: Transparent, muted text, hover to surface-hover
- Pinned tabs: Icon only (24px wide), left-aligned, separator line
- Tab groups: Colored indicator line, collapsible, named
- Close button: 20x20px hit area, appears on hover (active) or always (inactive)
- New tab button: Always at end, + icon, 36x36px
- Scroll: Horizontal scroll with hidden scrollbar, scroll buttons on overflow
- Drag & drop: Reorder tabs, tear off to new window, drop into groups

### 2. Navigation Bar
- Height: 40px
- Back/Forward/Reload: 36x36px icon buttons, disabled states
- Home button: Optional (configurable), navigates to home page
- Address field: Flex-grow, rounded (12px), focus ring (acc), suggestions dropdown
- Security indicator: Lock icon (secure), warning (insecure), click to site permissions
- Bookmark star: Toggle, filled when bookmarked
- Extensions button: Puzzle icon, opens extensions popup
- AI button: Sparkles icon, opens AI panel (Ctrl+K)
- Settings button: Sliders icon, opens settings sheet

### 3. Address Bar (Omnibox)
- Placeholder: Search or enter address
- Focus: Expands slightly, accent border, shows suggestions
- Suggestions: History, bookmarks, search engines, open tabs
- Keyboard: Up/Down navigate, Enter go, Alt+Enter new tab, Esc blur
- URL display: Domain highlighted, path muted, full URL on focus

### 4. Sidebar (Collapsible)
- Width: 240px (expanded), 56px (collapsed, icons only)
- Sections: Bookmarks, History, Downloads, Extensions, Settings
- Active indicator: Accent vertical bar on left
- Collapse/expand: Smooth animation, tooltip on collapsed icons
- Bookmarks: Tree view, folders, drag-drop, context menu
- History: Grouped by date, searchable, clear button
- Downloads: List with progress, retry, open folder, clear
- Extensions: Enabled/disabled toggles, remove, options
- Settings link: Opens settings sheet

### 4. New Tab Page
Background: Deep obsidian with subtle radial gradients (acc at 15% opacity)
Clock/Date: Large, thin font (Inter 300), top center
Search field: Large (56px), centered, focus glow
Tiles: 8 max, pinned first, then frequent, rounded squares (96px), favicon + title
Add tile: Dashed border, + icon, opens editor dialog
Tile actions: Pin, edit, remove (context menu / right-click)
Empty state: Import bookmarks CTA, keyboard shortcuts hint

### 5. Settings Sheet (Full-screen overlay)
Layout: Two-pane (nav left 240px, content right flex)
Nav: Searchable, grouped sections with icons
Sections: General, Appearance, Privacy, Search, Sidebar, Tabs, Downloads, Extensions, Shortcuts, Advanced
Controls: Toggles, selects, sliders, color pickers, file pickers
Live preview: Mini browser preview updates in real-time

### 6. Dialogs & Popups
- Downloads panel: Dropdown from toolbar, list with progress, actions
- Extensions popup: Grid of installed, enable/disable, remove, store link
- AI panel: Side panel (resizable), Google AI Mode iframe + helper chat
- Permissions: Site permissions modal (camera, mic, location, etc.)
- Bookmarks menu: From star button, tree view, add/edit
- History menu: Recent closed, full history link
- Tab context menu: New tab, close, close others, pin, duplicate, group, move to window
- Page context menu: Back, forward, reload, translate, print, inspect

## Implementation Approach

### Phase 1: Foundation (Week 1)
- New styles.css with complete design tokens
- New index.html with semantic structure
- New app.js ? core app state, IPC, theming, layout engine
- CSS custom properties for all tokens
- Theme switching (dark/light/auto)

### Phase 2: Core Layout (Week 1-2)
- Tab strip component (render, drag, close, pin, groups)
- Navigation bar (buttons, address field, suggestions)
- Sidebar component (collapsible, sections)
- Layout engine (one/two/side, top/bottom bar)
- Window controls integration

### Phase 3: Core Features (Week 2-3)
- New tab page (clock, search, tiles, empty state)
- Address bar (input, suggestions, security, bookmark)
- Tab management (create, close, drag, pin, groups, restore)
- Sidebar sections (bookmarks, history, downloads, extensions)

### Phase 4: Settings & Polish (Week 3-4)
- Settings sheet (all sections, live preview)
- Dialogs (downloads, extensions, permissions, AI)
- Context menus (tab, page, bookmark, tile)
- Keyboard shortcuts (all mapped, customizable)
- Animations, transitions, micro-interactions
- Accessibility audit (focus, ARIA, keyboard, reduced motion)

### Phase 5: Integration & Testing (Week 4)
- IPC integration (all existing Rust commands)
- Cross-platform testing (Windows/Linux)
- Performance profiling
- Edge cases, error states, empty states

## Technical Decisions
| Decision | Choice | Rationale |
|----------|--------|-----------|
| State management | Single app.js with reactive proxies | Simple, no framework overhead |
| CSS | Single styles.css with custom properties | Theming, no build step |
| Icons | Inline SVG in icons.js | Single request, styleable |
| Layout | CSS Grid + Flexbox | Modern, responsive |
| Drag & drop | Native HTML5 DnD API | No library needed |
| Suggestions | Debounced IPC to Rust | Reuse existing backend |
| Theming | CSS custom properties on :root | Instant, no reflow |

## File Structure (New)
ui/
  index.html          # Semantic HTML structure
  styles.css          # Complete design system + components
  app.js              # Core app (state, IPC, layout, theme)
  icons.js            # All SVG icons (24x24, stroke 1.5)
  tabstrip.js         # Tab strip component
  navbar.js           # Navigation bar component
  sidebar.js          # Sidebar component
  newtab.js           # New tab page component
  omnibox.js          # Address bar component
  sidebar-sections/
    bookmarks.js
    history.js
    downloads.js
    extensions.js
  settings.js         # Settings sheet
  dialogs.js          # All dialogs/popups
  contextmenus.js     # Context menus
  shortcuts.js        # Keyboard shortcuts
  utils.js            # Helpers (debounce, escape, etc.)

## Approval Request
Please review and confirm:
1. Layout direction: Classic (tabs top, address below) as default, with one/side alternatives?
2. Sidebar: Collapsible left sidebar with bookmarks/history/downloads/extensions/settings?
3. New tab page: Clock, large search, 8 tiles (pinned + frequent), empty state with import CTA?
4. Settings: Two-pane sheet with live preview mini-browser?
5. Theme: Obsidian Aurora (dark default), light mode optional?
5. Icons: Custom SVG set (24x24, 1.5px stroke) ? replace current mixed icons?
6. Scope: Replace ALL UI files (index.html, styles.css, app.js, all modules) ? clean slate?

If approved, Ill write the full design doc and invoke writing-plans to create the implementation plan.
