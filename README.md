# instagram-highlight-covers

Generate matching Instagram **highlight cover icons** and **intro stories** from one list, in code. Each group gets:

- `<id>-cover.png`: a 1080×1920 image with the icon centred in the circle Instagram crops to;
- `<id>-intro.png`: the first story of the highlight, listing the reels inside it.

| Cover | Intro story |
|---|---|
| ![](examples/start-cover.png) | ![](examples/start-intro.png) |

## Use

```sh
npm ci && npx playwright install chromium
node make.mjs        # → out/*.png
```

Edit `GROUPS` in `make.mjs` to set each group's name, icon, one-line blurb and reel titles. Icons are inline [Lucide](https://lucide.dev) paths (ISC license): `compass`, `sparkles`, `plug`, `bot`, `shield-check`, `layout-dashboard`. Paste any other Lucide icon's inner SVG into `ICONS`. The colours are set in `svg()` and `base`.

## Applying them

Instagram only lets you set highlight covers in the phone app, not on the web. Save the PNGs to your camera roll, then press and hold a highlight → **Edit highlight** → **Edit cover** → pick the image. Create the highlight you want shown first last, because the newest highlight appears first.

## License

MIT. The font is Inter (SIL Open Font License).
