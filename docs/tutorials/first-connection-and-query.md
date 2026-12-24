---
title: Your first connection and query
summary: Add a connection to your MOCA server, connect to it and run a query, from start to finish.
section: tutorials
order: 20
keywords: getting started, first query, connect, run, results, new user
---

This walk-through takes about five minutes. You need the address of your MOCA server and your MOCA user name and password. Ask your MOCA administrator if you do not have them.

## 1. Check how Smart IDE reaches your server

In the web app, Smart IDE starts with **Direct**, which works when your MOCA server can be reached from the internet. If your MOCA server can be reached only from your organization's network or VPN (virtual private network), you need the local agent:

1. Open **Settings**: choose the gear button at the bottom left of the window.
2. Choose **Connection**, then **Local agent**.
3. If Smart IDE says **No agent found on this computer**, choose **Install the agent** and follow [Install the agent](../how-to/install-the-agent.md).

The desktop app uses its own built-in agent, so there is nothing to set up. See [Direct or Local agent](../concepts/connection-modes.md) if you are not sure which you need.

## 2. Add the connection

1. Choose **Select connection...** at the top of the window.
2. Choose **Add your first connection**.
3. Type a **Connection Name**, for example `Example DC - Test`.
4. Type the **MOCA Server URL**, for example `https://wms.example.com/service`.
5. Type your MOCA **Username** and **Password**.
6. Choose the arrow next to **Save**, then **Validate and Save**.

When **Connection saved and tested successfully** appears, the connection is saved and selected.

![The New Connection panel with an example connection filled in](../images/new-connection.png)

## 3. Run a query

1. Click in the editor and type a MOCA command, for example `list warehouses`.
2. Press **Enter** or **F5**, or choose **Run**.

The results appear under the editor, and the status bar at the bottom shows how many rows came back and how long it took.

![A query and its results](../images/query-results.png)

## What to do next

- [Run a query](../how-to/run-a-query.md): run part of a query, comment lines, choose the run key.
- [Filter, sort and read results](../how-to/filter-sort-and-read-results.md).
- [Copy and download results](../how-to/copy-and-download-results.md).
- [Use scripts](../how-to/use-scripts.md): run ready-made MOCA scripts, or type `/` for short commands.

## If something goes wrong

- **Validation failed** with a message: see [Error messages](../reference/error-messages.md#connecting-to-a-moca-server).
- **Enter** adds a new line instead of running: your run key may be **Cmd+Enter** or **Ctrl+Enter**. See [Choose the run key](../how-to/choose-the-run-key.md).
