# Wave Elements

Every element, in every world.

Interactive periodic table by Wavelord. Board view, life contexts
(In You / Home / Phone / Earth / Space), temperature slider,
real-colour toggle, element detail sheets, spectral fingerprint,
tone player. Graph view, Walter Russell octaves, and Secret of
Light layer coming in V2/V3.

Live: https://wavelord-elements.netlify.app
Repo: Wavlord-WaveElementals

## Stack
Stack B - Plain HTML + JS. No React, no Vite, no TypeScript.
GitHub = source of truth. Netlify publish = .
APK later: Capacitor, capacitor.config.js ONLY, webDir = www.

## Files
- index.html - landing, board shell, detail sheet
- style.css - design, IDs match index.html exactly
- data.js - ALL 118 elements, edit this to fix/add info
- app.js - board render, search, filters, detail, tone
- manifest.json + sw.js - PWA, never cache functions
- assets/icon-192.png + assets/icon-512.png - spiral of 118
  unique elements H to Og, gold W in centre. Do not regenerate
  with AI, symbols will repeat / invent fake elements.

## Edit rule
Fix element info in data.js only. Patch app.js/style.css,
do not rewrite whole files without checking current version first.
No keys or PINs in code. See .env.example.

## Credits / sources to add
Modern element data: standard periodic table values, approx.
Walter Russell layer: source book + year + page for every claim,
added after Secret of Light extraction. Do not guess Russell data.
