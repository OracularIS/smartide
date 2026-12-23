---
title: Smart IDE
summary: The web and desktop IDE for MOCA, with a query editor, connections, autocomplete and the AI assistant.
section: tutorials
order: 0
---

Open Smart IDE in your browser, or start the Smart IDE desktop app. This guide covers both: sign in, connect to your MOCA servers, run queries and read their results, and set up the agent.

## What's new in version 2.8.46909

Released 22 December 2026. Agent version 2.2.46910. Desktop app version 1.2.46913. Every release, newest first, is under [Release notes](release-notes/2-8-46909.md).

### Smart IDE

- When the connection drops while a command is running, Smart IDE says that the command may not have finished and offers **Run again**.
- Fixed: when the agent took a while to start, Smart IDE did not sign in to the selected server, and the server list kept saying disconnected even after a command had run.

### Agent

- When a command fails, the agent tells Smart IDE whether the command may already have reached the MOCA server or was never sent.
