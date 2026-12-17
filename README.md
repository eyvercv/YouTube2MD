<p align="center">
  <img src="./.github/banner-en.png" alt="YouTube2MD" width="100%">
</p>

<p align="center">
  <b>Your videos and reels, ready for your RAG.</b><br>
  <i>YouTube, Instagram, TikTok and Facebook to Markdown, CSV or Excel, processed entirely on your machine.</i><br>
  <sub>Version 1.1.1 · <a href="https://github.com/eyvercv/YouTube2MD/releases/latest">Download</a></sub>
</p>

<p align="center">
  <a href="#what-it-does">What it does</a> ·
  <a href="#brand">Brand</a> ·
  <a href="#tech-stack">Tech stack</a> ·
  <a href="#install">Install</a>
</p>

<p align="center"><sub>English · <a href="README-ES.md">Español</a> · <a href="README-ZH.md">中文</a></sub></p>

<p align="center">
  <img src="./docs/imagenes/portada.png" alt="YouTube2MD: light and dark popup" width="900">
</p>

## What it does

YouTube2MD is a Chrome extension that sorts, filters and exports posts from **YouTube, Instagram, TikTok and Facebook**. It writes clean `.md` files with YAML front matter for a local RAG (Gemma on Ollama, LM Studio, AnythingLLM or Obsidian), and it also exports to **CSV** and **Excel**. It runs entirely in your browser, with no server, account or subscription.

<p align="center">
  <img src="./docs/imagenes/pantallas.png" alt="Light popup, dark popup and settings" width="900">
</p>

### Use

- **YouTube**: on a video (`/watch?v=…`) an **Export .MD** button appears next to Like; inside a playlist (`&list=…`) there is also **Export batch .MD**. On a channel or playlist (`/@channel`, `/@channel/videos`, `/@channel/streams`, `/playlist?list=…`) **Export batch .MD** opens the panel.
- **Instagram, TikTok and Facebook**: sign in and open a profile, reels, explore, a search or your saved posts. **Sort · N** appears bottom left once the page has loaded posts; open it and use **Load** to let the extension scroll the page for you.
- **`Alt+Shift+M` shortcut** (change it in `chrome://extensions/shortcuts`): exports the open video or opens the page panel. **Right click** a YouTube video link → «Transcribe to .md»; on the page → «Export this page to .md».
- **Popup**: «This tab» with the right action for the current tab, searchable history with **Show** (opens the file's folder), an editable weekly goal and folded settings.
- **Indexes**: «Create indexes» saves one `_index.md` per author folder linking to their notes. Each transcript paragraph has a block id (`^id-N`) to cite the exact passage.
- **Export / Import** the history as JSON (imports are validated and merged; the newest date wins).
- If YouTube's transcript panel does not load, the player's captions are used.

#### The panel

- **Sort by**: newest, oldest, views, likes, comments, shares, saves, **outlier** (how many times it beats its author's median) and duration. Whatever the site does not expose (e.g. likes on YouTube) is disabled.
- **Type** (Instagram, TikTok, Facebook): video, photo or carousel. **Search** filters by text, ignoring accents and case.
- **Load**: last 25 / 50 / 100 / 200 / 1000 / a custom number, or a period (1 week, 1 month, 3 months, 6 months, 1 year, all). **Stop** cuts it short. YouTube dates are approximate («2 years ago»).
- **Export .md**: one file per post or one for the batch, with the checked posts in the chosen order; only new ones, pause and retry of failures. Instagram, TikTok and Facebook notes carry the caption and metrics; TikTok also its subtitles when present. YouTube notes carry the transcript.
- **CSV** and **Excel**: a table of the checked posts (platform, author, date, type, text, metrics, outlier, duration, link).
- **Download media** (Instagram, TikTok, Facebook): videos and photos of the checked posts into `YouTube2MD/<author>/media/`. Always to Downloads, even when the destination is another folder.
- **View on page**: a thumbnail grid in the current order and filter, with the chosen metric and the outlier; one click opens the post. **Copy links** copies the checked URLs.

Each `.md` is named `YYYY-MM-DD - Title [ID].md`. The history (`chrome.storage.local → exportedVideos`) avoids duplicates and can be viewed and cleared in the popup.

### How it works

- **YouTube**: the transcript comes from the **Show transcript** panel, opened in a hidden same-origin iframe (the internal API now requires a page token). Text is cleaned (`[Music]`, `>>`) and grouped into 150-300 word blocks cut at sentence ends. It waits 0.6-1.5 s between videos.
- **Instagram, TikTok and Facebook**: `hook.js` (page world) copies the JSON responses the page itself requests from its API, and `social.js` turns them into the shared post model through `platforms.js`. No requests of its own except TikTok subtitles. Loading = scrolling the page, as a person would.
- TikTok downloads carry `Referer: https://www.tiktok.com/` (rule in `rules.json`), which its CDN requires.
- If another extension renames downloads, `background.js` proposes the name again with `onDeterminingFilename`; every download, media included, goes through that fix.
- The local folder uses File System Access. If Chrome revokes the permission, the file is saved to Downloads and the popup offers **Authorize**.

### Limits

- Instagram, TikTok and Facebook change their APIs without notice; Facebook and TikTok follow the known shape and should be checked against a real profile. If a network does not return a value (hidden likes, saves, views in the Instagram grid), the column stays empty.
- You need to be signed in to those networks.

### Files

| File | What it does |
| --- | --- |
| `manifest.json` | permissions, per-site scripts and header rule |
| `parser.js` | pure YouTube functions: JSON, views and relative dates, WebVTT, cleanup, blocks, YAML, file name |
| `sort.js` | pure functions: post model, filter, sort, outlier, CSV and social `.md` |
| `platforms.js` | pure functions: Instagram, TikTok and Facebook responses to the shared model |
| `panel.js` | shared panel (list, load, actions, on-page view) |
| `content.js` | YouTube: route-aware buttons (SPA), video reading and panel source |
| `hook.js` | copies Instagram, TikTok and Facebook network responses (page world) |
| `social.js` | Instagram, TikTok and Facebook: collects posts, «Sort» button, scroll loader |
| `background.js` | saves (folder or Downloads), downloads media and records history |
| `offscreen.html/js` | writes to the chosen folder, builds Blobs and the Excel workbook |
| `lib/xlsx.full.min.js` | SheetJS Community Edition (Apache-2.0), see `lib/SHEETJS-LICENSE.txt` |
| `rules.json` | TikTok `Referer` for its downloads |
| `popup.html/css/js` | widgets (weekly goal, streak, library, outliers, platforms), settings and history; also the options page |
| `stats.js` | pure functions: popup figures from the history |

## Brand

<p align="center">
  <img src="./docs/imagenes/marca.png" alt="youtube2md logo on night and on snow" width="900">
</p>

<p align="center">
  <a href="./marca/manual/manual-es.pdf"><b>Brand guidelines (PDF, Spanish)</b></a> · <a href="./marca/logo">Logo files</a> · <a href="./marca/tokens.css">Tokens</a> · <a href="./marca/iconos">Icons</a>
</p>

**youtube2md** is written in lowercase, as you would type it. The symbol is a hash, the Markdown heading, with a fuchsia play inside it: the video becomes a note. It sits on a night tile, so it reads the same on light and dark pages. Rounded cards, pill buttons and one loud colour.

<p align="center">
  <img src="./docs/imagenes/paleta.png" alt="Almohadilla palette: Night #0E0E13, Panel #18181F, Fuchsia #FF3D9A, Dark fuchsia #8B0D4F, Snow #FAF7F9" width="760">
</p>

- **Palette:** Night `#0E0E13` · Panel `#18181F` · Fuchsia `#FF3D9A` · Dark fuchsia `#8B0D4F` · Snow `#FAF7F9`. Fuchsia is the only accent; it never fills a page.
- **Light:** background `#FAF7F9`, text `#0E0E13`, links and figures `#8B0D4F` (8.7:1). Primary button fuchsia with night text (5.9:1).
- **Dark:** background `#0E0E13`, text `#FAF7F9`, accent `#FF3D9A` (5.9:1). All text meets at least 4.5:1.
- **Type:** [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) (OFL), bundled in `fonts/`: headings 800, text 400 and 600.

<p align="center">
  <a href="./marca/video/youtube2md-en.mp4"><img src="./marca/video/youtube2md-en.webp" alt="Watch the video" width="900"></a>
  <br><a href="./marca/video/youtube2md-en.mp4">▶ Watch the video</a>
</p>

## Tech stack

| Layer | Choice |
| --- | --- |
| Extension | Chrome Manifest V3, plain JavaScript, no framework or build |
| Saving | Chrome downloads or File System Access (chosen folder) |
| Data | `chrome.storage.local` (history) and IndexedDB (folder handle) |
| Excel | SheetJS Community Edition (Apache-2.0), bundled in `lib/` |
| Tests | `node test.mjs`, no dependencies |

## Install

1. Download `YouTube2MD-1.1.1.zip` from [Releases](https://github.com/eyvercv/YouTube2MD/releases/latest) and unzip it (or clone this repository).
2. Open `chrome://extensions` and turn on **Developer mode**.
3. **Load unpacked** → pick the unzipped folder.
4. In the popup, **Save to Downloads** (default) saves to `Downloads/YouTube2MD/<author>/` without asking for permissions. **Another folder** saves to `<chosen>/YouTube2MD/<author>/` and creates it if missing. Chrome does not allow picking Downloads, Desktop or Documents themselves, but any folder inside them works.

Tests for the pure functions: `node test.mjs` (fixtures in `test/fixtures/`).

No keys or accounts live in this repository: the extension has no server of its own.

## Credits and license

Made by **eyvercv** ([@eyvercv](https://github.com/eyvercv)). SheetJS ships under its Apache-2.0 license (`lib/SHEETJS-LICENSE.txt`). Bricolage Grotesque ships under the SIL Open Font License (`fonts/OFL-Bricolage.txt`). Screenshots use sample data.
