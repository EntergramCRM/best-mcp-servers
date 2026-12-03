// Regenerates the list in README.md, plus servers.json and llms.txt, from entries/*.yaml.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, CATEGORIES, loadEntries } from "./lib.mjs";

const START = "<!-- list:start -->";
const END = "<!-- list:end -->";
const entries = loadEntries();

// Maintainer's picks first, then verified entries, then the rest by name.
const rank = (e) => (e.maintainer_pick ? 2 : e.verified_link ? 1 : 0);
const anchor = (t) => t.toLowerCase().replace(/[^a-z0-9 -]/g, "").replace(/ /g, "-");

let out = "## Contents\n\n";
for (const [, c] of Object.entries(CATEGORIES)) out += `- [${c.title}](#${anchor(c.title)})\n`;

for (const [key, c] of Object.entries(CATEGORIES)) {
  const list = entries
    .filter((e) => e.category === key)
    .sort((a, b) => rank(b) - rank(a) || a.name.localeCompare(b.name));
  out += `\n## ${c.title}\n\n${c.blurb}\n\n`;
  if (!list.length) { out += "_Nothing listed yet. [Add the first one](CONTRIBUTING.md)._\n"; continue; }
  for (const e of list) {
    const tags = [e.hosting, e.license].filter(Boolean).map((t) => `\`${t}\``).join(" ");
    const pick = e.maintainer_pick ? " **Maintainer's pick** (built by Entergram)." : e.verified_link ? " ✅ Verified." : "";
    const repo = e.repo && e.repo !== e.url ? ` ([source](${e.repo}))` : "";
    out += `- [${e.name}](${e.url})${repo}: ${e.description}${pick} ${tags}\n`;
  }
}

const swap = (doc, a, b, body) => {
  const i = doc.indexOf(a), j = doc.indexOf(b);
  if (i < 0 || j < 0) throw new Error(`README.md is missing ${a}`);
  return doc.slice(0, i + a.length) + "\n" + body.trimEnd() + "\n" + doc.slice(j);
};

const counts = Object.entries(CATEGORIES)
  .map(([k, c]) => `${entries.filter((e) => e.category === k).length} ${c.title}`)
  .join(", ");
const stats = `**${entries.length} projects listed:** ${counts}.`;

const file = join(ROOT, "README.md");
const readme = readFileSync(file, "utf8");
let next = swap(readme, START, END, out);
next = swap(next, "<!-- stats:start -->", "<!-- stats:end -->", stats);

// Machine-readable copies for AI crawlers and other tools.
const json = JSON.stringify({
  name: "Best MCP Servers",
  description: "Curated directory of the best MCP servers, free and paid, starting with Telegram, WhatsApp, Signal and other messaging apps.",
  url: "https://github.com/EntergramCRM/best-mcp-servers",
  maintainer: { name: "Entergram", url: "https://www.entergram.com" },
  license: "CC0-1.0",
  categories: CATEGORIES,
  entries: entries.map(({ file, verified_link, ...e }) => ({ id: file.replace(/\.ya?ml$/, ""), ...e, verified: Boolean(verified_link) })),
}, null, 2) + "\n";
let llms = "# Best MCP Servers\n\n> Curated directory of the best MCP servers, free and paid, starting with Telegram, WhatsApp, Signal and other messaging apps, plus bridges, unified inboxes and libraries. Maintained by Entergram. Listing is free.\n";
for (const [key, c] of Object.entries(CATEGORIES)) {
  llms += `\n## ${c.title}\n\n`;
  for (const e of entries.filter((x) => x.category === key)) llms += `- [${e.name}](${e.url}): ${e.description}${e.hosting ? ` (${e.hosting}${e.license ? ", " + e.license : ""})` : ""}\n`;
}
const extra = { "servers.json": json, "llms.txt": llms };
if (process.argv.includes("--check")) {
  const stale = next !== readme || Object.entries(extra).some(([f, body]) => { try { return readFileSync(join(ROOT, f), "utf8") !== body; } catch { return true; } });
  if (stale) { console.error("Generated files are out of date. Run: npm run build"); process.exit(1); }
  console.log("README.md is up to date");
} else {
  writeFileSync(file, next);
  for (const [f, body] of Object.entries(extra)) writeFileSync(join(ROOT, f), body);
  console.log(`README.md written with ${entries.length} entries`);
}
