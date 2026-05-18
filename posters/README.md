# Posters and App Store screenshots

The landing page shows eight web posters below the hero. They are static assets and switch automatically with the selected site language.

The checked-in website posters are downscaled WebP web copies. Keep full-size App Store PNG originals in `resources/app-store-creatives/final/` inside the local project workspace.

## Web poster directories

```text
posters/
├── ar/       01.webp ... 08.webp
├── de/       01.webp ... 08.webp
├── en/       01.webp ... 08.webp
├── es/       01.webp ... 08.webp
├── fr/       01.webp ... 08.webp
├── it/       01.webp ... 08.webp
├── ja/       01.webp ... 08.webp
├── ko/       01.webp ... 08.webp
├── pt-BR/    01.webp ... 08.webp
├── ru/       01.webp ... 08.webp
├── zh-Hans/  01.webp ... 08.webp
└── zh-Hant/  01.webp ... 08.webp
```

Filenames are fixed as `01.webp` through `08.webp`; `i18n.js` reads those names directly.

## App Store screenshot workflow

Sumi reuses the Drowsebook-style Swift renderer for App Store screenshots. It wraps raw simulator screenshots in a branded 1320 x 2868 canvas with localized top copy.

Raw input is staged in Chinese and English:

```text
resources/app-store-creatives/raw/zh-Hans/6.9/
resources/app-store-creatives/raw/en-US/6.9/
```

Each raw directory must contain:

```text
├── 01-main-menu.png
├── 02-ink-wash-gameplay.png
├── 03-dunhuang-gameplay.png
├── 04-constellation-gameplay.png
├── 05-theme-gallery.png
├── 06-how-to-play.png
├── 07-game-setup.png
└── 08-quiet-launch.png
```

Chinese App Store screenshots use the Chinese raw captures. English uses the English raw captures. All other App Store languages reuse the English raw captures while localizing the poster copy.

Render all 12 configured App Store locales with:

```bash
cd local/iphone
swift tools/render_app_store_screenshots.swift --all
```

Output:

```text
resources/app-store-creatives/final/<asc-locale>/6.9/
├── 01-main-menu.png
├── 02-ink-wash-gameplay.png
├── 03-dunhuang-gameplay.png
├── 04-constellation-gameplay.png
├── 05-theme-gallery.png
├── 06-how-to-play.png
├── 07-game-setup.png
└── 08-quiet-launch.png
```
