---
title: Before version 2.0
summary: What changed in MOCA Client, the desktop app and the agent from April to October 2026, before releases had version numbers.
section: release-notes
order: 0
---

Releases from before version numbers, newest first. The desktop app was called MOCA Client until it became Smart IDE.

## 23 October 2026

Agent version 1.7.43996.

### MOCA Client

- Fixed: saved connections could be lost after a release or after a while. They are kept until you delete them or go 30 days without signing in, and two open tabs keep each other's changes.
- Editor right-click menu with Execute Selection, Execute Query and Toggle Comment (Cmd/Ctrl+/ or Shift+Alt+A); comments use MOCA's `/* */`.
- Choose the run key in Settings: Enter (the default) or Cmd/Ctrl+Enter.
- Passwords with special characters sign in correctly in every connection mode.
- Long scripts run in every connection mode, and a script that is too long gets a clear message.
- Fixed: MOCA Client could fail to load; it now recovers by itself.
- Fixed: choosing a tenant could sign you out, and an expired session could send you round a sign-in loop.
- AI assistant: three providers (OpenAI, Anthropic and OpenRouter) with current model lists; a saved provider or model that is no longer offered is replaced, with a notice.
- AI assistant: your API key is checked only when you change it, and its status is shown and announced to screen readers.
- Security hardening of the web app.

### Smart IDE, the desktop app

- Saved connections and settings are kept after an update or restart.
- Your saved data is protected by your computer's secure storage (Keychain on macOS, Windows' built-in data protection).

### The agent

- The local agent works only with MOCA Client and the desktop app; to use it with another site, see the agent guide.
- Security improvements to the agent.

## 21 October 2026

### Smart IDE, the desktop app

- Automatic updates: the app finds a new version, shows a banner, and installs it when you choose; every download is verified before it is installed.
- Includes agent 1.7.43408.

## 9 September 2026

Agent version 1.7.43408.

### MOCA Client

- AI assistant datasets: upload a dataset for the assistant to work with, and follow its processing in the Datasets panel.
- Fixed: autocomplete could stay empty after you corrected a connection's URL.
- Deleting a saved connection no longer removes autocomplete data that another connection to the same server uses.
- When autocomplete data cannot be built, the reason is reported, and the editor tries again after your next query.

### The agent

- Autocomplete data is refreshed in the background, and you keep using the existing data while it refreshes.
- Fixed: autocomplete data you use is refreshed every day again.
- If autocomplete data fails to load because the MOCA password is wrong, the agent does not keep retrying, so your MOCA account is not locked by repeated failed logins.
- Fixed: empty autocomplete data was kept instead of being rebuilt.

## 22 July 2026

Agent version 1.7.42963.

### MOCA Client

- Fixed: signing in to some HTTPS MOCA servers failed with error 523 "Invalid session key".

### The agent

- Fixed: error 523 "Invalid session key" on some HTTPS MOCA servers, when using the local agent and while building autocomplete data.

## 21 July 2026

### MOCA Client

- MOCA usernames in email form, with `@` or `+`, are accepted.

## 20 July 2026

### MOCA Client

- Connections take the full MOCA server URL, such as `https://wms.example.com/moca` or `http://host:7010/service`, so HTTPS servers and custom service paths work. A connection saved as a bare host and port must be added again; its autocomplete data is kept.

### The agent

- The agent works with full MOCA server URLs. Update older agents: an agent from before this release fails queries with "no Host in request URL".

## 17 July 2026

### MOCA Client

- Saved connections, AI settings and your sign-in session are stored encrypted and stay available across browser sessions until you go 30 days without using them.

## 11 June 2026

### MOCA Client

- Fixed: the AI assistant could fail to look up or check commands.

## 2 June 2026

### MOCA Client

- Security improvements to MOCA Client's online services.

## 17 May 2026

### MOCA Client

- AI assistant answers are formatted, with headings, lists and code blocks, and MOCA error messages in them are easier to read.
- AI assistant: a new API mode, chosen beside the message box, answers questions about APIs and endpoints and writes curl commands.
- The AI assistant checks your provider API key when you enter it.

## 28 April 2026

### MOCA Client

- Reliability fixes to MOCA Client's online services.

## 26 April 2026

### MOCA Client

- Security hardening of sign-in and tenant selection.

## 24 April 2026

Agent version 1.7.41005.

### MOCA Client

- Sign in with your Smart IS account (single sign-on), then choose the tenant to work in.
- New AI assistant in a side panel: ask about MOCA in plain language and get commands you can insert into the editor or copy with one click.
- The AI assistant looks up, writes and syntax-checks MOCA commands with MOCA-specific tools, and prefers MOCA commands over raw SQL.
- The AI assistant shows what it is doing while it works, such as "Finding commands" or "Checking syntax".
- AI assistant: pick the model from a list for each provider, with eleven providers to choose from (OpenAI, Anthropic, Google, xAI, Mistral, Groq, DeepSeek, Together AI, Fireworks AI, Perplexity and OpenRouter).
- Your AI provider API key is stored encrypted in your browser.
- New Local Agent connection mode: run the agent on your own computer. It is the fastest way to reach a MOCA server on your network.
- One Connection Mode screen in Settings to choose how you connect, replacing the separate agent screens; the header shows the active mode.
- Query results load much faster, especially large results.
- Results stream in: rows are shown as they arrive from MOCA instead of after the whole reply.
- The page stays responsive while large results arrive, in every connection mode.
- Autocomplete works with the local agent too.
- Autocomplete lists exact matches first, then names that start with what you typed, then other matches.
- While the editor is open, autocomplete data is refreshed once it is a day old, and it is loaded after your first successful query if it could not be loaded when you opened the connection.
- The connection list closes as soon as you pick a connection.
- Screen readers announce the connection mode buttons as one group.
- No third-party usage analytics are loaded in the app.
- Security hardening of the web app.
- Security improvements to MOCA Client's online services.

### Smart IDE, the desktop app

- New MOCA Client desktop app for macOS and Windows: the web app and a local agent in one install, with nothing else to set up.
- The desktop app tells you if part of it stops unexpectedly, instead of failing silently.

### The agent

- The agent builds autocomplete data for Local Agent connections too.
- Autocomplete data survives an agent restart, and large autocomplete downloads no longer time out.
