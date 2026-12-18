---
title: Connection status
summary: What the connection mode and connection indicators in the window show.
section: reference
order: 25
keywords: status, connected, disconnected, connecting, indicator, top bar, status bar, mode
---

## Connection mode, at the top

The button next to your initials shows the connection mode in use:

| Shows | Means |
|-------|-------|
| **Direct** | Queries go from MOCA Client's online service to the MOCA server |
| **Local Agent**, with the agent's address, for example `localhost:4700` | Queries go through the local agent on your computer |
| **Local Agent**, with **Updating…** | The local agent is restarting with a new version. It is back in a few seconds. See [Updates](../how-to/install-the-agent.md#updates) |

Choose it to see the mode and to open **Connection settings**. On a narrow window it shows only an icon.

**Local Agent** shows the mode you chose, not whether the agent is running. To check the agent, open **Settings**, **Connection Mode**: the agents under **Agents** show their version when they answer.

## The connection, at the top

The connection picker shows the selected connection's name. In its list, an icon shows each connection's status: a signal icon when connected, a spinner while connecting, and a crossed-out signal when disconnected. **MOCA** and its address appear under the name.

## The status bar, at the bottom

| Left | Right |
|------|-------|
| **Ready**, **Running query...**, or the number of rows the last query returned and how long it took, or the query's error | The selected connection's name, with a coloured dot for its status (point at it to see the status in words). Not shown on a narrow window |
