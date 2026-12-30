<p align="center">
  <img src="assets/logo-512.png" width="96" height="96" alt="NovaFox logo">
</p>

<h1 align="center">NovaFox Browser</h1>

<p align="center"><b>Browse further.</b></p>

<p align="center">
  A modern cross-platform web browser built with Rust and native web technologies.<br>
  Dark Premium + Neon Purple theme · DuckDuckGo default search · Privacy-focused.
</p>

<p align="center">
  <a href="https://github.com/NovaFoxDev/NovaFox/releases/latest/download/NovaFox-windows-x64.exe"><b>Windows</b></a> ·
  <a href="https://github.com/NovaFoxDev/NovaFox/releases/latest/download/novafox_amd64.deb">Ubuntu / Debian / Kali</a> ·
  <a href="https://github.com/NovaFoxDev/NovaFox/releases/latest/download/novafox-x86_64.pkg.tar.zst">Arch</a> ·
  <a href="https://github.com/NovaFoxDev/NovaFox/releases/latest">All files</a>
</p>

<p align="center">
  <a href="PRIVACY.md">Privacy</a> ·
  <a href="LICENSE">MIT</a> ·
  <a href="https://www.donationalerts.com/r/novafoxdev">Support the author</a>
</p>

![NovaFox Settings](assets/screenshots/settings.png)

---

## What it is

NovaFox is a lightweight desktop browser on Rust:

- **Native WebView engine** — WebView2 on Windows, WebKitGTK on Linux
- **DuckDuckGo** default search, with Google, Yandex, Bing, Brave Search, Startpage, Ecosia or custom URL with `%s`
- **AI panel** (`Ctrl+K`) — Google AI Mode in a side panel, plus built-in assistant for browser commands
- **Ad blocking** — Brave `adblock` engine with EasyList and RuAdList (Russian sites)
- **Tab sleeping** — inactive tabs unload to save memory (configurable timeout, sound prevents sleep)
- **Page translation** — via Google Translate (on-demand button 文A, right-click menu, auto-translate per language)
- **Extensions** — Chrome and Firefox extensions on Windows (Manifest V2 and V3)
- **Passwords** — local encrypted manager with generator, optional master password for legacy import
- **WARP proxy** — optional Cloudflare WARP tunneling with DPI bypass (usque + ciadpi)
- **Island** — floating preview for background video/music/downloads, hover to expand, Picture-in-Picture on Windows
- **Workspaces** — like Zen: separate tab sets with name, icon, color; switch with mouse wheel or `Ctrl+Alt+←/→`
- **Dark theme** — `#080610` background, `#171026` surface, `#8B5CF6` primary, `#C084FC` accent
- **Customization** — 5 window icons, 6 themes, custom accent/saturation, OLED black, 3 layouts (one row, two rows, vertical tabs), toolbar top/bottom (draggable), rounded corners, padding, custom font, animation speed, custom CSS, theme import/export JSON

---

## Features in detail

### AI Panel (Ctrl+K)
One panel, two modes:
- **Assistant** — type "open youtube", "close vk tabs", "make dark theme" and NovaFox does it. Each action has an "Undo" button. Works offline when "AI in assistant" is off.
- **Google AI Mode** — questions like "what is Rust" or "weather in Moscow" go to Google AI Mode in the same panel. The conversation continues in the same thread: "how is it better than C++?" remembers context. "New chat" in header starts fresh; "Open in tab" moves the chat to a tab.
- `Ctrl+Enter` in address bar asks only AI. New-tab "Помощник" button opens the panel. In incognito the assistant works offline only.

### Dual Search
When enabled, address-bar query goes to your search engine **and** Google AI Mode in the side panel. The panel is tied to its search: close the tab — panel closes; other tabs are unaffected.

### Ad Blocking
Built-in, enabled by default: ad scripts, banners, frames and requests don't load; ad placeholders hidden in tabs and all nested frames. Lists — EasyList + RuAdList (Russian sites), engine — Brave `adblock`: check takes microseconds. Shield in address bar shows blocked count per page and disables blocking for that site (page reloads). "Settings → Security": toggle, exception sites, all-time counter, list updates every 4 days (off = built-in lists used).

### Any Search Engine
DuckDuckGo (default), Google, Yandex, Bing, Brave Search, Startpage, Ecosia, or custom URL with `%s`.

### Memory Saver
Tabs sleep after N minutes (default 5) and fully unload, keeping URL, title and scroll position. While awake, tab stays live: instant return. When system memory low (< 15% free), background tabs sleep after 1 minute. Session restores lazily. Tabs playing audio never sleep. Pin button in address bar prevents sleeping for any tab, survives restart. Sites that must never sleep in "Settings → Memory → No-sleep sites" or from tab menu ("Don't sleep on this site"). Max live background tabs — up to 30 or unlimited.

### Page Translation
On non-native-language pages a 文A button appears in address bar: translates in-place via Google Translate, links and layout preserved, lazy-loaded chunks translated on the fly. Also available in right-click menu ("Translate page") even where button is missing. "Show original" restores everything; "Always translate" does it automatically. Text goes to Google only on your command. [Google Privacy](https://policies.google.com/privacy).

### Island
When video/music plays on another tab or a download is in progress, a pill slides down from top: title, pause, next/prev, download progress. Hover — video preview expands from the pill; on Windows "Picture-in-Picture" floats it above other windows. With vertical tabs island becomes a card in sidebar or over page; with bottom toolbar — over page.

### Chrome-like Zoom
Magnifier in address bar with percentage popup, zoom remembered per site and applies instantly to all its tabs. `Ctrl+wheel` works on Linux too.

### User-Agent & Referer Spoofing ("Settings → Data → Spoof for sites")
Presets: Chrome, Firefox, Safari, Android, iPhone, or custom string; Referer — don't send, same-site only, or custom URL.

### Downloads (Ctrl+J)
Ring around button shows progress. Open folder from list. On Windows pause/resume/cancel (pause survives until browser exit). On Linux WebKitGTK doesn't support pause. "All downloads" tab: search by name/site, "Download again", multi-select (checkboxes, Shift, Ctrl+A), clear by condition. Selected files can be removed from list or sent to trash.

### Fullscreen
Video on YouTube and others goes full monitor; `F11` fullscreens any page without toolbars.

### Site Permissions
When site asks for mic, camera, location, notifications or clipboard, a prompt appears under address bar: "Allow", "Only now" (until you leave the page), "Deny". Mic and camera asked together; background tab asks when you switch to it. Click lock icon left of address shows what's allowed for this site and changes it; denied shown with strikethrough in address bar. "Settings → Security" — all sites with permissions, "Don't ask" (e.g. auto-deny notifications for all), sites allowed to open apps. On Linux mic/camera/screen sharing also go through this prompt.

### History (Ctrl+H)
Separate tab with full-text search, grouped by day ("Today", "Yesterday", "Monday, 23 November"); click opens page, `Ctrl+click` in background. Individual entries removed with ×; "Clear history" — last hour, today, or all time.

### Customizable UI
5 window icons, 6 themes, custom accent/hue/saturation, OLED black, 3 layouts (one row, two rows, vertical tabs), toolbar top/bottom (draggable in layout editor or right-click toolbar), border radius, padding, font, animation speed, custom CSS, theme export/import JSON.

### Custom New Tab
Click pencil on new tab or "Settings → New Tab". Hide clock, date, search, buttons and tiles, change tile size, or open your own site in new tabs/windows. In incognito always shows built-in page.

### Forced Dark Sites
Sites receive NovaFox theme via `prefers-color-scheme` — in dark mode DuckDuckGo, GitHub, YouTube etc. become dark automatically. For sites without own dark theme (e.g. Gmail) there's "Force dark sites" (Windows). Same mechanism as Chrome's Auto Dark Mode flag, with similar artifacts on some sites.

### Import from Other Browsers
Bookmarks and history from Chrome, Edge, Yandex Browser, Opera/Opera GX, Brave, Vivaldi, Chromium, Firefox and Zen. NovaFox detects installed ones and suggests the most recently used first. Browser doesn't need to be closed.

### New Tab
Clock, search with suggestions, large frequent-site tiles on contrast background (× removes site). In empty profile — import bookmarks button.

### Address Bar Suggestions
Type "pr" — get "hello" and "weather forecast" from search engine + your past searches from history, plus sites from history and bookmarks. Typed part bolded, arrows insert suggestion. System suggestions off in "Settings → Search and AI → Search engine suggestions".

### Chrome Extensions on Windows
"Settings → Extensions" opens Chrome Web Store. Pick extension, click "Install in NovaFox" on browser panel. NovaFox verifies store and author signatures. Manage in "Extensions". Icons appear next to downloads. Popup opens over current tab; options and side panels open in a tab. Puzzle button opens extension list. Chrome feature compatibility depends on WebView2 (toolbar, side panels, extension windows).

### Firefox Extensions on Windows
"Settings → Extensions" opens Firefox Add-ons (addons.mozilla.org). Pick extension, click "Install in NovaFox". NovaFox checks downloaded file against store checksum and converts extension to engine format: Manifest V2 extensions like full uBlock Origin work. Firefox-only features (proxy extensions, containers, native messaging) won't work — install dialog lists them upfront. Firefox themes, dictionaries, language packs not installed.

### Bookmarks (Ctrl+D) & Bookmarks Bar (Ctrl+Shift+B toggles)
Folders from imported browsers expand as list; overflow behind `»` button. Click opens in this tab, `Ctrl+click` and middle-click in background, right-click — open, copy URL, delete. Drag to reorder on bar and into folders like Chrome.

### Handy Tabs
Right-click menu (duplicate, close others/right, mute, volume), sound icon and `Ctrl+M`, wheel over sound icon changes tab volume, middle-click and `Ctrl+click` open link in background, closing last tab closes window. Settings opens in a tab.

### App Links (`mailto:`, `tg:`, `steam:`, `discord:` etc.)
Open only after confirmation in NovaFox dialog; "Always allow" remembered per site. Dangerous system schemes (`ms-msdt:`, `search-ms:` etc.) always blocked.

### Clean Links
Tracking params stripped from URLs: `utm_*`, `fbclid`, `gclid`, `yclid` and others; server receives clean URL. Forms and Back button untouched. Off in "Settings → Data".

### Default Browser
Per-profile, registers in Windows; links from other apps open as tab in already running window.

### Updates
When new version available, "Update" button appears in toolbar. On Windows NovaFox downloads new version, verifies SHA256 and restarts with same tabs. On Linux shows command for apt, pacman or AUR.

### Crash Reports
If NovaFox crashes, on next start it sends a short report with tail of `novafox.log`; page URLs, user name and personal data scrubbed before sending. "Settings → System" disables reports; same place has "Report a problem" form — attach screenshots, photos, videos, text files (up to 10 files, 50 MB total; drag or paste via `Ctrl+V`). Photos/videos have location and camera data stripped before sending. On Linux NovaFox started from terminal shows log in console.

### Familiar Shortcuts
Find in page, reopen closed tab (`Ctrl+Shift+T`), hard reload (`Ctrl+Shift+R`), DevTools (`F12`), print (`Ctrl+P`), zoom (`Ctrl+=`, `Ctrl+-`, `Ctrl+0`), view source (`Ctrl+U`, Windows only).

---

## Installation

### Windows 10 and 11

One command in PowerShell (downloads latest release, verifies SHA256, installs without admin rights):

```powershell
irm https://raw.githubusercontent.com/NovaFoxDev/NovaFox/main/install.ps1 | iex
```

Or manually: download [`NovaFox-windows-x64.exe`](https://github.com/NovaFoxDev/NovaFox/releases/latest/download/NovaFox-windows-x64.exe) and run. File not code-signed yet (see [Code signing](#code-signing)), so SmartScreen may warn: "More info" → "Run anyway". First run opens welcome: layout choice, import from another browser, "Install" and default browser selection.

WebView2 Runtime required. Already present on Windows 10/11.

Uninstall: `novafox.exe --uninstall`, then delete `%LOCALAPPDATA%\Programs\NovaFox` (profile in `%LOCALAPPDATA%\NovaFox`).

### Updates

Every few hours NovaFox checks latest release: opens `github.com/NovaFoxDev/NovaFox/releases/latest` with system `curl` and reads redirect target. Check can be disabled in settings ("System" → "Check automatically"), same place has "Check now" button.

When update available, "Update" button appears in toolbar. On Windows NovaFox downloads `NovaFox-windows-x64.exe` from release to its folder, verifies against `SHA256SUMS.txt` and replaces current exe, then restarts with same tabs. If folder not writable or checksum mismatch, nothing changes and NovaFox offers manual download. Previous version stays as `novafox.exe.old` until new runs 10 minutes: if new fails to start, close NovaFox, delete `novafox.exe` and rename `novafox.exe.old` to `novafox.exe`. On Linux NovaFox is a package, so button shows apt/pacman command.

### Beta Versions

Beta open for Windows and Arch Linux. [Download Windows beta](https://github.com/NovaFoxDev/NovaFox/releases/download/beta/NovaFox-windows-x64.exe) or open [beta page](https://github.com/NovaFoxDev/NovaFox/releases/tag/beta). No application, contact or key needed. Versions up to 0.8.5 still have old form — skip it and download new build directly.

- **Windows** — download EXE above or in new PowerShell: `$env:NOVAFOX_BETA='1'; irm https://raw.githubusercontent.com/NovaFoxDev/NovaFox/main/install.ps1 | iex`
- **Arch Linux** — `curl -fsSL https://raw.githubusercontent.com/NovaFoxDev/NovaFox/main/install.sh | sh -s -- --beta`. Return to stable: same command with `--stable` instead of `--beta`.

Channel selected in "Settings → System → Beta versions". New beta install has it on; explicit user choice persists. If you turn beta off, NovaFox will offer next stable when it's newer than your build. Beta builds may have bugs. [Report an issue](https://github.com/NovaFoxDev/NovaFox/issues).

### Linux One-Liner

```bash
curl -fsSL https://raw.githubusercontent.com/NovaFoxDev/NovaFox/main/install.sh | sh
```

Ubuntu, Debian, Kali: adds signed APT repo, browser updates with system (`sudo apt upgrade`). Arch: installs `novafox-browser-bin` from AUR (via `yay` or `paru`, without them — `makepkg -si`) and doesn't update system; video codec that would pull gstreamer update is deferred (see `codecs_later`). Signed pacman repo — optional, but that's `sudo pacman -Syu` (full system update):

```bash
curl -fsSL https://raw.githubusercontent.com/NovaFoxDev/NovaFox/main/install.sh | sh -s -- --arch-repo
```

Beta (Arch only, by application): `curl -fsSL .../install.sh | sh -s -- --beta <key>`. Key comes from NovaFox copy whose application was approved: NovaFox shows the command itself. Installs `novafox-browser-bin` from beta server via `pacman -U`, no system update, saves key to profile. Subsequent betas offered by NovaFox itself. Return from beta to stable: `curl -fsSL .../install.sh | sh -s -- --stable`.

CI verifies script in clean Ubuntu 22.04, Ubuntu 24.04, Kali and Arch.

### Ubuntu, Debian, Kali (apt) — Manual

```bash
curl -fsSL https://novafoxdev.github.io/NovaFox/novafox.gpg | sudo tee /usr/share/keyrings/novafox.gpg > /dev/null
echo "deb [arch=amd64 signed-by=/usr/share/keyrings/novafox.gpg] https://novafoxdev.github.io/NovaFox/apt stable main" | sudo tee /etc/apt/sources.list.d/novafox.list
sudo apt update && sudo apt install novafox-browser
```

apt installs dependencies (WebKitGTK 4.1). For Ubuntu 22.04+, Debian 12+, Kali Rolling. Uninstall: `sudo apt remove novafox-browser`.

### Arch, Manjaro, EndeavourOS — From AUR

Package [`novafox-browser-bin`](https://aur.archlinux.org/packages/novafox-browser-bin): prebuilt from release, SHA-256 verified, files managed by pacman.

```bash
yay -S novafox-browser-bin        # or paru -S novafox-browser-bin
```

Without AUR helper — same `PKGBUILD` via `makepkg`, as regular user, not root:

```bash
mkdir novafox-browser-bin && cd novafox-browser-bin
curl -fsSLO https://raw.githubusercontent.com/NovaFoxDev/NovaFox/main/packaging/aur/novafox-browser-bin/PKGBUILD
makepkg -si
```

Dependencies (WebKitGTK 4.1, GTK 3, libsoup 3) installed via `pacman -S --needed`, rest of system not updated. Update: `yay -Syu` with other packages, without helper — `makepkg -si` with fresh `PKGBUILD` or script above. Uninstall: `sudo pacman -R novafox-browser-bin`. How package gets into AUR described in [`packaging/aur`](packaging/aur/README.md).

### Arch — pacman Repo

> **Warning:** repo install = `sudo pacman -Syu`, i.e. full system update, not just NovaFox. If you have AUR or third-party packages, pacman may propose to replace or remove them. Add repo only if you already regularly `pacman -Syu` and want NovaFox with system.

```bash
curl -fsSL https://novafoxdev.github.io/NovaFox/novafox.asc | sudo pacman-key --add -
sudo pacman-key --lsign-key 643C6DE601D4BBB661D5322AF2F379CD75CF5C03
printf '\n[novafox]\nSigLevel = Required\nServer = https://novafoxdev.github.io/NovaFox/arch/$arch\n' | sudo tee -a /etc/pacman.conf
sudo pacman -Syu novafox-browser
```

Same via script: `curl -fsSL https://raw.githubusercontent.com/NovaFoxDev/NovaFox/main/install.sh | sh -s -- --arch-repo`. Package named `novafox-browser`, doesn't coexist with `novafox-browser-bin`. Uninstall: `sudo pacman -R novafox-browser`. Build from source: `makepkg -si` using [`packaging/arch/PKGBUILD`](packaging/arch/PKGBUILD).

### Without Repo

Release packages can be installed directly, but then you update manually:

```bash
# Ubuntu, Debian, Kali
wget https://github.com/NovaFoxDev/NovaFox/releases/latest/download/novafox_amd64.deb && sudo apt install ./novafox_amd64.deb
# Arch
sudo pacman -U https://github.com/NovaFoxDev/NovaFox/releases/latest/download/novafox-x86_64.pkg.tar.zst
```

For other distros there's archive [`novafox-linux-x86_64.tar.gz`](https://github.com/NovaFoxDev/NovaFox/releases/latest/download/novafox-linux-x86_64.tar.gz) with binary, `.desktop` file and icons (needs WebKitGTK 4.1 installed).

### Package Signing

APT and pacman repos signed with key "NovaFox Packages", fingerprint `643C 6DE6 01D4 BBB6 61D5 322A F2F3 79CD 75CF 5C03`. Public key in [`packaging/keys`](packaging/keys) and on [install page](https://novafoxdev.github.io/NovaFox/). Private key stored only in GitHub Actions secrets.

On Linux NovaFox becomes default browser via button in settings (through `xdg-settings`), and data import finds both regular browser installs and snap/flatpak versions (Chromium, Firefox, Chrome, Brave, Edge, Zen).

---

## Privacy

Pages, history, bookmarks, passwords and cookies stay on your computer. Password manager encrypts locally and uses Windows DPAPI or Linux Secret Service to protect the key. Anyone using your unlocked desktop session can open the manager. Old master password needed only for optional import of older records. Turning manager off in Settings → Passwords stops save and autofill suggestions and keeps your stored data. NovaFox itself sends very little, and every item below can be turned off in Settings (System; search suggestions in Search and AI; ad filter lists in Security). The first-run welcome screen shows the same list with the switches.

**Sent automatically:**
- **Usage statistics** to developer's server (`179-254-172-240.sslip.io`), hourly while NovaFox is open and at start: NovaFox version, OS (Windows or Linux) and a few yes/no flags (new install; first run today, this week, this month; just updated; first run of this version today; data imported from another browser, once, without the browser's name or the data; an "hourly" flag used to count open browsers; with beta versions on: beta tester's first run today, this week, this month, "joined the beta" and, once beta is turned off, "left the beta", used to count beta testers). No identifier, URLs, history or user name. Switch: «Статистика использования» (usage statistics). When off, nothing goes to developer's server in background except checks for replies to messages you sent yourself.
- **Crash reports** to developer's server, only after a crash: error message, code location, stack trace, tail of `novafox.log`, version and OS; on Linux, if systemd-coredump caught the crash, also name of crashed NovaFox or engine process, signal and its stack (no command line, no memory dump). URLs, user-name paths, e-mail and tokens removed before report written to disk. Switch: «Отправлять отчёты об ошибках» (send crash reports); when off, reports deleted unsent.
- **Search suggestions** to chosen search engine (DuckDuckGo default) while you type in address bar or new-tab search, before Enter: typed text (up to 120 chars) and same `User-Agent` as tabs, no cookies. Input looking like site address never sent; custom search URL gets no suggestions. Switch: «Подсказки поисковой системы» in Settings → Search and AI. Your own past searches from history suggested offline either way.
- **Update checks** to GitHub, every 6 hours (beta testers: every 30 minutes); `User-Agent` header carries NovaFox version. Beta testers (approved application) also ask developer's server for latest beta, sending their application's random key, which server needs to hand out beta builds. A beta build without approved application downloads latest release from GitHub and goes back to it; former open beta testers first asked for Telegram nick for beta group. Switch: «Проверять автоматически» (check automatically).
- **Beta application** to developer's server, only if you applied (Settings → System → Beta test) or left Telegram nick in invitation for former beta testers: random application key (not linked to browser or statistics; server keeps only its hash), your contact and few words you wrote, NovaFox version and OS. While application pending, NovaFox asks every 20 minutes what was decided.
- **Ad filter lists** from EasyList list server (`easylist-downloads.adblockplus.org`, fallback for EasyList `easylist.to`), every 4 days (first check 20 seconds after start, retry in hour on failure) and on "Check" in Settings → Security: plain downloads of `easylist.txt` and `advblock.txt` (RuAdList) with NovaFox version in `User-Agent` and `If-Modified-Since` so unchanged list not downloaded again. Nothing about you, your tabs or sites you open is sent: NovaFox decides what to block locally. Switch: «Обновлять списки фильтров» in Settings → Security; when off, lists built into NovaFox used (they update with NovaFox). Ad blocking itself («Блокировать рекламу») sends nothing.
- **Replies to "Report a problem"**: only if you sent a message, every 20 minutes for a month, using that message's random reply key, not linked to browser or statistics.

**Sent only when you act:**
- **"Report a problem"** — your text, optionally log and files. If WARP on, failed to install or was switched on in last three days, log also includes its WARP lines (same as "Copy WARP log", without page URLs and personal, failed site connections through tunnel only counted, not named). Location and camera data stripped from photos/videos before sending.
- **Install WebView2** (Windows) — if missing, NovaFox asks, installs it, and after "Yes" downloads installer from Microsoft (`go.microsoft.com`) and runs it. If fails, offers full installer (~290 MB, also from `go.microsoft.com`), downloads only after second "Yes"; error lines from Microsoft installer log (`MicrosoftEdgeUpdate.log`) copied to `novafox.log` and go to developer with report that NovaFox couldn't start.
- **Page translation** — page text goes to Google Translate (`translate.googleapis.com`) when you click Translate (文A button or "Translate page" in right-click menu) or enable auto-translate for a language. Page language detected locally, nothing sent. [Google Privacy](https://policies.google.com/privacy).
- **Image search** — paste via Ctrl+V in Ctrl+K panel creates local preview. Only on Enter or Send does NovaFox submit re-encoded JPEG and search text to Google AI Mode in same panel. Never goes to assistant server. Image removable before sending.
- **Address-bar search** — to chosen search engine (DuckDuckGo default). While "Double search" on, query also goes to Google AI Mode in side panel.
- **Sites you open** — as in any browser.
- **AI assistant** — to assistant server (`novafox-agent.novafox-browser.workers.dev`, Cloudflare Workers), which asks [Groq](https://groq.com/privacy-policy/) model or Cloudflare's own Workers AI model ([privacy](https://www.cloudflare.com/privacypolicy/)), depending on which free limit isn't exhausted.
  - When: only when you ask it to do something in line below Google's answer in AI panel (✨, Ctrl+K, new-tab "Помощник" button, "Ask AI" in address bar) or in Settings → Assistant. Per question — up to three requests: model may ask for tab list or other settings. Question or request, NovaFox decides offline: browser requests ("open…", "close tabs…", "make dark theme") go to helper, questions ("what is…", "weather in…") never reach its server and go straight to Google AI Mode in same panel, as if typed there. Never in incognito windows; up to three requests per question.
  - What: question text (up to 300 chars) and up to four previous Q&A of this chat; a few NovaFox settings matching question (title, options, current value); what's open now ("a site", "new tab", "settings") and how many tabs in window. If model asks (e.g. "close YouTube tabs") — titles of this window's tabs (up to 80 chars) and their sites (`youtube.com`), not full addresses. No page addresses, history, bookmarks, page contents or profile data in request. Request goes same path as tabs: direct or through WARP/custom proxy.
  - Helper server stores nothing and doesn't log questions; keeps in memory only how many questions came from your IP in last minute (at most 20). Model key lives on server, not in browser; server code is `server/helper-ai`.
  - Switch: «ИИ в помощнике» in Settings → Search and AI; when off, helper answers itself, offline, about settings only.
- **New tab tiles** — each tile's icon (`/favicon.ico`) requested from that site while new tab open: sites from your history and those you pinned or added with + tile. Removed/unpinned tile's icon no longer requested.
- **WARP proxy** (shield button in toolbar) — only after you press "Enable WARP" and accept Cloudflare terms:
  - Once, NovaFox downloads [usque](https://github.com/Diniboy1123/usque) 4.2.1 (open WARP client, MIT) from GitHub, checks SHA-256 and registers free WARP account with Cloudflare (`api.cloudflareclient.com`); account keys stay in your profile (`warp/config.json`).
  - For DPI bypass without zapret, also downloads [ByeDPI/ciadpi](https://github.com/hufrea/byedpi) 0.17.3 (MIT), checks SHA-256, runs only while WARP on; listens on `127.0.0.1` and sends nothing by itself. [License](LICENSES/byedpi.txt). If GitHub not reachable directly, same request retried through ciadpi or NovaFox's relay on `127.0.0.1` (same addresses, only packets cut differently). Before registering, NovaFox opens `https://api.cloudflareclient.com/` directly and through each bypass method at once (empty request with nothing about you) and registers through whichever answered.
  - Each time WARP switched on, NovaFox opens several TLS connections at once to Cloudflare's WARP address (`162.159.198.2`) with different server names (`www.google.com`, `github.com` etc.), only start of handshake with nothing about you, and connects tunnel with name Cloudflare answered, because some providers block WARP's own name; name that worked remembered in profile (`warp/tunnel`).
  - Each time WARP connects, NovaFox downloads 256 KB from `speed.cloudflare.com` through tunnel to check data really flows; if not — tries another DPI bypass method.
  - "Copy WARP log" in shield popup only puts WARP lines of log (scrubbed like report) on clipboard.
  - While proxy on, all traffic of tabs and AI panel except local network goes through Cloudflare WARP: sites see Cloudflare address, Cloudflare sees which sites you connect to ([terms](https://www.cloudflare.com/application/terms/), [privacy](https://www.cloudflare.com/application/privacypolicy/)).
  - Instead of WARP can choose custom proxy ("Settings → WARP and proxy"): then tab traffic goes through your server, nothing to Cloudflare.
  - Sites from "Settings → WARP and proxy → Direct sites" bypass WARP/proxy: they and their DNS see your real IP and system resolver; your choice for sites that don't work through VPN.
  - Turned off — usque stopped, nothing to Cloudflare in background; tabs then connect directly, still through NovaFox's own relay on `127.0.0.1` (so button works without restart), which sends nothing anywhere by itself.

**Chrome extensions:** open Chrome Web Store from Settings. Clicking Install in NovaFox downloads signed package from Google before showing installation dialog. Google receives your IP, extension ID and engine version. NovaFox keeps installed files in its profile. Extensions run in tab profile and can access pages, extension storage and network within their permissions. Disable/remove in Settings → Extensions.

**Firefox extensions:** open Firefox add-ons site (`addons.mozilla.org`) from Settings. Only when you click Install in NovaFox on extension page does NovaFox make two requests to Mozilla: asks store API (`addons.mozilla.org/api/v5/addons/addon/…`) for address and SHA-256 of current version's file, then downloads that `.xpi` from `addons.mozilla.org` and checks against hash. Mozilla receives your IP, extension name from page address, and NovaFox version (in `User-Agent`). Download finishes before installation dialog; NovaFox keeps extension files in its profile. NovaFox doesn't check Mozilla for extension updates itself and removes package's own update address (`update_url`). Extension code runs like Chrome extension: in tab profile, with access to pages, its own storage and network within its permissions. Disable/remove in Settings → Extensions.

**Engine:** pages rendered by Microsoft Edge WebView2 on Windows and WebKitGTK on Linux. SmartScreen URL and file checks disabled in engine. What WebView2 itself sends to Microsoft governed by Windows diagnostic data settings and [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement).

**Server storage:** statistics kept only as counters per day, version and OS (plus 10-minute slots for last 48 hours). IP addresses not written to disk; held briefly in memory for rate limiting only. Reports and messages kept 90 days, at most 2000; attached files share 2 GB quota, oldest deleted first. Server code public: [`server/stats.py`](server/stats.py).

Questions — in [Issues](https://github.com/NovaFoxDev/NovaFox/issues).

---

## Code Signing

`NovaFox-windows-x64.exe` not yet signed with a certificate, so Windows shows "Unknown publisher". That the file is the exact one built by GitHub Actions from this repository is verified via `SHA256SUMS.txt` of the release — done by both `install.ps1` and built-in updater. Signing pipeline ready ([`release.yml`](.github/workflows/release.yml), [`packaging/signpath`](packaging/signpath)) and will be enabled when project obtains a certificate.

---

## Memory

NovaFox doesn't write its own engine: pages rendered by system WebView. On Windows it's WebView2, same Chromium as Edge. So an open active heavy tab weighs roughly same as in Chrome. Savings come from elsewhere:

| Source | Savings |
|--------|---------|
| UI, tabs and AI panel in one WebView2 environment, each in own profile | one set of engine helper processes (browser, GPU, network, storage) instead of 2–3 — each extra costs 45–100 MB |
| One process per site | tabs of same site and all window UIs share one process: minus ~20 MB per extra window and 10–20 MB per extra tab of same site |
| Sleeping tabs | inactive tab — 0 MB |
| Lazy session restore | at start only active tab loads |
| Background tab memory saver | invisible page gives back almost all memory (GitHub in background — 9 MB instead of 74), return is smooth |
| Extensions only on demand | without them engine doesn't keep extension background pages |

Measurements 30.12.2026: Windows 11, WebView2 159, clean profile, debug build (release `novafox.exe` is a couple MB smaller; engine same). Private working set of all browser processes (`novafox.exe` and its `msedgewebview2.exe`), like "Memory" column in Task Manager. Live site pages vary ±25 MB run to run, so for sites — average of several runs:

| Scenario | Before | After |
|----------|--------|-------|
| New tab, no pages | 167 MB, 16 processes | 122 MB, 9 processes |
| Five sites (Wikipedia, GitHub, MDN, Habr, Stack Overflow) | ≈ 505 MB | ≈ 435 MB |
| Five Wikipedia articles | 7 page processes | 3 page processes, 40 MB less |

---

## WARP by Button

"Settings → WARP and proxy" enables/disables proxy for all tabs and AI panel — free Cloudflare WARP by default. Sites see Cloudflare address, not yours; Google AI Mode works where unavailable. Other programs on computer go direct. Hide shield completely — "Settings → Layout → Proxy button".

Same place selects: **Cloudflare WARP** (nothing to enter) or **Custom proxy** — SOCKS5/HTTP no auth, e.g. your `usque socks -b 127.0.0.1 -p 18080` → `socks5://127.0.0.1:18080`; first time NovaFox restarts once. There also **IPv6 through WARP**: off by default — WARP often drops IPv6 packets, connection to site's IPv6 hangs until timeout; without IPv6 inside tunnel (`usque -S`, DNS Quad9 over IPv4) sites open via IPv4 immediately.

On "Install and enable" in WARP section NovaFox downloads [usque](https://github.com/Diniboy1123/usque) (open WARP client via MASQUE, MIT) pinned 4.2.1 from GitHub, verifies SHA-256, registers free WARP account and restarts once — tabs preserved. Also downloads [ByeDPI/ciadpi](https://github.com/hufrea/byedpi) 0.17.3 (MIT) — user-space DPI bypass without root; its SHA-256 also pinned. Thereafter button works instantly. Right-click shield — what's happening with proxy.

How it works (`src/net/`): WebView2 proxy is a launch argument, shared for all webviews of a profile, can't be changed on the fly. So when WARP installed, engine from start goes through NovaFox's own SOCKS5 relay on `127.0.0.1`, and button toggles relay: direct or into WARP. `usque` runs only while proxy on (listens random port with random password and dies with NovaFox); turned off — process stopped. On toggle open connections torn down so none stays on old path. Relay allows only same-user programs: another user can't reach WARP through it. Hostnames resolved inside WARP. Doesn't connect — pages don't open at all, not bypassed (shield turns red). QUIC (UDP 443) fails — NovaFox tries HTTP/2 (TCP 443). HTTP/2 can go through local DPI relay: `cloudflareaccess.com` replaced with WARP endpoint, ciadpi does fake/split; helps where DPI cuts WARP itself. "Connected" not yet "works": after connect NovaFox downloads 256 KB from `speed.cloudflare.com` through tunnel, and if stream breaks (DPI passed handshake but cuts data), restarts ciadpi with next strategy (fake TTL, md5sig, disorder…); working one remembered in `warp/dpi-strategy`. If no path fits, next round starts rarer — down to once a minute, so hard block doesn't hammer Cloudflare or spam log. With "IPv6 through WARP" on and failed WARP check, WARP goes IPv4 this round. GitHub downloads and registration without zapret also queued: direct, through ciadpi, through relay's TLS-split. Right-click shield → "Copy WARP log" — lines about WARP and DPI relay (no page URLs) to clipboard, to send to dev. Disable bypass for test: `NOVAFOX_DPI=off`. Sites that don't work over VPN can be added to "Settings → WARP and proxy → Direct sites": they and subdomains bypass proxy, with system DNS; site sees your real IP. Local network (`localhost`, `192.168.*`, `10.*`, `*.local`) always direct. YouTube from WARP addresses sometimes refuses video (403) — YouTube limitation.

For testing, custom proxy can be set for one launch, bypassing settings: `NOVAFOX_PROXY=socks5://127.0.0.1:18080`. Self-built NovaFox on profile already opened by installed beta, launch with

---

## Building from Source

Requires Rust and Visual Studio Build Tools (Windows):

```powershell
git clone https://github.com/NovaFoxDev/NovaFox.git
cd NovaFox
cargo run          # debug build
cargo build --release
```

On Linux: `cargo build --release` (needs WebKitGTK 4.1 dev packages).

---

## License

MIT License — see [LICENSE](LICENSE). Dependency licenses reviewed separately.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md).

All work happens through [Issues](https://github.com/NovaFoxDev/NovaFox/issues) — they're public. Main branch is beta: every commit passing CI goes to beta testers in ~25 minutes. Stable release (version in `Cargo.toml`, section in `CHANGELOG.md`, tag `vX.Y.Z`) — only by owner decision. Tags not set by contributors.

---

## Security

Found a vulnerability? Don't open a public issue — see [SECURITY.md](SECURITY.md#found-a-vulnerability).

---

## Screenshots

| Welcome | New Tab |
|---------|---------|
| ![Welcome](assets/screenshots/welcome.png) | ![Welcome Look](assets/screenshots/welcome-look.png) |

---

*NovaFox — A new way to explore the internet.*