// Checks every entry. With --online it also asks GitHub whether each repo exists,
// is not archived and has been pushed to in the last 12 months.
import { loadEntries, slugOf, CATEGORIES, REQUIRED, HOSTING, BANNED } from "./lib.mjs";

const online = process.argv.includes("--online");
const errors = [];
const seen = new Map();

for (const e of loadEntries()) {
  const where = `entries/${e.file}`;
  const slug = slugOf(e.file);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) errors.push(`${where}: file name must be lowercase-with-dashes`);
  for (const k of REQUIRED) if (!e[k]) errors.push(`${where}: missing "${k}"`);
  if (e.category && !CATEGORIES[e.category]) errors.push(`${where}: unknown category "${e.category}"`);
  if (e.hosting && !HOSTING.includes(e.hosting)) errors.push(`${where}: hosting must be one of ${HOSTING.join(", ")}`);
  if (e.description && e.description.length > 160) errors.push(`${where}: description is over 160 characters`);
  if (e.description && /[–—]/.test(e.description)) errors.push(`${where}: use a comma or period instead of a long dash`);
  for (const k of ["url", "repo", "website"]) if (e[k] && !/^https:\/\//.test(e[k])) errors.push(`${where}: "${k}" must start with https://`);
  const text = `${e.name} ${e.description}`.toLowerCase();
  for (const w of BANNED) if (text.includes(w)) errors.push(`${where}: "${w}" is out of scope (see CONTRIBUTING.md)`);
  const key = (e.repo || e.url || "").toLowerCase().replace(/\/$/, "");
  if (seen.has(key)) errors.push(`${where}: duplicate of entries/${seen.get(key)}`);
  seen.set(key, e.file);

  if (online && e.repo && e.repo.startsWith("https://github.com/")) {
    const path = e.repo.replace("https://github.com/", "").replace(/\/$/, "");
    const headers = { "User-Agent": "awesome-messaging-mcp-servers-validator" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/repos/${path}`, { headers });
    if (!res.ok) { errors.push(`${where}: repo not found (${res.status})`); continue; }
    const r = await res.json();
    if (r.archived) errors.push(`${where}: repo is archived`);
    const months = (Date.now() - new Date(r.pushed_at)) / (30 * 864e5);
    if (months > 12) errors.push(`${where}: no push in the last 12 months`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${seen.size} entries`);
