---
title: Local agent options
summary: Every option you can start the local agent with, and what each one does.
section: reference
order: 70
keywords: options, flags, port, tls, no-tls, headless, dashboard, origin, network, certificate, command line
agent: true
---

You add options after the command that starts the agent (see [Run the local agent](../how-to/run-the-local-agent.md#start-the-agent)). With no options, the agent starts the usual way.

| Option | What it does | If you leave it out |
|--------|--------------|---------------------|
| `--no-tls` | Uses only the connection that is not secure (HTTP). Safari cannot connect to the agent this way. You need it only when your administrator tells you to. | The agent answers both a secure (HTTPS) connection, with a certificate it makes, and, from this computer only, a connection that is not secure (HTTP). Safari needs the secure one. |
| `--port <number>` | The port the agent listens on, always this one. Use a port from 4700 to 4719, so Smart IDE finds the agent; with another port, add the agent by its address: see [Add an agent by its address](../how-to/run-the-local-agent.md#add-an-agent-by-its-address). | 4700 for the first agent, 4701 for `--instance 2`, and so on. If another program uses that port, the next free one up to 4719. |
| `--dashboard` | Shows the dashboard in the terminal. | Shown when the agent runs in a terminal. |
| `--headless` | No dashboard: the agent writes what it does to the terminal and to a log file. Use it when the agent runs without a terminal window, for example started by a script. | Used when the agent does not run in a terminal. |
| `--log <file>` | With `--headless`, where the log file goes. | See [Local agent files and logs](local-agent-files-and-logs.md). |
| `--instance <number>` | Keeps this agent's log and statistics apart, and gives it its own port, so you can run several agents. Do not use 0: the desktop app uses it. See [Run several agents](../how-to/run-several-agents.md). | 1 |
| `--allow-origin <addresses>` | Lets other web addresses use the agent, besides Smart IDE, separated by commas, for example `https://moca.example.com`. You need it only when your administrator tells you to. | Only Smart IDE can use the agent. |
| `--network` | For administrators: lets other computers use the agent, over a secure connection with your organization's certificate. Needs `--tls-cert` and `--tls-key`. See [Let other computers use an agent](../how-to/let-other-computers-use-an-agent.md). | Only this computer can use the agent. |
| `--tls-cert <file>`, `--tls-key <file>` | With `--network`: your organization's certificate for this computer and its private key. | Needed with `--network`. |
| `--allow-client <addresses>` | With `--network`: only these computers can connect, by address or range, separated by commas, for example `10.1.0.0/16`. This computer always can. | Any computer can connect. |
| `--allow-moca-host <servers>` | With `--network`: the only MOCA servers people on other computers can reach through the agent, separated by commas, for example `wms.example.com` or `wms.example.com:4500`. List a short name and a full name separately, for example `wms01:7010,wms01.example.com:7010`. | Any MOCA server, including one on the agent's own computer by its name. See [A MOCA server on the agent's own computer](../how-to/let-other-computers-use-an-agent.md#a-moca-server-on-the-agents-own-computer). |
| `--no-auto-update` | The agent runs from where it is: it does not install itself in the **Smart IDE Agent** folder and does not update itself. | The agent installs itself the first time you start it, and keeps itself up to date. See [Install the agent](../how-to/install-the-agent.md#updates). |
| `--uninstall` | Removes the agent you installed for yourself instead of starting it. Put it first, on its own or with `--purge`, which removes its files too. See [Uninstall the agent](../how-to/uninstall-the-agent.md). | The agent starts. |
| `--install-central` | For administrators: installs the agent for everyone on the computer. Put it first, on its own or with `--no-auto-update`, which turns its automatic updates off. See [Install the agent for everyone on a computer](../how-to/install-the-agent-for-everyone.md). | The agent starts. |
| `--uninstall-central` | For administrators: removes the agent installed for everyone. Put it first, on its own or with `--purge`. See [Install the agent for everyone on a computer](../how-to/install-the-agent-for-everyone.md#remove-it). | The agent starts. |
| `--add-agent <number>`, `--change-agent <number>`, `--remove-agent <number>` | For administrators, with the agent installed for everyone: add, change or remove an agent that runs for everyone, with `--port` to keep it on one port, `--network` and its options above to let other computers use it, and, for `--remove-agent`, `--purge` to remove its files too. See [Install the agent for everyone on a computer](../how-to/install-the-agent-for-everyone.md#add-agents-that-run-for-everyone) and [Let other computers use an agent](../how-to/let-other-computers-use-an-agent.md#add-an-agent-for-everyone-that-other-computers-use). | The agent starts. |
| `--list-agents` | Lists the agents added for everyone on the computer, with their port, whether other computers can use each one, whether each is running and the version. Anyone can use it. | The agent starts. |

You cannot use `--headless` and `--dashboard` together.

## Examples

Start the agent you installed for yourself on port 4701, without the dashboard. On a Mac:

```
"$HOME/Applications/Smart IDE Agent/Smart IDE Agent" --port 4701 --headless
```

On Windows, in **Command Prompt**:

```
"%LOCALAPPDATA%\Programs\Smart IDE Agent\Smart IDE Agent.exe" --port 4701 --headless
```

## The agent works only on this computer

The agent listens only on your own computer (`localhost`). Other computers on the network cannot use it, unless an administrator starts it with `--network`. See [Let other computers use an agent](../how-to/let-other-computers-use-an-agent.md).

## If something goes wrong

If the agent will not start because of an option, see [Local agent problems](local-agent-problems.md#the-agent-will-not-start-an-option-is-wrong).
