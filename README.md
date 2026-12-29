<p align="center">
  <img src="NovaFox-Brand/Logo/logo-symbol.svg" width="96" height="96" alt="NovaFox logo">
</p>

<h1 align="center">NovaFox Browser</h1>

<p align="center"><b>Browse further.</b></p>

<p align="center">
  A modern cross-platform web browser built with Rust and native web technologies.<br>
  Dark Premium + Neon Purple theme · DuckDuckGo default search · Privacy-focused.
</p>

<p align="center">
  <a href="https://github.com/NovaFoxDev/NovaFox/releases/latest/download/NovaFox-windows-x64.exe"><b>Windows</b></a> ·
  <a href="https://github.com/NovaFoxDev/NovaFox/releases/latest">All files</a>
</p>

<p align="center">
  <a href="PRIVACY.md">Privacy</a> ·
  <a href="LICENSE">MIT</a>
</p>

## What it is

NovaFox is a lightweight desktop browser on Rust:

- **Native WebView engine** — WebView2 on Windows, WebKitGTK on Linux
- **DuckDuckGo** default search, with Google, Yandex, Bing and others available
- **AI panel** (`Ctrl+K`) — Google AI Mode in a side panel
- **Ad blocking** — Brave `adblock` engine with EasyList and RuAdList
- **Tab sleeping** — inactive tabs unload to save memory
- **Page translation** — via Google Translate
- **Extensions** — Chrome and Firefox extensions on Windows
- **Passwords** — local encrypted manager with generator
- **WARP proxy** — optional Cloudflare WARP tunneling
- **Dark theme** — `#080610` background, `#171026` surface, `#8B5CF6` primary, `#C084FC` accent

## Brand

Brand assets live in [`NovaFox-Brand/`](NovaFox-Brand/):

```
NovaFox-Brand/
├── Logo/              logo-symbol.svg, logo-wordmark.svg, logo-horizontal.svg, logo-monochrome.svg
├── Icons/             app-icon.svg, favicon.svg, tray-icon.svg
├── Branding/          colors.md, typography.md, guidelines.md
└── Social/            github-banner.png, readme-banner.png (placeholders)
```

## Installation (Windows)

Download [`NovaFox-windows-x64.exe`](https://github.com/NovaFoxDev/NovaFox/releases/latest/download/NovaFox-windows-x64.exe) and run it. No administrator rights required. WebView2 Runtime is needed (already present on Windows 10/11).

One-liner install:

```powershell
irm https://raw.githubusercontent.com/NovaFoxDev/NovaFox/main/install.ps1 | iex
```

## Building from source

Requires Rust and Visual Studio Build Tools (Windows):

```powershell
git clone https://github.com/NovaFoxDev/NovaFox.git
cd NovaFox
cargo run          # debug build
cargo build --release
```

## License

MIT License — see [LICENSE](LICENSE). Dependency licenses are reviewed separately.
