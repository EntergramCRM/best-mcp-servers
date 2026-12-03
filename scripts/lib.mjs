// Shared helpers: load entries, the category list and the schema rules.
import { readdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export const CATEGORIES = {
  "telegram-mcp": { title: "Telegram MCP servers", blurb: "Connect Telegram accounts to Claude, ChatGPT, Cursor and other MCP clients." },
  "whatsapp-mcp": { title: "WhatsApp MCP servers", blurb: "Connect WhatsApp to AI assistants and agents through MCP." },
  "other-mcp": { title: "Other messaging MCP servers", blurb: "Signal, email and other chat apps over MCP." },
  "bridges": { title: "Bridges", blurb: "Move conversations between messaging networks, for example into Matrix." },
  "inbox-helpdesk": { title: "Unified inbox and helpdesk", blurb: "One place for a team to answer chats from several channels." },
  "apis-libraries": { title: "APIs and libraries", blurb: "Building blocks for your own messaging tools." },
};

export const REQUIRED = ["name", "url", "category", "description"];
export const HOSTING = ["self-hosted", "hosted", "both"];

// Words that mark a tool as built for unsolicited messaging. These are not listed.
export const BANNED = [
  "mass dm", "mass message", "bulk dm", "cold dm", "cold outreach", "dm blast",
  "anti-ban", "bypass limits", "scrape members", "member scraper", "group scraper",
  "account farm", "spam",
];

export function loadEntries() {
  const dir = join(ROOT, "entries");
  return readdirSync(dir)
    .filter((f) => f.endsWith(".yaml") || f.endsWith(".yml"))
    .sort()
    .map((file) => ({ file, ...YAML.parse(readFileSync(join(dir, file), "utf8")) }));
}

export function slugOf(file) {
  return file.replace(/\.ya?ml$/, "");
}
