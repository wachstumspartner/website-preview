# Datentracking.de Landingpage — Redesign (Dark Premium)

## Status: ✅ FERTIG (Redesign)

## Ziel
Modern, dunkel-premium, orientiert an learningsuite.io. Statisches HTML/CSS/JS, kein Framework.

## Design
- **Schrift:** Inter (Headlines + Body), JetBrains Mono (Code/Chips)
- **Farbsystem (Wachstumspartner):**
  - Hintergrund: tiefes Navy/Schwarz (`#060A14`)
  - Karten: Navy-Surface (`#0E1626` / `#111B2E`)
  - Highlights: Türkis/Cyan (`#2DD4BF`) + Navy-Blue (`#3B6FE8`)
  - CTA: warmes Amber/Orange (`#F9A825 → #F97316`)

## Dateistruktur
```
landingpage/
├── index.html
├── css/
│   ├── variables.css   # Design Tokens (Farben, Inter, Spacing)
│   ├── base.css        # Reset, Typografie, Utilities
│   ├── components.css  # Buttons (Amber-CTA), Cards, Badges, FAQ, Tabelle
│   ├── mockups.css     # Device-Frame + 5 CSS-Mockups
│   └── sections.css    # Hero, Sticky-Features, Footer …
└── js/
    ├── main.js         # Nav-Scroll, Mobile-Menu, Smooth-Scroll
    ├── animations.js   # Scroll-Reveal (IntersectionObserver)
    ├── faq.js          # FAQ-Accordion
    └── features.js     # Sticky-Scroll Feature-Sync (Mockup-Wechsel)
```

## Sektionen
1. **Navigation** — sticky, blur, Amber-CTA
2. **Hero** — Two-Column: links Headline + Subline + 3 Bullet-Checks + CTA, rechts Dashboard im Device-Rahmen
3. **Integrations-Trust-Bar** — dunkle Chips (Meta CAPI, Google, ActiveCampaign, Close, Calendly, Supabase, n8n …)
4. **Problem** — kompakt, 3 Pain-Cards
5. **Features (Sticky-Scroll, LearningSuite-Stil)** — links 5 Feature-Blöcke, rechts wechselnder Mockup beim Scrollen
   - Tag-Chips · Chat-Bubbles · Call-Auswertung · Attribution-Flow · Dashboard
6. **Vergleich** — Tabelle vs. VibeTrack/OneTrack/Hyros
7. **Zielgruppe** — 3 Karten
8. **FAQ** — Accordion, dunkel
9. **Final CTA** — Amber-CTA
10. **Footer** — dunkel

## Entfernt (lt. Briefing)
- ❌ Preissektion
- ❌ Testimonials
- ❌ Unbelegte Kunden-Logos

## Mockups
Alle Mockups sind provisorische Pure-CSS-Visuals (kein Bild, keine externen Assets) — leicht durch echte Screenshots austauschbar.

## Nutzung
`index.html` im Browser öffnen — kein Server nötig.
