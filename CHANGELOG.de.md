# Änderungen

## 1.2.0 – 30.11.2026

Ausgangsfassung: 1.1.1 von Axi (MIT). Alle Angaben unten sind am laufenden Fenster gemessen; Pixelwerte beziehen sich auf den Bildschirm.

### Eingabefeld und Karte
- Die Karte reserviert oben Platz für die Präfix-Reihe (`padding-top: 38px`); die Reihe liegt absolut und überdeckt den Platzhaltertext nicht mehr.
- Bei schmalem Fenster (Inhaltsbreite unter 1240 px) bricht die Reihe auf zwei Zeilen um; dafür steigt der Vorlauf auf 72 px.
- Die Karte ist deckend (`rgba(19, 20, 24, 0.94)`); heller Chattext scheint nicht mehr durch. Messwert Kartenfläche: R 19 / G 20 / B 24.

### Menüs
- Die drei Menüflächen des Themas stehen auf `rgba(20, 22, 27, 0.98)`: `--dsw-menu-surface-fill`, `--dsw-specific-menu`, `--dsw-alias-menu-group-header-fill`.
- Kontrolle des Menüs unter dem Plus-Knopf: Streuung im Flächenband 0,59 (vorher durchscheinende Schrift).

### Hintergrundwelle
- Die Welle ist jetzt das vom Anwender gelieferte SVG `src/wave-animiert.svg` (60.300 Byte, 90 SMIL-Animationen, 36-s-Zyklus, `viewBox 0 0 1600 1000`) als eingebettetes Hintergrundbild.
- Die frühere CSS-Bewegung des Themes ist entfallen; `scripts/wave.mjs` wird nicht mehr verwendet.
- Messung über 5 s: Chat Mittel 4,555 / Maximum 274; Startbildschirm Mittel 31,546 / Maximum 445; Kontrolle Seitenleiste 0,098.

### Startseite
- Neuer Schalter „Delfin auf der Startseite ausblenden“ (`localStorage`-Schlüssel `dsh-protocol-theme.hideWhale`). Er setzt `data-dsh-protocol-whale="off"` auf dem `body`; die Regel blendet `[data-home-whale]` aus.
- Nachweis: berechneter Stil `display: none`, Fläche 0 × 0.

### Bauwerkzeug
- `scripts/build.mjs` funktioniert unter Windows (vorher `Cannot find module 'C:\C:\…'`, weil `URL.pathname` genutzt wurde); jetzt `fileURLToPath`.

### Dokumentation
- `README.md` neu: Voraussetzungen, Installation für jedes Profil, Einstellungen, Vertrag für die Präfix-Leiste, Stabilitätstabelle, Prüfumfang.
- `CHANGELOG.md` neu.

## 1.1.1 – Ausgangsfassung (Axi)
- Ruhiges Dark-Theme mit Seidenwelle, Haarlinien, Inter-Schrift, Glas-Eingabefeld, zwei Farbtiefen, zweisprachiger Oberfläche. Unverändert übernommen.