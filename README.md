# Teller

Ess-, Gewichts- und Trainingstracker als Web-App fürs iPhone (zum Home-Bildschirm hinzufügen).

- Alle Einträge liegen nur auf dem Gerät (IndexedDB). Backup als JSON-Datei über Profil → Daten.
- Kalorien schätzen per Foto oder Text über einen eigenen Claude-API-Key. Der Key wird nur auf dem Gerät gespeichert, nie im Repo.
- Kein Server, keine fremden Skripte. Veröffentlichung über GitHub Pages.

Bei jedem Release `CACHE` in `sw.js` und `version.json` gemeinsam erhöhen.

Tests: `node tests/run.cjs` (Playwright, `BROWSER=chromium` oder `webkit`). GitHub veröffentlicht nur, wenn alle Tests in beiden Browsern grün sind.
