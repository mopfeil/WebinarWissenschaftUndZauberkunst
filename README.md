# Staunen lernen – Der 28-Tage-Onlinekurs

Begleitkurs zum Buch *Wissenschaft & Zauberkunst* (Prof. Dr. Markus Pfeil).
Rein statische Web-App (HTML/CSS/JS, keine Build-Tools, kein Backend) – Prototyp v0.2.

## Hosting auf GitHub Pages

1. Neues Repository anlegen (z. B. `staunen-lernen`).
2. Alle Dateien dieses Ordners ins Repository laden (Drag & Drop unter *Add file → Upload files* genügt).
3. *Settings → Pages → Source:* „Deploy from a branch“, Branch `main`, Ordner `/ (root)`, speichern.
4. Nach 1–2 Minuten ist der Kurs erreichbar unter
   `https://<benutzername>.github.io/staunen-lernen/`

## Zugangscodes / Custom Links

- Jeder Code funktioniert im Prototyp; ein Code startet den Kurs an Tag 1 (täglich wird eine Einheit freigeschaltet).
- `VORSCHAU`, `PREVIEW` oder `DEMO` schalten alle 28 Tage sofort frei.
- **Custom Link / QR:** Ein Code kann direkt in der URL übergeben werden und wird automatisch eingelöst:
  `https://<benutzername>.github.io/staunen-lernen/?code=MEIN-CODE`
  Daraus lassen sich QR-Codes für den Verkauf generieren.
- Fortschritt, Staun-Tagebuch und Modul-Zustände liegen im `localStorage` des Browsers (pro Gerät).

## Struktur

| Datei | Inhalt |
|---|---|
| `index.html` | App-Shell |
| `css/style.css` | Design (Farbwelt des Buches: wzblue/wzgold) |
| `js/content.js` | Alle 28 Tageseinheiten (Texte, Quiz-Daten, Material-Teaser) |
| `js/modules.js` | Interaktive Module Teil 1 (magnetische Finger, 2-4-6, Monty Hall, Quiz) |
| `js/modules2.js` | Interaktive Module Teil 2 (Illusionen, p-Hacking, Becherspiel u. v. m.) |
| `js/app.js` | App-Logik: Code-Einlösung, Freischaltung, Perlenband, Tagebuch |

## Noch offen (v1)

- Echte Code-Verwaltung mit Backend (Einlöse-Status, Statistik, Admin-Bereich)
- E-Mail-Erinnerungen
- Video-Slots mit eigenen Videos füllen
