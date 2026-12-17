---
title: The agent and how it is installed
summary: What the local agent is, the ways it can be installed on a computer, and where it keeps your files.
section: concepts
order: 15
keywords: agent, local agent, install, installed, for everyone, all users, administrator, admin, several agents, instance, smart ide, desktop, folder, program files
agent: true
---

## What the agent is

The agent is a small program, the **Smart IDE Agent**, that runs on your computer. In **Local Agent** mode, MOCA Client sends your queries to it, and it passes them on to your MOCA server. Use it when your MOCA server is on your company network or VPN and MOCA Client cannot reach it on its own.

The agent works for MOCA Client on the same computer. An administrator can also start one that people on other computers use. See [Let other computers use an agent](../how-to/let-other-computers-use-an-agent.md).

The agent runs on Windows and on Macs with Apple silicon (M1 or later), not on Macs with an Intel processor. You download it in MOCA Client: **Settings**, **Connection Mode**, **Local Agent** walks you through it, and **Settings**, **Downloads** has it too.

## Which one to use

| You want | Use |
|---|---|
| To work on your own computer, with a MOCA server reached only from your company network or VPN | The desktop app, Smart IDE: it has the agent built in. Or the web app with an agent installed for yourself |
| The web app in **Local Agent** mode, on your own computer | The agent, installed for yourself |
| One install, kept by your IT team, for everyone who uses a computer | The agent or Smart IDE installed for everyone, by an administrator |
| People on other computers to use one agent, for example on a server close to your MOCA servers | An agent an administrator lets other computers use, with your organization's certificate. See [Let other computers use an agent](../how-to/let-other-computers-use-an-agent.md) |
| Nothing installed, with a MOCA server that can be reached from the internet | The web app in **Direct** mode. See **Direct or Local agent** in Help |

The agent and Smart IDE keep themselves up to date, with no administrator rights and no questions. An administrator can turn that off for an install for everyone, and you can for an agent of your own with `--no-auto-update`. You download both in MOCA Client, under **Settings**, **Downloads**.

## Ways to install it

| | Installed for yourself | Installed for everyone on a computer |
|---|---|---|
| Who installs it | You | An administrator of the computer |
| Administrator rights | Not needed | Needed to install and remove it, not to use it |
| Who starts the agent | You | No one: the agents the administrator adds start with the computer |
| Who can use it | You | Everyone who uses that computer; and, when the administrator lets other computers use an agent, everyone in your company who can reach the computer |
| Updates | Your agent updates itself, with no administrator rights and no questions | The computer updates it for everyone, with no administrator rights and no questions, unless the administrator turned that off |
| How | [Install the agent](../how-to/install-the-agent.md) | [Install the agent for everyone on a computer](../how-to/install-the-agent-for-everyone.md) |
| Removing it | You: [Uninstall the agent](../how-to/uninstall-the-agent.md) | An administrator: [Remove it](../how-to/install-the-agent-for-everyone.md#remove-it) |

Either way, the agent works the same, and MOCA Client shows it the same way in **Settings**, **Connection Mode**, **Local Agent**.

On a computer where the agent is installed for everyone, you cannot start it from there yourself: it says so. To run an agent of your own as well, install it for yourself.

The desktop app, **Smart IDE**, has its own agent built in. It starts and updates that agent by itself, so you do not install the agent to use the desktop app. You install Smart IDE for yourself, with no administrator rights, or an administrator installs it once for everyone on a Windows computer or a Mac; either way, each person's data stays their own. See **Install the desktop app for everyone on a computer** in Help.

## Where the program is

| Installed | On a Mac | On Windows |
|-----------|----------|------------|
| For yourself | `~/Applications/Smart IDE Agent`, in your own home folder | `%LOCALAPPDATA%\Programs\Smart IDE Agent` |
| For everyone | `/Library/Application Support/Smart IDE Agent`, for the whole computer | `C:\Program Files\Smart IDE Agent` |

On a Mac, `~/Library` is the **Library** folder in your own home folder, and `/Library` is the one for the whole computer. They are different folders.

## Several agents

You can run more than one agent at the same time, for example one for each MOCA server you work with. Each one has its own number, its own address and its own log. See [Run several agents](../how-to/run-several-agents.md).

## Where your files are kept

Your agent's log, statistics, certificate and autocomplete data are kept in your own folders, in a folder named `Smart IDE`, never in the program's folder. Each agent an administrator adds for everyone keeps its files in a folder of the computer that only administrators can open. The desktop app keeps its own files in the same `Smart IDE` folder. See [Local agent files and logs](../reference/local-agent-files-and-logs.md) for where that folder is and what is in it.

Removing the agent keeps these files unless you ask for them to be removed too. See [Uninstall the agent](../how-to/uninstall-the-agent.md).
