---
title: Direct or Local agent
summary: The two ways Smart IDE reaches your MOCA server, and when to use each.
section: concepts
order: 10
keywords: connection, connection mode, direct, local agent, network, vpn, firewall, which mode, intel mac
---

Smart IDE can send your queries to your MOCA server directly or through an agent. In the web app, you choose which in **Settings**, **Connection**, and your choice applies to all your connections.

## Direct

Smart IDE's online service sends your queries straight to the MOCA server. You need nothing on your computer.

Use **Direct** when your MOCA server can be reached from the internet, for example a MOCA server hosted in the cloud.

## Local agent

A small program, the local agent, runs on your own computer. Smart IDE sends your queries to the agent, and the agent sends them to the MOCA server. Your MOCA password goes from your browser to the agent and the MOCA server only.

Use **Local agent** when your MOCA server can be reached only from your organization's network or VPN. The agent can reach it because your computer can.

The agent can also run on another computer on your network, when your administrator sets one up. See [Let other computers use an agent](../how-to/let-other-computers-use-an-agent.md).

In the web app, when you choose **Local agent** and no agent is running, Smart IDE says **No agent found on this computer** and offers **Install the agent**. See [Install the agent](../how-to/install-the-agent.md). The agent runs on Windows and on Macs with Apple silicon (M1 or later), not on Macs with an Intel processor.

The desktop app always uses its own built-in agent, so there is nothing to choose or set up. The button at the top right says **Connected** when it is ready. If it says **Not connected**, choose it, then **Try again**.

## Which one to choose

| If your MOCA server | Use |
|---------------------|-----|
| Can be reached from the internet | **Direct** |
| Can be reached only from your organization's network or VPN | **Local agent** |
| You are not sure | Try **Direct** first. If connecting fails with **Cannot reach MOCA server**, **Cannot resolve hostname** or **Connection timeout**, use **Local agent** |

## Autocomplete with each one

With **Local agent**, the editor suggests your MOCA server's commands and tables as you type, and keeps them up to date. With **Direct**, it suggests only what it has already loaded in this browser. See [Autocomplete](autocomplete.md).

## Related

- [Choose Direct or Local agent](../how-to/choose-a-connection-mode.md)
- [The agent and how it is installed](agent-and-install-types.md)
