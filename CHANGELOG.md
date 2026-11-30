# Changelog

## 1.2.1 – 30 Nov 2026

- The start-page screenshot is cropped to the theme area: no sidebar, no workspace or session names.

## 1.2.0 – 30 Nov 2026

Baseline: version 1.1.1 by Axi (MIT). Every figure below was measured in the running window; pixel values refer to the screen.

### Composer and card
- The card reserves space at the top for the prompt row (`padding-top: 38px`); the row is positioned absolutely and no longer covers the placeholder text.
- In narrow windows (content width below 1240 px) the row may need two lines; the reserve rises to 72 px there.
- The card is opaque (`rgba(19, 20, 24, 0.94)`); chat text no longer shines through. Measured card surface: R 19 / G 20 / B 24.

### Menus
- The theme's three menu surfaces now use `rgba(20, 22, 27, 0.98)`: `--dsw-menu-surface-fill`, `--dsw-specific-menu`, `--dsw-alias-menu-group-header-fill`.
- Check on the menu under the plus button: spread across the surface band 0.59 (text used to shine through).

### Background wave
- The wave is now the SVG supplied by the user, `src/wave-animiert.svg` (60,300 bytes, 90 SMIL animations, 36 s cycle, `viewBox 0 0 1600 1000`), embedded as a background image.
- The theme's earlier CSS motion is gone; `scripts/wave.mjs` is no longer used.
- Measurement over 5 s: chat mean 4.555 / max 274; start screen mean 31.546 / max 445; sidebar control 0.098.

### Start screen
- New switch "Hide the dolphin on the start page" (`localStorage` key `dsh-protocol-theme.hideWhale`). It sets `data-dsh-protocol-whale="off"` on `body`; the rule hides `[data-home-whale]`.
- Verified: computed `display: none`, box 0 × 0.

### Build tooling
- `scripts/build.mjs` works on Windows (previously `Cannot find module 'C:\C:\…'` because `URL.pathname` was used); now `fileURLToPath`.

### Documentation
- `README.md` rewritten in English, German version kept as `README.de.md`: requirements, installation for any profile, settings, prompt-bar contract, stability table, test scope.
- `CHANGELOG.md` added, German version as `CHANGELOG.de.md`.

## 1.1.1 – baseline (Axi)
- Calm dark theme with a silk wave, hairlines, Inter, a glass composer, two depth variants and a bilingual UI. Taken over unchanged.