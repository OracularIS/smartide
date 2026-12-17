---
title: The local agent dashboard
summary: What the local agent shows in the terminal while it runs, and what its statistics mean.
section: reference
order: 71
keywords: dashboard, statistics, status, listening, activity log, uptime, success rate
agent: true
---

When you start the local agent in a terminal, it shows a dashboard that stays up to date while it runs.

## Status

The badge at the top shows **STARTING**, then **LISTENING** once the agent is ready, or **STOPPED**. The **Agent Status** panel shows:

| Line | Shows |
|------|-------|
| **Listening** | The address MOCA Client uses, for example `https://localhost:4700 (127.0.0.1:4700)`. 127.0.0.1 is your own computer, the same as localhost. When another program already used the agent's usual port, it ends with, for example, `port 4700 is taken`. If you gave a port with `--port` that another program uses, it shows **not yet - waiting for port** and the port, until that port is free |
| **TLS** | **on (self-signed certificate)**, or **off** when started with `--no-tls` |
| **Origins** | Which web addresses may use the agent: **MOCA Client's own**, and any you added with `--allow-origin` |
| **Status** | **Starting**, **Listening** or **Stopped** |
| **Uptime** | How long the agent has run this time |

## Statistics

The **Statistics** panel counts every query the agent has run on this computer since the date in its title, for example **Statistics (since 2026-10-29)**. The counts are kept when you stop and start the agent.

| Line | Means |
|------|-------|
| **Total Queries** | Queries run |
| **Successful** | Queries the MOCA server answered without an error |
| **Failed** | Queries that ended with an error. A query that finds no rows counts here too, because MOCA answers it with an error status |
| **Success Rate** | Successful queries as a share of all of them |
| **Avg Response** | How long the MOCA server took to answer, on average |

Only queries count. Signing in to a connection and loading autocomplete data do not.

To start counting again from zero, see [Local agent files and logs](local-agent-files-and-logs.md#statistics).

## Activity log

The **Activity Log** lists what the agent did, newest first, with the time: that it started, the address it listens on, and any warning or error. It does not list your queries.

## Keys

| Key | Does |
|-----|------|
| **Up arrow** and **Down arrow** | Scroll the activity log |
| **c** | Clear the activity log |
| **q** or **Ctrl+C** | Stop the agent |

## When the agent stops

The agent prints a summary: **Total Uptime**, **Queries Executed** (with the date counting began) and **Success Rate**.

## Without the dashboard

With `--headless`, the agent writes the same information as lines of text, each with the date, time and kind, such as **INFO**, **SUCCESS**, **WARNING** or **ERROR**. It starts with a summary that includes **Log File**, the full path of its log, and adds a **Query Statistics** block every 5 minutes.
