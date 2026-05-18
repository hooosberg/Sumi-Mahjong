<p align="center">
  <img src="icons/app-icon-rounded-512.png" alt="Sumi Mahjong" width="128" height="128">
</p>

<h1 align="center">Sumi Mahjong · 禅艺麻将</h1>

<p align="center">
  <strong>Ink tile matching. No ads. Buy once.</strong>
  <br>
  Hand-tuned sumi mahjong tiles · offline solitaire · optional theme unlocks · 100% on-device
  <br>
  <a href="https://hooosberg.github.io/Sumi-Mahjong/">Official Website</a>
</p>

<p align="center">
  English · 简体中文 · 繁體中文 · 日本語 · 한국어 · Deutsch · Español · Français · Italiano · Português · Русский · العربية
</p>

<p align="center">
  <img src="https://img.shields.io/badge/platform-iOS%2017+-444.svg" alt="iOS 17+">
  <img src="https://img.shields.io/badge/device-iPhone-555.svg" alt="iPhone">
  <img src="https://img.shields.io/badge/status-Coming%20Soon-orange.svg" alt="Coming Soon">
  <br>
  <img src="https://img.shields.io/badge/UI%20languages-12-43a047.svg" alt="12 UI languages">
  <img src="https://img.shields.io/badge/privacy-Data%20Not%20Collected-2e7d32.svg" alt="Data Not Collected">
  <img src="https://img.shields.io/badge/ads-none-2e7d32.svg" alt="No ads">
</p>

<p align="center">
  <a href="https://hooosberg.github.io/Sumi-Mahjong/">
    <img src="posters/en/01.webp" alt="Sumi Mahjong gameplay poster" width="300">
    <img src="posters/en/03.webp" alt="Sumi Mahjong theme poster" width="300">
  </a>
</p>

> A quiet iPhone tile-matching game with hand-tuned sumi ink mahjong tiles, no ad SDK, no account, and no third-party tracking.

**Sumi Mahjong (禅艺麻将)** is a Mahjong Solitaire / tile-match game for people who want a clean board, clear rules, and no pressure mechanics. Tap two matching tiles that can be connected by a path with no more than two turns. Clear the board. Start another round when you want.

The app is intentionally small in the places modern mobile games often get loud: no splash ad, no login, no daily energy, no league ladder, no forced subscription. The free Ink Wash theme is complete; Dunhuang and future themes can be unlocked as optional art packs.

---

## Design philosophy

- **Just the board** — no streak system, no social graph, no daily chores, no leaderboard pulling attention away from the puzzle.
- **Art before gimmicks** — the 144-tile set is hand-tuned so the brush strokes and colors feel like one coherent sumi collection.
- **Rules stay stable** — matching uses the classic two-turn connection rule; gameplay is not rebalanced into a different product after launch.
- **Local first** — saves, best times, settings, and unlock state stay on device. There is no app server.

---

## Features

- **144 hand-tuned sumi mahjong tiles** — each tile set is color-graded by hand instead of assembled from generic icon packs.
- **Classic tile-match solitaire** — match identical tiles when a path with no more than two turns connects them.
- **Offline play** — the app works without an account and makes no network request during normal play.
- **No ad SDK** — no AdMob, Unity Ads, AppLovin, interstitials, or watch-an-ad-to-continue flow.
- **Theme unlocks** — Ink Wash is free; Dunhuang and future themes are optional unlocks. A $2.99 all-theme purchase unlocks current and future themes.
- **Simple assistance** — undo, hint, and shuffle are available without turning the game into a reward loop.
- **Twelve UI languages** — Arabic, German, English, Spanish, French, Italian, Japanese, Korean, Brazilian Portuguese, Russian, Simplified Chinese, and Traditional Chinese.

---

## Privacy at a glance

| | |
|---|---|
| Personal info | None collected |
| Analytics SDKs | None |
| Third-party trackers | None |
| Advertising SDKs | None |
| Network requests | None during normal play; StoreKit uses Apple's purchase system when you buy an unlock |
| Account system | None |
| Storage | App sandbox only |
| Apple privacy label | **Data Not Collected** |

Full text: [Privacy Policy](https://hooosberg.github.io/Sumi-Mahjong/privacy.html) · [Terms of Service](https://hooosberg.github.io/Sumi-Mahjong/terms.html)

---

## Repository layout

```
.
├── index.html              landing page (GitHub Pages)
├── privacy.html            privacy policy (English, authoritative)
├── terms.html              terms of service (English, authoritative)
├── i18n.js                 site-side i18n + language picker
├── styles.css              site styles
├── icons/                  app icons and rounded web icons
└── posters/
    ├── ar/                 Arabic web posters
    ├── de/                 German web posters
    ├── en/                 English web posters
    ├── es/                 Spanish web posters
    ├── fr/                 French web posters
    ├── it/                 Italian web posters
    ├── ja/                 Japanese web posters
    ├── ko/                 Korean web posters
    ├── pt-BR/              Brazilian Portuguese web posters
    ├── ru/                 Russian web posters
    ├── zh-Hans/            Simplified Chinese web posters
    └── zh-Hant/            Traditional Chinese web posters
```

This repository hosts the public website, posters, icons, and policy text. The iOS source lives in the private product workspace.

---

## App Store assets

The App Store screenshot renderer follows the same workflow used by the Drowsebook release assets: staged raw simulator screenshots are wrapped in a branded 1320 × 2868 canvas with localized top copy.

From the project root:

```bash
cd local/iphone
swift tools/render_app_store_screenshots.swift
```

Default output renders Simplified Chinese into `resources/app-store-creatives/final/zh-Hans/6.9/`. Pass a locale code such as `en-US` to render one locale, or `--all` after localized screenshots are ready.

---

## Tech notes

Built in Swift 5 / SwiftUI / SwiftData on iOS 17+. StoreKit 2 handles optional non-consumable unlocks and support subscriptions directly through Apple. The game uses local persistence for board state, best times, settings, sound preferences, and theme selection.

There is no server, no analytics pipeline, and no advertising dependency.

---

## Sibling projects

Built by [hooosberg](https://github.com/hooosberg):

- [Drowsebook](https://hooosberg.github.io/DrowseBook/) — local reading and bedtime listening
- [Rushi 如是](https://hooosberg.github.io/Rushi/) — Diamond Sutra & Heart Sutra, mala beads, meditation soundscapes
- [Packpour](https://hooosberg.github.io/Packpour/) — App Store Connect locale filler
- [GlotShot](https://hooosberg.github.io/GlotShot/) — App Store preview images

---

## Developer

**hooosberg**

Email: [zikedece@proton.me](mailto:zikedece@proton.me)

GitHub: [https://github.com/hooosberg/Sumi-Mahjong](https://github.com/hooosberg/Sumi-Mahjong)

Issues: [hooosberg/Sumi-Mahjong/issues](https://github.com/hooosberg/Sumi-Mahjong/issues)

---

<p align="center">
  <i>Ink tile matching. No ads. Buy once.<br>禅艺麻将</i>
</p>
