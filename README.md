# website-preview

Statische Website-Previews für den internen Kundenabgleich.

## Struktur

```
/
├── index.html          # Passwortgeschützte Übersicht aller Previews
├── sites.json          # Liste der verfügbaren Previews
└── <projekt>/          # Ein Ordner pro Website
    ├── index.html
    ├── css/
    └── js/
```

## Deployment

Dieses Repository wird bei jedem Push auf `main` automatisch von Coolify deployed.

Live-URL: https://web.wolfbraun.link

## Passwort

Die Startseite ist passwortgeschützt. Das Passwort wird von Donna/Wolf verwaltet.
Standard-Passwort auf Anfrage.

## Neues Preview hinzufügen

1. Ordner `<projekt>/` anlegen mit `index.html`, `css/`, `js/` etc.
2. Eintrag in `sites.json` ergänzen.
3. Push auf `main`.
4. Coolify deployed automatisch.
