# WAVELORD WAVE ELEMENTS MASTER

App: Wave Elements
Tagline: Every element, in every world
Repo: Wavlord-WaveElementals
Netlify: wavelord-elements.netlify.app
appId: com.wavelord.waveelements

## Stack - DO NOT MIX
Stack B Plain HTML + JS. NO React, NO Vite, NO TypeScript,
NO client/, NO src/main.tsx, NO tailwind.config.js, NO tsconfig.
capacitor.config.js ONLY, webDir = www. Netlify publish = .
React Bits STYLE effects only, rebuilt in plain CSS/JS.

## Design
Dark star-map lab, dot grid canvas, shiny Cinzel title,
Plus Jakarta Sans body, spotlight element tiles.
CSS IDs must match index.html REAL IDs: #topbar, #main,
#board, #detailOverlay, #bottomNav. Do not invent #top/.wrap.
Bottom nav = display:grid repeat(6,1fr), never flex.
Topbar = flex, .brand flex:1 min-width:0, .hdr-actions shrink 0.
Buttons min 44px, phone-first, no fake buttons.

## Data rule
data.js is source of truth for elements. Edit data, not app logic,
to fix info. russell: null until Secret of Light extraction.
Never guess Russell octave/tone. Every Russell claim needs
book + year + page. 1926 Universal One = 10 octaves, later
Secret of Light = 9 octaves, do not mix them.
Abundance / Earth-Universe model: PARKED, owner has issue with
that model, do not build until owner approves framing.

## Icon rule
assets/icon-512.png + icon-192.png are code-built spiral:
118 unique symbols H to Og in order, no repeats, gold W centre
fits inside spiral. Do NOT AI-regenerate icon, AI repeats symbols
and invents fake elements like Ng, Cg.

## Build order
V1 DONE: landing, board, search, life chips, temperature slider,
real/family colour, detail sheet, spectral bar, tone, PWA.
V2: graph morph Board->Graph, compare two elements.
V3: Russell spiral from Secret of Light, Poliakoff story cards.
APK LAST: .github/workflows/build-apk.yml only after web tests good.
YAML rules: no setup-android@v3, no bare sdkmanager, no convert,
pip install Pillow first, mipmap only, kill mipmap-anydpi-v26,
Java 17, Node 20, npm ci || npm install, www before cap sync.

## Safety
No keys/PINs in code or UI. Guest view-only. Admin layer later,
hidden, sessionStorage only. sw.js never cache /.netlify/functions/.
Patch files, never rewrite whole file for one bug.
