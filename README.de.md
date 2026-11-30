# dsh-protocol-theme

Ein ruhiges Dark-Theme für **DeepSeek Harness 0.2.x**: Seidenwelle mit eigener Animation, Haarlinien, Inter-Schrift, deckendes Eingabefeld und gestaltete Präfix-Knöpfe. DSH-Grau und DeepSeek-Blau bleiben erhalten.

![Startbildschirm](assets/screenshot-startseite.png)

Diese Fassung ist ein **Fork der Version 1.1.1 von Axi** (MIT). Was sich geändert hat, steht in [CHANGELOG.md](CHANGELOG.md).

## Voraussetzungen

- DeepSeek Harness **0.2.2 oder neuer** (getestet mit 0.2.2-rc.5)
- **Dunkelmodus**: unter Einstellungen → Allgemein → Darstellung „Dunkel“. Im Hellmodus tut das Theme nichts.
- Kein Netzwerk: Das Theme lädt nichts nach; Inter ist eingebettet (SIL OFL 1.1, `assets/Inter-OFL.txt`).

## Installieren

1. Die Datei `dsh-protocol-theme-1.2.0.tgz` an einen festen Ort legen (der Pfad bleibt in der Profilkonfiguration stehen).
2. Installieren, `desktop` ist der Profilname:

   ```
   dsh plugin --profile desktop add "C:\Pfad\zu\dsh-protocol-theme-1.2.0.tgz"
   ```

3. DeepSeek Harness neu starten → Einstellungen → **Protocol-Theme**.

**Aktualisieren:** erst `dsh plugin --profile desktop remove dsh-protocol-theme`, dann die neue Datei hinzufügen. Ein erneutes `add` derselben Version lehnt der Paketmanager ab.

**Entfernen:** `dsh plugin --profile desktop remove dsh-protocol-theme`

## Einstellungen

| Schalter | Wirkung |
| --- | --- |
| **Protocol-Theme aktivieren** | Aus = sofort das Original-Aussehen, ohne Deinstallation. |
| **Farbtiefe** | „Original-Grau“ behält die DSH-Hintergründe exakt; „Protocol-Schwarz“ vertieft sie. |
| **Delfin auf der Startseite ausblenden** | Blendet `[data-home-whale]` aus (DSH-eigenes Element, kein Plugin). |

Alle drei wirken nur bei aktivem Theme und im Dunkelmodus.

## Präfix-Leiste anbinden

Das Theme gestaltet eine Knopfreihe über dem Eingabefeld, wenn ein Plugin sie so auszeichnet:

| Position | Attribut |
| --- | --- |
| Container der Reihe | `data-protocol-chipbar` |
| Einzelner Knopf | `data-protocol-chip` |
| Aktiver Knopf | `aria-pressed="true"` |

Ohne diese Attribute greift ein Notnagel: Container mit „praefix“, „prefix“, „chipbar“ oder „chips“ im Klassennamen, Knöpfe darin werden ebenfalls gestaltet. Sauberer ist der Attributweg.

Damit die Reihe nicht auf dem Text liegt, muss die Karte oben Platz lassen. Das Theme selbst tut das nicht — dafür ist das anbindende Plugin zuständig (Beispiel: `[data-composer-card]:has(.dsh-pp-wrap) { padding-top: 38px }`).

## Selbst bauen

```
node scripts/build.mjs     # erzeugt lib/client.js aus src/*
npm pack                   # erzeugt dsh-protocol-theme-1.2.0.tgz
```

- Farben: `src/tokens.json` (Varianten `original` und `deep`)
- Form und Regeln: `src/theme.css`
- Welle: `src/wave-animiert.svg` (wird als Base64 eingebettet)
- Oberfläche der Einstellungsseite: `src/client.template.js`

## Stabilität: woran das Theme hängt

Zwei Arten von Selektoren, unterschiedlich belastbar:

**Robust — von DSH gesetzte Datenattribute** (brechen bei einem Umbau der Oberfläche, aber nicht bei jedem Build):
`data-slot`, `data-phase`, `data-home-whale`, `data-composer-card`, `data-composer-input`, `data-composer-placeholder`, `data-conversation-content`, `data-conversation-scroll`, `data-window-drag`, `data-chat-flow-kind`, `data-message-bubble`, `data-code-block-banner`, `data-menu-material`, `data-radix-popper-content-wrapper`, `data-sidebar-workspace-header`.

**Empfindlich — Klassen-Namen von DSH** (Teilstring-Suche, z. B. `[class*="_sessionRow"]`):
`_sidebarCol`, `_root`, `_logoRow`, `_brandName`, `_newSession`, `_panelRow`, `_panelGlyph`, `_sectionLabel`, `_sessionRow`, `_projectRow`, `_footArea`, `_centerCol`, `_mainPanel`, `_body`, `_scrollBody`, `_headline`, `_titleGroup`, `_fish`, `_previewBadge`, `_workspace`, `_seat`, `WorkspaceTrigger`, `_add`, `_primary`, `_standardControls`, `_bubble`.

Diese Namen stammen aus dem CSS-Modul-Bau von DSH. Ändert DSH sie, wirken einzelne Regeln nicht mehr — das Theme sieht dann an dieser Stelle anders aus, es bricht nichts ab. Das Paket enthält **keine** Hash-Selektoren (etwa `GrGSL_card`): alles läuft über die oben genannten Teilstrings und Datenattribute.

## Farbvariablen

Von den 85 Variablennamen in `src/tokens.json` dokumentiert die DSH-Laufzeit nur 14 (u. a. `--dsw-alias-bg-base`, `--dsw-alias-bg-layer-1`, `--dsw-alias-border-l1`, `--dsw-alias-label-primary`). Die übrigen Namen wurden gegen die Oberfläche geprüft, aber nicht gegen die Deklarationen der Anwendung; unbekannte Namen wirken nicht und schaden nicht.

## Prüfumfang

Gemessen am 30.11.2026, DSH 0.2.2-rc.5, Windows 11, Bildschirm 1920 × 1080 bei 125 % Skalierung:

| Inhaltsbreite | Knopfreihe | Zeilen | Kante Reihe = Kante Platzhalter | Kartenhöhe |
| --- | --- | --- | --- | --- |
| 886 px | 336 px breit, 54 px hoch | 2 | 31 = 31 | 130 px |
| 1186 px | 336 px breit, 54 px hoch | 2 | 311 = 311 | 130 px |
| 1536 px | 580 px breit, 24 px hoch | 1 | 311 = 311 | 130 px |

Beim ersten Messen lag die Reihe bei 886 und 1186 px auf zwei Zeilen (54 px) und damit 24 px über dem Textanfang. Dafür wurde im anbindenden Plugin (nicht im Theme) die Regel `@media (max-width: 1240px) { [data-composer-card]:has(.dsh-pp-wrap) { padding-top: 72px } }` ergänzt.

Nachgemessen am 30.11.2026, 19:48, nach Neuladen:

| Inhaltsbreite | Knopfreihe | Zeilen | Kante Reihe = Kante Platzhalter | Karte | Abstand Reihe → Text |
| --- | --- | --- | --- | --- | --- |
| 746 px | 580 px breit, 24 px hoch | 1 | 49 = 49 | 164 px | 40 px |
| 886 px | 580 px breit, 24 px hoch | 1 | 84 = 84 | 164 px | 40 px |

Die Reihe bleibt also auch schmal einzeilig; die 72 px liegen bewusst großzügig, damit bei künftig mehr Knöpfen kein Text überdeckt wird. Der Umbruch auf zwei Zeilen aus der ersten Messung trat nach dem Einbau nicht mehr auf — warum die Reihe vorher auf 336 px begrenzt war, ist nicht geklärt.

Nicht geprüft: 4K und Mehrfachmonitore, Hellmodus, Farbtiefe „Original-Grau“ in allen drei Breiten, Laufzeitkosten der SVG-Animation.

## Lizenz

MIT — Original: Copyright (c) 2026 Axi. Änderungen dieser Fassung siehe `CHANGELOG.md`. Lizenztext unverändert in `LICENSE`; beim Weitergeben müssen Copyright-Hinweis und Lizenztext mitgeliefert werden.