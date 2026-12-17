---
title: Local agent files and logs
summary: What the local agent keeps on your computer, where, and for how long.
section: reference
order: 72
keywords: files, log, logs, folder, statistics, reset, certificate, autocomplete, cache, delete, where
agent: true
---

The local agent keeps its files in two folders, `config` and `data`, inside a folder named `Smart IDE` in your own folders. An agent an administrator added for everyone on the computer keeps its files in a folder of the computer that only administrators can open.

- On a Mac, both are in `~/Library/Application Support/Smart IDE`. In Finder, choose **Go**, then **Go to Folder**, and paste that path.
- On Windows, `config` is in `%LOCALAPPDATA%\Smart IDE` and `data` is in `%APPDATA%\Smart IDE`. Paste either path into the File Explorer address bar.

The surest way to find the log: start the agent with `--headless`. It prints the full path of its log as **Log File** when it starts.

## What is in the folder

| Folder or file | What it holds |
|----------------|---------------|
| `config/local-1` | The agent's log and statistics. With `--instance 2` it is `local-2`, and so on. The desktop app's agent uses `local-0`. |
| `config/local-1/agent.log` | The log, written only with `--headless`: when the agent started and stopped, its statistics, and each request it served, with the MOCA server's address, the user name it signed in with and why a request failed. The address is shown without any user name, password or token written into it, and the log never holds a password or session. With the dashboard, no log file is written. When it reaches 10 MB, it is renamed `agent.log.1` and a new log starts; the one before that is `agent.log.2`. Older logs are deleted. |
| `config/local-1/query-stats.json` | The statistics: how many queries ran and how many succeeded, and how long they took. No query text, user name or server name. |
| `config/local-cert` | The agent's certificate, for its secure (HTTPS) connection. |
| `data/Servers` | Autocomplete data: the commands, tables and columns of each MOCA server you connected to. |

Nothing in the folder is sent anywhere.

## How long things are kept

- **Statistics** are kept until you delete them.
- **Autocomplete data** for a server is refreshed in the background when it is more than a day old, and deleted when it has not been refreshed for 7 days. It is loaded again the next time you connect.
- **The certificate** is valid for one year, then the agent makes a new one.

## Statistics

To start the counts again from zero:

1. Stop the agent.
2. Delete `query-stats.json` in the agent's `config/local-1` folder (or `local-2` and so on, if you use `--instance`).
3. Start the agent again.

If the agent cannot read the file, it starts again from zero by itself and says so in its activity log.

## Removing the agent

See [Uninstall the agent](../how-to/uninstall-the-agent.md), which says how to keep these files or remove them too.
