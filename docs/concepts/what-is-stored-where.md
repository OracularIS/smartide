---
title: What is stored where
summary: Where MOCA Client keeps your connections, passwords and settings, and how they are protected.
section: concepts
order: 40
keywords: storage, privacy, security, password, encrypted, where, browser, desktop, local agent
---

## In your browser

Your saved connections, with their MOCA passwords, and your AI settings, with your API key, are kept in this browser. They are encrypted, and only you, signed in to MOCA Client, can open them. Another person using the same browser cannot read them, and neither can you after signing out, until you sign in again.

Your editor settings, connection mode and chosen tenant are kept in this browser too. They hold nothing secret.

Your query tabs and the AI chat are not kept: they are gone when you reload the page.

## Your MOCA password on its way

| Mode | Your MOCA password goes |
|------|-------------------------|
| **Direct** | From your browser, through MOCA Client's online service, to the MOCA server. The online service uses it for that one request and never keeps it |
| **Local Agent** | From your browser to the local agent on your computer, and on to the MOCA server. It never leaves your company's network for MOCA Client's online service |

## In the desktop app

The desktop app keeps the same data in its own folder on your computer, and protects it with a key kept by your Mac's keychain or your Windows account. It is kept when you update or reinstall the app. See [Uninstall the desktop app](../how-to/uninstall-the-desktop-app.md) to remove it.

## With the local agent

The local agent keeps its log, statistics, certificate and autocomplete data on your computer, in your own folders - an agent an administrator added for everyone keeps them in a folder of the computer that only administrators can open - and sends none of it anywhere. See [Local agent files and logs](../reference/local-agent-files-and-logs.md) and [The agent and how it is installed](agent-and-install-types.md).

## In MOCA Client's online service

Only data you upload for the AI assistant is kept there, for your tenant, until you delete it.

See [Data kept and for how long](../reference/data-kept.md) for how long each is kept.
