---
title: Direct or Local agent
summary: The two ways Smart IDE reaches your MOCA server, and when to use each.
section: concepts
order: 10
keywords: connection mode, direct, local agent, network, vpn, firewall, which mode, intel mac
---

Smart IDE sends your queries to your MOCA server in one of two ways, called connection modes. You choose the mode in **Settings**, under **Connection Mode**, and it applies to all your connections.

## Direct

Smart IDE's online service sends your queries straight to the MOCA server. You need nothing on your computer.

Use **Direct** when your MOCA server can be reached from the internet, for example a MOCA server hosted in the cloud.

## Local agent

A small program, the local agent, runs on your own computer. Smart IDE sends your queries to the agent, and the agent sends them to the MOCA server. Your MOCA password goes from your browser to the agent and the MOCA server only.

Use **Local Agent** when your MOCA server can be reached only from your company network or VPN. The agent can reach it because your computer can.

In the web app, when you choose **Local Agent** and no agent is running, Smart IDE shows the steps to download and start it, and to let your browser reach it. See [Install the agent](../how-to/install-the-agent.md). The agent runs on Windows and on Macs with Apple silicon (M1 or later), not on Macs with an Intel processor.

The desktop app always uses its own built-in agent, so there is nothing to choose or set up. The button at the top right says **Connected** when it is ready. If it says **Not connected**, choose it, then **Try again**.

## Which one to choose

| If your MOCA server | Use |
|---------------------|-----|
| Can be reached from the internet | **Direct** |
| Can be reached only from your company network or VPN | **Local Agent** |
| You are not sure | Try **Direct** first. If connecting fails with **Cannot reach MOCA server**, **Cannot resolve hostname** or **Connection timeout**, use **Local Agent** |

## Autocomplete in each mode

In **Local Agent** mode, the editor suggests your MOCA server's commands and tables as you type, and keeps them up to date. In **Direct** mode, it suggests only what it has already loaded in this browser. See [Autocomplete](autocomplete.md).

## Related

- [Choose a connection mode](../how-to/choose-a-connection-mode.md)
- [The agent and how it is installed](agent-and-install-types.md)
