---
title: Smart IDE
summary: The web and desktop IDE for MOCA, with a query editor, connections, autocomplete and the AI assistant.
section: tutorials
order: 0
---

Open Smart IDE in your browser, or start the Smart IDE desktop app. This guide covers both: sign in, connect to your MOCA servers, run queries and read their results, and set up the agent.

## What's new in version 2.7.46890

Released 22 December 2026. Agent version 2.2.46885. Desktop app version 1.2.46892. Every release, newest first, is under [Release notes](release-notes/2-7-46890.md).

### Smart IDE

- The connection button at the top right says Agent or Direct and explains it in a sentence. A computer icon means an agent on your computer or network, a cloud means a remote one.
- When a local agent stops, the connection button turns red and offers Try again.
- While a query runs, the Run button says so and counts the time.
- On a phone, a menu at the top left replaces the side bar, so the editor has more room.
- Fixed: when the agent you used was removed and set up again, Smart IDE offers to reconnect you even if its name is written with different capital letters.

### The desktop app

- The top bar says Connected, Starting, Updating or Not connected, and offers Try again when Smart IDE cannot connect.
- Settings leaves out Connection Mode and Downloads, because the desktop app has its own agent built in.
- While a query runs, the Run button says so and counts the time.
- Fixed: Smart IDE could stay without a connection after a problem while it was starting. It keeps trying by itself.
- Fixed: you could be signed out during a long dataset upload.
- Fixed: with Smart IDE installed for everyone on a computer, an update already downloaded still installs when downloading an even newer one fails.

### The agent

- Fixed: when several people share an agent, short commands are far less likely to wait behind other people's long-running ones.
- Fixed: setting up an agent again works when its name in your organization differs only in capital letters. It uses the existing agent instead of failing.
- Fixed: updating agents installed for everyone on a computer no longer cuts off running queries. The update waits until nobody is using the agents, for up to 17 minutes.
- Fixed: agents installed for everyone on a computer start again by themselves if an update is cut off, for example by a power cut.
- Fixed: with several agents installed, one no longer installs a version that another has already found not to start on this computer.
- Fixed: an update cut off on Windows is far less likely to leave the agent unable to start.
