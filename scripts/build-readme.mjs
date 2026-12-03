// Regenerates the list section of README.md from entries/*.yaml.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, CATEGORIES, loadEntries } from "./lib.mjs";

const START = "<!-- list:start -->";
const END = "<!-- list:end -->";
const entries = loadEntries();

const anchor = (t) => t.toLowerCase().replace(/[^a-z0-9 -]/g, "").replace(/ /g, "-");

let out = "## Contents\n\n";
for (const [, c] of Object.entries(CATEGORIES)) out += `- [${c.title}](#${anchor(c.title)})\n`;

for (const [key, c] of Object.entries(CATEGORIES)) {
  const list = entries
    .filter((e) => e.category === key)
    .sort((a, b) => (b.maintainer_pick ? 1 : 0) - (a.maintainer_pick ? 1 : 0) || a.name.localeCompare(b.name));
  out += `\n## ${c.title}\n\n${c.blurb}\n\n`;
  if (!list.length) { out += "_Nothing listed yet. [Add the first one](CONTRIBUTING.md)._\n"; continue; }
  for (const e of list) {
    const tags = [e.hosting, e.license].filter(Boolean).map((t) => `\`${t}\``).join(" ");
    const pick = e.maintainer_pick ? " **Maintainer's pick** (built by Entergram)." : "";
    const repo = e.repo && e.repo !== e.url ? ` ([source](${e.repo}))` : "";
    out += `- [${e.name}](${e.url})${repo}: ${e.description}${pick} ${tags}\n`;
  }
}

const file = join(ROOT, "README.md");
const readme = readFileSync(file, "utf8");
const i = readme.indexOf(START), j = readme.indexOf(END);
if (i < 0 || j < 0) throw new Error("README.md is missing the list markers");
const next = readme.slice(0, i + START.length) + "\n" + out.trimEnd() + "\n" + readme.slice(j);
if (process.argv.includes("--check")) {
  if (next !== readme) { console.error("README.md is out of date. Run: npm run build"); process.exit(1); }
  console.log("README.md is up to date");
} else {
  writeFileSync(file, next);
  console.log(`README.md written with ${entries.length} entries`);
}
