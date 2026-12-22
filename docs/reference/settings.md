---
title: Settings
summary: Every section of Settings and what you can see or change in it.
section: reference
order: 10
keywords: settings, preferences, security, connection mode, editor, downloads, about, ai assistant, version
---

Open **Settings** with the gear button at the bottom of the bar on the left. Changes apply at once; there is nothing to save. **Appearance** is greyed out: change the theme with the theme button instead, see [Change the theme](../how-to/change-the-theme.md).

![The Settings window](../images/settings.png)

## Security

Shows your sign-in: **SSO Session** says **Signed in** and your tenant. Choose **Re-check** to check it again. You sign in with your organization account, so there is no password to change here.

## Connection Mode

In the web app only. Chooses how Smart IDE reaches your MOCA servers: **Direct** or **Local Agent**. See [Choose a connection mode](../how-to/choose-a-connection-mode.md).

For **Local Agent**, until an agent is running it shows **Set up the agent on this computer**: the steps to download and start the agent and let your browser reach it, then **Check again**. See [Install the agent](../how-to/install-the-agent.md). Once an agent answers, **Agents** lists the agents running on your computer and those you added under **Connect to an agent by its address**, each with its name, address and version, or **Updating…** or **Not reachable**. Choose the one your queries go through; **Refresh** looks for agents again.

## AI Assistant

Your AI provider, API key and model, and **Require a data source before chat**. See [Set up the AI assistant](../how-to/set-up-the-ai-assistant.md).

## Editor

**Run query with**: the key that runs your query, **Enter** or **Cmd+Enter** (**Ctrl+Enter** on Windows). See [Choose the run key](../how-to/choose-the-run-key.md).

## Downloads

In the web app only. The newest **Desktop App** and the newest **Agent**, with their versions, for the computer you are using. Choose **Downloads for other computers** or **Install for everyone on a computer** to show more. On a Mac with an Intel processor, it says that neither runs there. See [Download the desktop app and the agent](../how-to/download-smart-ide-and-the-agent.md).

## About

| Line | Shows |
|------|-------|
| **Smart IDE** | The version you use, for example `2.0.44210`, and **Built**, when it was made |
| **Desktop app** | The version of the desktop app, in the desktop app only |
| **Local agent** | The agent's version in **Local Agent** mode, **Updating…** while it restarts with a new version, or **Not reachable** when it does not answer |

Under them, **Release notes** shows what changed in the newest versions. **View all** opens **Release history**, every release by year, which you can narrow to **Web**, **Desktop** or **Agent**. See [The account menu](account-menu.md#whats-new).
