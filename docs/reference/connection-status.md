---
title: Connection status
summary: What the connection button, the connection picker and the status bar show.
section: reference
order: 25
keywords: status, connected, not connected, disconnected, connecting, starting, updating, not running, indicator, top bar, status bar, direct, agent
---

## The connection button, at the top right

The button next to your initials shows how your queries reach the MOCA server. Choose it to read what it means and what to do next.

### In the web app

| Shows | Means |
|-------|-------|
| **Direct** | Queries go to the MOCA server with no agent in between |
| **Agent**, with **This computer** | Queries go through the local agent on your computer |
| **Agent**, with a computer's name | Queries go through a local agent on that computer, on your network |
| **Agent**, with **Updating…** | The agent is restarting with a newer version. It is back in a few seconds. See [Updates](../how-to/install-the-agent.md#updates) |
| **Agent**, with **Not running**, in red | The agent does not answer. Start it, then choose the button and **Try again**. See [Local agent problems](local-agent-problems.md#moca-client-cannot-reach-the-agent) |

To choose another way to connect, choose the button, then **Change**: **Settings** opens at **Connection**.

On a narrow window the button shows less, down to only an icon.

### In the desktop app

| Shows | Means |
|-------|-------|
| **Connected** | Smart IDE is ready to run queries |
| **Starting…** | Smart IDE is starting. This takes a few seconds after you open the app |
| **Updating…** | Smart IDE is updating itself. It is back in a moment |
| **Not connected**, in red | Smart IDE could not start its connection. Choose the button, then **Try again** |

## The connection, at the top

The connection picker shows the selected connection's name. In its list, an icon shows each connection's status: a signal icon when connected, a spinner while connecting, and a crossed-out signal when disconnected. **MOCA** and its address appear under the name.

## The status bar, at the bottom

| Left | Right |
|------|-------|
| **Ready**, **Running…** with the time so far, **Stopped waiting after** or **Connection lost after** a time, or the number of rows the last query returned and how long it took, or the query's error | The selected connection's name, with a coloured dot for its status (point at it to see the status in words). Not shown on a narrow window |

In **Server files**, the left shows what is being done, such as **Saving…**, or the open file's size and when it was changed. For a CSV file, it shows the number of rows and columns. The progress of an upload or a search shows in the list of files, with **Stop**.
