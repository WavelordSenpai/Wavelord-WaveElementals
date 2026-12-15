// Wave Elements - Obsidian vault generator
// Run: node tools/make-obsidian.js
// Reads data.js, creates WaveElements-Vault/ with 118 element notes.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const vault = path.join(root, "WaveElements-Vault");

// Load ELEMENTS from data.js without changing data.js
const code = fs.readFileSync(path.join(root, "data.js"), "utf8");
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(code + "\nthis.ELEMENTS = ELEMENTS; this.FAMILY_COLORS = FAMILY_COLORS;", sandbox);
const ELEMENTS = sandbox.ELEMENTS;

function folder(name) {
  const dir = path.join(vault, name);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}
function write(dir, filename, text) {
  fs.writeFileSync(path.join(dir, filename), text.trim() + "\n", "utf8");
}
function safe(name) {
  return String(name).replace(/[\\/:*?"<>|]/g, "-").trim();
}
function pad(n) { return String(n).padStart(3, "0"); }
function tagify(text) { return text.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }

const elementsDir = folder("Elements");
const familiesDir = folder("Families");
const lifeDir = folder("Life");
const russellDir = folder("Russell");
const templatesDir = folder("_templates");

// 1. Element notes
for (const el of ELEMENTS) {
  const peers = ELEMENTS
    .filter(e => e.family === el.family && e.symbol !== el.symbol)
    .slice(0, 8)
    .map(e => `[[${pad(e.number)}-${e.symbol}-${e.name}|${e.symbol} ${e.name}]]`)
    .join(" · ");

  const uses = el.uses.length
    ? el.uses.map(u => `- [[${safe(u)}]]`).join("\n")
    : "- Research layer coming";

  const lifeLinks = el.life.length
    ? el.life.map(l => `[[${l[0].toUpperCase() + l.slice(1)}]]`).join(" · ")
    : "Not tagged yet";

  write(elementsDir, `${pad(el.number)}-${el.symbol}-${el.name}.md`, `
---
symbol: ${el.symbol}
number: ${el.number}
family: ${el.family}
group: ${el.group}
period: ${el.period}
mass: ${el.mass}
melt: ${el.melt === null ? "" : el.melt}
boil: ${el.boil === null ? "" : el.boil}
life: [${el.life.join(", ")}]
russell:
tags: [element, ${tagify(el.family)}]
---
# ${el.name} (${el.symbol})

${el.story}

## Where you meet it
${uses}

Life contexts: ${lifeLinks}

## Facts
- Atomic number: ${el.number}
- Atomic mass: ${el.mass}
- Family: [[${el.family}]]
- Group ${el.group}, Period ${el.period}
- Melts: ${el.melt === null ? "Unknown" : el.melt + "°C"}
- Boils: ${el.boil === null ? "Unknown" : el.boil + "°C"}

## Family neighbours
${peers || "None listed"}

## Periodic Videos
Link + transcript summary here.

## Russell
Secret of Light notes here, with page numbers.
`);
}

// 2. Family notes
const families = [...new Set(ELEMENTS.map(e => e.family))];
for (const family of families) {
  const members = ELEMENTS.filter(e => e.family === family)
    .map(e => `- [[${pad(e.number)}-${e.symbol}-${e.name}|${e.symbol} ${e.name}]]`)
    .join("\n");
  write(familiesDir, `${safe(family)}.md`, `
---
tags: [family]
---
# ${family}

${members}
`);
}

// 3. Life / use notes, e.g. Blood, Steelpan, Phone Batteries
const uses = new Map();
for (const el of ELEMENTS) {
  for (const use of el.uses) {
    if (!uses.has(use)) uses.set(use, []);
    uses.get(use).push(el);
  }
}
for (const [use, els] of uses) {
  const links = els.map(e => `- [[${pad(e.number)}-${e.symbol}-${e.name}|${e.symbol} ${e.name}]]`).join("\n");
  write(lifeDir, `${safe(use)}.md`, `
---
tags: [life]
---
# ${use}

Elements connected to this:

${links}
`);
}
for (const context of ["Body", "Home", "Phone", "Earth", "Space"]) {
  const key = context.toLowerCase();
  const els = ELEMENTS.filter(e => e.life.includes(key));
  const links = els.map(e => `- [[${pad(e.number)}-${e.symbol}-${e.name}|${e.symbol} ${e.name}]]`).join("\n");
  write(lifeDir, `${context}.md`, `
---
tags: [life-context]
---
# ${context}

${links || "No elements tagged yet."}
`);
}

// 4. Russell placeholder notes
write(russellDir, "Secret of Light.md", `
---
tags: [russell, book]
---
# Secret of Light
Walter Russell notes, page by page. Link elements like [[026-Fe-Iron|Iron]] as they appear.
`);
write(russellDir, "Octaves.md", `
---
tags: [russell]
---
# Russell Octaves
Octave tables here after extraction. Do not guess element positions.
`);

// 5. Template + Home
write(templatesDir, "Element Template.md", `
---
symbol:
number:
family:
tags: [element]
---
# Name (Symbol)
Story here.
## Where you meet it
- [[Use]]
## Russell
Page numbers here.
`);
write(vault, "Home.md", `
# Wave Elements Vault
- [[Body]] · [[Home]] · [[Phone]] · [[Earth]] · [[Space]]
- [[Secret of Light]] · [[Octaves]]
- Open Graph View and search: tag:#element
`);

console.log(`Done. ${ELEMENTS.length} element notes created in WaveElements-Vault/`);
