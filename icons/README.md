# 落地页所需图标清单

最少要放这些（命名严格一致，HTML 写死了）：

| 文件名 | 尺寸 | 用途 |
|---|---|---|
| `app-icon-32.png` | 32×32 | favicon |
| `app-icon-64.png` | 64×64 | nav bar |
| `app-icon-96.png` | 96×96 | footer |
| `app-icon-180.png` | 180×180 | apple-touch-icon + hero |
| `app-icon-rounded-180.png` | 180×180 圆角 | 404 页 |
| `app-icon-rounded-512.png` | 512×512 圆角 | OG image fallback |
| `app-icon-1024.png` | 1024×1024 无透明 | schema.org JSON-LD + App Store |

## 一键生成

把 1024×1024 源图放进来，回到上架助手根目录跑：

```bash
./scripts/icon_resize.sh \
  templates/landing-page/icons/AppIcon-source-1024.png \
  templates/landing-page/icons/
```

`icon_resize.sh` 默认输出 `AppIcon-{size}.png`。落地页用的是 `app-icon-{size}.png` 格式（小写 + 横杠），要么改脚本，要么手动 rename：

```bash
cd templates/landing-page/icons
for s in 32 64 96 180 1024; do
  cp AppIcon-${s}.png app-icon-${s}.png
done
```

圆角版本（`app-icon-rounded-180.png`、`app-icon-rounded-512.png`）需要手动在 Figma / Preview 加圆角导出。
