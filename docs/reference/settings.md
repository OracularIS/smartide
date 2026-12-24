---
title: Settings
summary: Every page of Settings and what you can see or change in it.
section: reference
order: 10
keywords: settings, preferences, appearance, theme, connection, connection mode, editor, changes, diff, side by side, inline, shortcuts, downloads, about, ai assistant, version
---

Open **Settings** with the gear button at the bottom of the bar on the left. On a phone, open the menu at the top left first.

The pages are in a menu on the left, in two groups: **Preferences** and **App**. On a phone, the menu is a list: choose a page to open it, and **Settings** at its top to go back. Changes apply at once; there is nothing to save.

![The Settings window, with its menu and the Editor page](../images/settings.png)

## Appearance

**Theme**: **Light**, **Dark** or **System**, which follows your computer's setting. See [Change the theme](../how-to/change-the-theme.md).

## Editor

**Run query with**: the key that runs your query, **Enter** or **Ctrl+Enter** on Windows, **Return** or **⌘↵** (Cmd+Enter) on a Mac. See [Choose the run key](../how-to/choose-the-run-key.md).

Under **Changes**, for server files and scripts:

| Setting | What it does |
|---------|--------------|
| **Layout** | How changes to a file or script are shown: **Side by side**, in two columns, or **Inline**, in one. A phone always uses one column |
| **Mark changed lines while editing** | Shows a blue mark beside each line that is not saved. Choose a mark to see the old line or undo that change |

See [See your changes](../how-to/work-with-server-files.md#see-your-changes). These settings are saved to your account, so they are the same in every browser you sign in to. The desktop app keeps them on your computer.

## Shortcuts

The most used keys, in three groups: **Queries**, **Server files and scripts** and **Everywhere**. To change the key that runs a query, go to **Editor**. See [Keyboard shortcuts](keyboard-shortcuts.md).

## AI Assistant

Your AI provider, API key and model, and **Require a data source before chat**. See [Set up the AI assistant](../how-to/set-up-the-ai-assistant.md).

## Connection

In the web app only. How Smart IDE reaches your MOCA servers:

| Choice | Means |
|--------|-------|
| **Direct** | No agent needed |
| **Local agent** | An agent on your computer or your network |

See [Choose Direct or Local agent](../how-to/choose-a-connection-mode.md).

With **Local agent**, the page lists your agents under **Agents**. Choose the one your queries go through. Each agent shows its computer, its port, its version and one of these:

| Shows | Means |
|-------|-------|
| **Connected** | The agent answers |
| **Updating…** | The agent is restarting with a newer version |
| **Checking…** | Smart IDE is asking the agent |
| **Not running** | The agent does not answer. See [Local agent problems](local-agent-problems.md#moca-client-cannot-reach-the-agent) |

The round arrow, **Check again**, looks for agents again, and **Add agent** adds one by its address. When there is no agent, the page says **No agent found on this computer** and offers **Install the agent**, **Check again** and **Add agent**. See [If no agent is found](../how-to/choose-a-connection-mode.md#if-no-agent-is-found).

## Downloads

In the web app only. The newest **Desktop App** and the newest **Agent**, with their versions, for the computer you are using. The files for other computers are below, under **Other downloads**. On a Mac with an Intel processor, it says that neither runs there. See [Download the desktop app and the agent](../how-to/download-smart-ide-and-the-agent.md).

## About

| Line | Shows |
|------|-------|
| **Desktop app** | The version of the desktop app, in the desktop app only |
| **Version** | The version of Smart IDE you use, for example `2.0.44210` |
| **Built** | When that version was made |
| **Local agent** | The version of the agent you use, **Updating…** while it restarts with a newer version, or **Not running** when it does not answer. Not shown with **Direct** |

Under them, **Release notes** shows what changed in the newest versions. **View all**, with the number of releases, opens **Release history**, every release by year, which you can narrow to **Web**, **Desktop** or **Agent**. See [The account menu](account-menu.md#whats-new).
