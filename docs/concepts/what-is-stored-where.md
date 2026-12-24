---
title: What is stored where
summary: Where Smart IDE keeps your connections, passwords and settings, and how they are protected.
section: concepts
order: 40
keywords: storage, privacy, security, password, token, github, scripts, encrypted, where, browser, account, settings, sync, desktop, local agent
---

## In your browser

Your saved connections, with their MOCA passwords, and your AI API key are kept in this browser. They are encrypted, and only you, signed in to Smart IDE, can open them. Another person using the same browser cannot read them, and neither can you after signing out, until you sign in again.

If you connect a GitHub repo in **Scripts**, its address and your access token are kept in this browser too, encrypted in the same way. The scripts themselves stay in the repo. Smart IDE reads them again each time you open it.

Your choice of **Direct** or **Local agent**, the local agent you chose, the agents you added and your chosen tenant are kept in this browser too. They hold nothing secret.

So are the names of the scripts you opened last and, on servers with **Common folders only**, the paths of the folders you opened yourself. Smart IDE keeps only where they are, not what is in them.

Your query tabs, the server files you have open and the AI chat are not kept: they are gone when you reload the page.

## In your account

Your settings are saved to your account, so they are the same in every browser you sign in to:

- your editor settings, such as the key that runs a query and how changes are shown
- your theme
- your AI assistant choices: the AI provider, the model and **Require a data source before chat**, but never your API key
- which release notes you have seen, for **What's new**

Each tenant also remembers the connection you last used in it, by its name. When no connection is selected, for example the first time you open Smart IDE in another browser, Smart IDE selects that connection if this browser has one with the same name. Your connections themselves, their addresses and their passwords are never saved to your account.

This browser keeps a copy of your settings too, so they apply at once and still work if your account cannot be reached for a moment.

## Your MOCA password on its way

| You use | Your MOCA password goes |
|------|-------------------------|
| **Direct** | From your browser, through Smart IDE's online service, to the MOCA server. The online service uses it for that one request and never keeps it |
| **Local agent** | From your browser to the local agent, and on to the MOCA server. It never leaves your organization's network for Smart IDE's online service |

## Your GitHub token on its way

In the web app, your access token goes from your browser, through Smart IDE's online service, to GitHub, each time Smart IDE reads or saves your scripts. The online service uses it for that one request and never keeps it, nor your scripts. The desktop app sends it from your computer to GitHub. See [Use scripts](../how-to/use-scripts.md#connect-your-github-repo).

## In the desktop app

The desktop app keeps the same data, your settings included, in its own folder on your computer, and does not save your settings to your account. It protects the data with a key kept by your Mac's keychain or your Windows account. It is kept when you update or reinstall the app. See [Uninstall the desktop app](../how-to/uninstall-the-desktop-app.md) to remove it.

## With the local agent

The local agent keeps its log, statistics, certificate and autocomplete data on your computer, in your own folders, and sends none of it anywhere. An agent an administrator added for everyone keeps them in a folder of the computer that only administrators can open. See [Local agent files and logs](../reference/local-agent-files-and-logs.md) and [The agent and how it is installed](agent-and-install-types.md).

## In Smart IDE's online service

Your settings are kept there with your account, as described under [In your account](#in-your-account). Data you upload for the AI assistant is kept there too, for your tenant, until you delete it.

See [Data kept and for how long](../reference/data-kept.md) for how long each is kept.
