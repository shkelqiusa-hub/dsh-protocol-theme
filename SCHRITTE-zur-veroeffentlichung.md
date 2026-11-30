# So kommt das Theme in den DSH-Markt

Stand 30.11.2026, 20:20. Recherchiert aus der offiziellen Anleitung des Marktes: <https://github.com/awesome-dsh-plugin/awesome-dsh-plugin> (Datei `contributing.md`).

## Kurzantwort auf deine Frage

**Ja, ein GitHub-Repository musst du anlegen.** Der Markt nimmt nur Einträge an, die auf ein GitHub-Repository zeigen (`url: https://github.com/<name>/<repo>`), und die Prüfung liest dort deine `package.json`. Ohne Repository gibt es keinen Eintrag. Anlegen kann ich es nicht — das braucht dein Konto.

Was schon fertig ist: dieser Ordner enthält das komplette Repo (21 Dateien, 1,22 MB), also alles, was in GitHub hinein muss.

## Die fünf Schritte

**1. Repository anlegen (2 Minuten)**

- Auf <https://github.com> anmelden → „New repository“.
- Name: `dsh-protocol-theme`, Sichtbarkeit **Public**, sonst nichts ankreuzen.
- Anlegen.

**2. Dateien hochladen (5 Minuten)**

- Im neuen Repository: „uploading an existing file“ → den gesamten Inhalt dieses Ordners hineinziehen (nicht den Ordner selbst, sondern seinen Inhalt).
- Commit-Nachricht: `dsh-protocol-theme 1.2.0` → Commit.
- Kontrolle: `package.json` muss im Wurzelverzeichnis liegen, nicht in einem Unterordner.

**3. Topic setzen (1 Minute)**

- Im Repository rechts oben auf das Zahnrad neben „About“ → Feld „Topics“ → `dsh-plugin` eintragen → speichern.

**4. Einen Tag warten**

- Die Prüfung des Marktes akzeptiert nur Repositories, die mindestens **24 Stunden** alt sind. Vorher wird der Pull-Request automatisch abgelehnt. Das ist keine Bewertung, nur ein Filter gegen Wegwerf-Repositories.

**5. Pull-Request zum Markt stellen (10 Minuten)**

- <https://github.com/awesome-dsh-plugin/awesome-dsh-plugin> forken.
- Im Fork die Datei `data-plugins/DEINGITHUBNAME__dsh-protocol-theme.yml` aus diesem Ordner nach `data/plugins/<deinname>__dsh-protocol-theme.yml` legen — Dateiname **genau** so, wie der Link ihn ergibt (Kleinbuchstaben, doppelter Unterstrich).
- Darin `DEINGITHUBNAME` zweimal durch deinen GitHub-Namen ersetzen.
- Pull-Request gegen `awesome-dsh-plugin/awesome-dsh-plugin` öffnen, Titel z. B. `Add dsh-protocol-theme`.
- Prüfungen laufen automatisch; Fehlermeldungen nennen genau, was fehlt. Ein zweiter PR ist nicht nötig — auf demselben Zweig nachschieben reicht.

Nach dem Merge erscheint das Theme bei allen Nutzern im Markt unter „Themes & Appearance“ (im dsh-market-Plugin als eigener Tab).

## Was die Prüfung von sich aus kontrolliert

- `package.json` enthält `dsh.bundle` (haben wir) und daneben liegt `cordis.patch.yml` (liegt bei).
- Repository älter als 1 Tag.
- Dateiname passt zum Link, `category` ist gültig (`theme` ✓), `description.en` ist eine Zeile.
- Keine Platzhalter: echte, lauffähige Dateien (unsere 21 Dateien, inklusive `lib/client.js`).

## Freiwillig, aber empfohlen

**npm-Veröffentlichung** — bringt Downloadzahlen im Markt, ist aber nicht nötig, damit der Eintrag erscheint. Der Name `dsh-protocol-theme` ist auf npm **noch frei** (geprüft am 30.11.2026, `npm view` antwortet 404).

1. `npm login` (Konto nötig, Zwei-Faktor-Code).
2. Im Repo-Ordner: `npm publish`.
3. Danach `docs.npmjs.com/package/dsh-protocol-theme` prüfen: Wichtig ist, dass `dist-tags.latest` die 1.2.0 zeigt **und** der Tarball herunterladbar ist. Erst dann gilt das Paket als installierbar — die Meldung von `npm publish` allein reicht nicht.
4. Für die Verknüpfung mit dem Markt muss das Feld `repository` in `package.json` auf dein GitHub-Repository zeigen. Das fehlt aktuell noch; ich kann es eintragen, sobald die Adresse feststeht. Ohne diese Verknüpfung erscheint das Paket nicht mit Downloadzahl, sonst ändert sich nichts.

**Screenshots** — `screenshots.json` liegt bei und verweist auf `assets/screenshot-startseite.png`; der Markt zeigt das Bild dann in der Detailansicht.

## Was du vorher noch entscheiden solltest

- **Die Welle ist deine Datei.** `src/wave-animiert.svg` steckt im Paket und wird mit veröffentlicht. Wenn du das nicht willst, muss sie vorher durch ein eigenes Bild ersetzt werden (oder der Hinweis im README angepasst werden).
- **Lizenz:** Das Paket ist ein Fork mit MIT-Lizenz von Axi. Copyright-Hinweis und Lizenztext müssen so bleiben; das Feld `author` in `package.json` nennt das schon.

## Was ich danach noch tun kann

- Sobald die Repository-Adresse steht: `repository`-Feld in `package.json`, `market-eintrag.json` (Index-Fassung) und die YAML-Vorlage mit der richtigen Adresse füllen, neu packen, ZIP erneuern.
- Nach deinem Pull-Request: PR-Link prüfen, Prüfausgaben lesen, Änderungen nachschieben.