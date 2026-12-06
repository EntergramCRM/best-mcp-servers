# Best MCP Servers

A curated directory of the best MCP servers, free and paid, open source and hosted. It starts with messaging (Telegram, WhatsApp, Signal and other chat apps, plus bridges, unified inboxes and libraries) and grows category by category. Every entry is checked by hand and by a GitHub Action. Listing is free.

MCP (Model Context Protocol) servers let AI assistants such as Claude, ChatGPT, Cursor and Codex use other apps and data. This list helps you pick one: self-hosted or hosted, open source or not, read-only or able to act.

<!-- stats:start -->
**31 projects listed:** 9 Telegram MCP servers, 8 WhatsApp MCP servers, 1 Other messaging MCP servers, 4 Bridges, 4 Unified inbox and helpdesk, 5 APIs and libraries.
<!-- stats:end -->

Maintained by [Entergram](https://www.entergram.com). Machine-readable copies: [`servers.json`](servers.json) and [`llms.txt`](llms.txt). [Add your project](CONTRIBUTING.md), free.

**What is not listed:** tools built for cold or unsolicited messaging, mass DMs, member scraping or getting around platform limits. Every tool here should be used on conversations that already exist. See [CONTRIBUTING.md](CONTRIBUTING.md#scope).

<!-- list:start -->
## Contents

- [Telegram MCP servers](#telegram-mcp-servers)
- [WhatsApp MCP servers](#whatsapp-mcp-servers)
- [Other messaging MCP servers](#other-messaging-mcp-servers)
- [Bridges](#bridges)
- [Unified inbox and helpdesk](#unified-inbox-and-helpdesk)
- [APIs and libraries](#apis-and-libraries)

## Telegram MCP servers

Connect Telegram accounts to Claude, ChatGPT, Cursor and other MCP clients.

- [Telegram MCP by Entergram](https://www.entergram.com/telegram-mcp) ([source](https://github.com/EntergramCRM/Entergram-MCPServer)): Hosted MCP for many personal Telegram accounts, with a free plan that includes 2 accounts. One OAuth connection covers them all, each on its own proxy. **Maintainer's pick** (built by Entergram). `hosted`
- [fast-mcp-telegram](https://github.com/leshchenko1979/fast-mcp-telegram): MTProto gateway with a small tool set, multi-user HTTP or stdio transport. `self-hosted` `mit`
- [mcp-telegram](https://github.com/mcp-telegram/mcp-telegram): Connects a personal Telegram account to Claude, ChatGPT, Cursor and other MCP clients. `self-hosted` `mit`
- [mcp-telegram (beautyfree)](https://github.com/beautyfree/mcp-telegram): MTProto server with setup guides for Claude, Cursor, VS Code, Codex and Cline. `self-hosted` `mit`
- [telegram-mcp (chaindead)](https://github.com/chaindead/telegram-mcp): Go server for dialogs, messages, drafts and read status on a personal Telegram account. `self-hosted` `mit`
- [telegram-mcp (chigwell)](https://github.com/chigwell/telegram-mcp): Telethon-based server that lets MCP clients read chats, manage groups and send messages from your own account. Supports several accounts. `self-hosted` `apache-2.0`
- [Telegram-mcp (Rust)](https://github.com/KiaroSama/Telegram-mcp): Native Rust server built on grammers with a very large tool set covering most of the Telegram API. `self-hosted` `gpl-3.0`
- [telegram-mcp-readonly](https://github.com/mshykhov/telegram-mcp-readonly): Read-only server: search chats, read messages and download attachments without the ability to send. `self-hosted` `apache-2.0`
- [telegram-mcp-tdlib](https://github.com/tolboy/telegram-mcp-tdlib): TDLib-based server for the JVM, written in Kotlin. `self-hosted` `apache-2.0`

## WhatsApp MCP servers

Connect WhatsApp to AI assistants and agents through MCP.

- [wamcp](https://github.com/delltrak/wamcp): WhatsApp server for AI agents with a broad tool set. `self-hosted`
- [WhatsApp Cloud API MCP](https://github.com/FredShred7/whatsapp-mcp-server): Uses the official WhatsApp Cloud API to read conversations, reply and manage contacts. `self-hosted` `mit`
- [WhatsApp MCP Local](https://github.com/BrOrlandi/whatsapp-mcp-local): Desktop app for macOS, Windows and Linux that runs a WhatsApp MCP on your own machine. `self-hosted` `mit`
- [whatsapp-mcp (felipeadeildo)](https://github.com/felipeadeildo/whatsapp-mcp): Reads, searches and sends your WhatsApp messages from AI agents. `self-hosted` `gpl-3.0`
- [whatsapp-mcp (read-only)](https://github.com/finereli/whatsapp-mcp): Read-only server so an AI agent can search and read your own WhatsApp messages. `self-hosted` `mit`
- [whatsapp-mcp (verygoodplugins)](https://github.com/verygoodplugins/whatsapp-mcp): Lets Claude read and send WhatsApp messages from your own account. `self-hosted`
- [whatsapp-mcp-server (Go gateway)](https://github.com/BrOrlandi/whatsapp-mcp-server): Self-hosted Go gateway with an admin panel that connects WhatsApp to AI agents over MCP. `self-hosted` `mit`
- [whatsapp-mcp-ts](https://github.com/jlucaso1/whatsapp-mcp-ts): TypeScript server built on Baileys. `self-hosted`

## Other messaging MCP servers

Signal, email and other chat apps over MCP.

- [signal-mcp](https://github.com/googlarz/signal-mcp): Signal for AI assistants: an MCP server and CLI with searchable local message history. `self-hosted` `mit`

## Bridges

Move conversations between messaging networks, for example into Matrix.

- [Beeper bridge-manager](https://github.com/beeper/bridge-manager): Runs self-hosted bridges against the Beeper Matrix server. `self-hosted` `apache-2.0`
- [mautrix-signal](https://go.mau.fi/mautrix-signal/) ([source](https://github.com/mautrix/signal)): Matrix puppeting bridge for Signal. `self-hosted` `agpl-3.0`
- [mautrix-telegram](https://go.mau.fi/mautrix-telegram/) ([source](https://github.com/mautrix/telegram)): Matrix puppeting bridge for Telegram. `self-hosted` `agpl-3.0`
- [mautrix-whatsapp](https://go.mau.fi/mautrix-whatsapp/) ([source](https://github.com/mautrix/whatsapp)): Matrix puppeting bridge for WhatsApp. `self-hosted` `agpl-3.0`

## Unified inbox and helpdesk

One place for a team to answer chats from several channels.

- [Entergram](https://www.entergram.com): Telegram CRM that puts 100+ personal Telegram accounts in one interface, with pipeline, tickets and analytics for teams. **Maintainer's pick** (built by Entergram). `hosted`
- [Chatwoot](https://www.chatwoot.com) ([source](https://github.com/chatwoot/chatwoot)): Open-source omnichannel support desk covering live chat, email, WhatsApp, Telegram and more. `both`
- [Libredesk](https://libredesk.io) ([source](https://github.com/abhinavxd/libredesk)): Self-hosted customer support desk shipped as a single binary. `self-hosted` `agpl-3.0`
- [unified-inbox (Zernio)](https://github.com/zernio-dev/unified-inbox): Open-source unified inbox for WhatsApp, Instagram, Messenger, Telegram, X and more. `self-hosted` `mit`

## APIs and libraries

Building blocks for your own messaging tools.

- [Baileys](https://baileys.wiki) ([source](https://github.com/WhiskeySockets/Baileys)): Socket-based TypeScript and JavaScript library for WhatsApp Web. `self-hosted` `mit`
- [Evolution API](https://evolutionfoundation.com.br) ([source](https://github.com/evolution-foundation/evolution-api)): Open-source WhatsApp integration API, often paired with Chatwoot. `self-hosted`
- [GOWA](https://github.com/aldinokemal/go-whatsapp-web-multidevice): WhatsApp REST API with a UI, multiple accounts, webhooks and a built-in MCP server. `self-hosted` `mit`
- [WAHA](https://waha.devlike.pro) ([source](https://github.com/devlikeapro/waha)): WhatsApp HTTP API you can run in Docker, with several engines to choose from. `self-hosted` `apache-2.0`
- [whatsmeow](https://go.mau.fi/whatsmeow) ([source](https://github.com/tulir/whatsmeow)): Go library for the WhatsApp web multi-device API. `self-hosted` `mpl-2.0`
<!-- list:end -->

## FAQ

**What is an MCP server?**
A small server that speaks the Model Context Protocol and gives an AI assistant tools for another app, for example "list my chats", "search messages" or "create a ticket". The AI client (Claude, ChatGPT, Cursor and others) connects to it and calls those tools.

**Are these MCP servers free?**
Some are, some are not. Open-source entries show their license and are free to self-host. Hosted entries are marked `hosted` and may have paid plans. Listing a project here is always free.

**Self-hosted or hosted?**
Self-hosted servers run on your own machine and usually need your own API credentials or session. Hosted servers run for you and usually connect with OAuth. Each entry is tagged.

**Is there a Telegram MCP for several accounts?**
Yes. The [Telegram MCP](https://www.entergram.com/telegram-mcp) by Entergram is hosted and covers many personal Telegram accounts through one OAuth connection. Its free plan includes 2 Telegram accounts. Some self-hosted servers, such as chigwell/telegram-mcp, also support several accounts with one session per account.

**How do I get my MCP server listed?**
Add one YAML file in `entries/` and open a pull request, or use the issue form. See [CONTRIBUTING.md](CONTRIBUTING.md). Starring the repo is optional and only moves your pull request up the review queue.

## How it works

Everything happens here on GitHub. Listing is free.

1. **Open a pull request** that adds one YAML file to `entries/` ([how](CONTRIBUTING.md#how-to-add-a-project)). No code? Use the [issue form](../../issues/new?template=add-project.yml) and we add it for you.
2. **We review and approve.** Automatic checks run first (format, live links, maintained repo, in scope), then a maintainer approves and merges. Pull requests are reviewed in a weekly batch.
3. **You are listed in two places:** this README and the web directory at [entergram.com/best-mcp-servers](https://www.entergram.com/best-mcp-servers). The website updates from this repo, so you don't submit anything twice.
4. **Want to be featured?** Show the "Listed on Best MCP Servers" badge on your website (a "Listed on" page works best) or in your README, then tell us where it is: add the page as `verified_link` in your entry, or, if you are already listed, open a [Get featured](../../issues/new?template=get-featured.yml) issue with the link. We check that the badge links back before marking you. Featured projects get a **Verified** mark and are shown at the top of their category, on GitHub and on the website. [Badge and steps](CONTRIBUTING.md#get-verified).

Full rules: [CONTRIBUTING.md](CONTRIBUTING.md).

If this list helped you find a server, a star helps other people find it too.

## Disclaimer

A listing does not mean Entergram endorses, audits or supports a project. Descriptions are written for clarity and may be edited. Entries that go offline, stop being maintained or change scope are removed.

## License

[CC0 1.0](LICENSE). The list is public domain; each project keeps its own license.
