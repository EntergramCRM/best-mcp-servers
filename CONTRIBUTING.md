# Contributing

Thanks for adding to the list. Listing is free, and every project that passes the checks and fits the scope is accepted.

**In short:** open a pull request, we review and approve it, and your project appears here and on [entergram.com/best-mcp-servers](https://www.entergram.com/best-mcp-servers). To be featured at the top of your category, show our badge on your site and add `verified_link` ([Get verified](#get-verified)).

## How to add a project

**Option A: pull request**

1. Fork the repo.
2. Copy `entries/_template.yaml.example` to `entries/<your-project>.yaml` (lowercase, dashes).
3. Fill it in and open a pull request. One project per pull request.

You don't need to edit `README.md`. Maintainers regenerate it from `entries/` (`npm run build`).

**Option B: issue form**

Open an [Add a project](../../issues/new?template=add-project.yml) issue and we will create the entry for you.

## Entry format

```yaml
name: My Telegram MCP
url: https://example.com            # main link (website, or the repo if there is no site)
repo: https://github.com/me/my-mcp  # optional, source code
category: telegram-mcp              # see the list below
description: One sentence, under 160 characters, saying what it does and for whom.
hosting: self-hosted                # self-hosted, hosted or both
license: mit                        # optional, SPDX id in lowercase
access: read-write                  # optional, read-only or read-write
multi_account: true                 # optional, true if one install covers several accounts
```

Categories: `telegram-mcp`, `whatsapp-mcp`, `other-mcp`, `bridges`, `inbox-helpdesk`, `apis-libraries`.

## Scope

**Listed**
- MCP servers in any category, free or paid, as long as they work and are maintained. Messaging is the first category; new categories open as entries arrive.
- MCP servers for Telegram, WhatsApp, Signal, email and other chat apps
- Bridges that move conversations between networks
- Unified inbox, helpdesk and CRM tools for messaging channels
- Libraries and APIs that these tools are built on
- Agent templates and workflows built on the above

**Not listed**
- Tools built for cold or unsolicited messaging, mass DMs, or getting around platform limits and bans
- Scrapers that harvest group members or personal data
- Projects with no working code, docs or website, or with no way to try them (open source, free tier or trial)
- Duplicates, forks with no changes, and repos with no push in the last 12 months

## Get verified

This is how you get featured. Verified projects get a **Verified** mark and are shown at the top of their category, here and on [entergram.com/best-mcp-servers](https://www.entergram.com/best-mcp-servers). It is free.

1. Show the badge on a page of your own website or in your README:

   ```markdown
   [![Listed on Best MCP Servers](https://raw.githubusercontent.com/EntergramCRM/best-mcp-servers/main/assets/badge.svg)](https://www.entergram.com/best-mcp-servers)
   ```

   ```html
   <a href="https://www.entergram.com/best-mcp-servers"><img src="https://raw.githubusercontent.com/EntergramCRM/best-mcp-servers/main/assets/badge.svg" alt="Listed on Best MCP Servers" width="196" height="28"></a>
   ```

2. Tell us where the badge is, in one of two ways:
   - add `verified_link:` with the URL of that page to your entry in your pull request, or
   - if you are already listed, open a [Get featured](../../issues/new?template=get-featured.yml) issue with the URL, and we add it for you.

   Either way, a check opens the page and confirms the badge links to the list before the Verified mark is added.

**Where to put it.** We recommend a "Listed on" or "As featured in" page that collects the directories and marketplaces your project appears in, like [ours](https://www.entergram.com/listed-on). It is useful to your visitors and reads better than a link in every page footer. Your README or docs page is fine too.

The check runs on every pull request and again each month. If the badge is gone, the entry goes back to a normal listing; it stays listed either way.

## What happens after you submit

1. A GitHub Action checks the format, the links and that the repo is maintained.
2. A maintainer checks the scope.
3. Pull requests are reviewed in a weekly batch, in the order they arrive.

## Removal

We remove entries that go offline, are archived, stop being maintained for 12 months, change into something out of scope, or are reported for abuse. If you own a project and want it removed, open an issue.

## Terms

- Listing is free. We never charge for a listing.
- We may edit descriptions for clarity and length, and we choose the category.
- Submitting means you own the project or have the right to list it.
- A listing does not mean Entergram endorses, audits or supports the project.
