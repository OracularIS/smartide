---
title: Choose a connection mode
summary: "Pick how Smart IDE reaches your MOCA server: directly, or through the local agent on your computer."
section: how-to
order: 40
group: connections
keywords: connection mode, direct, local agent, settings, switch mode
---

Not sure which mode you need? See [Direct or Local agent](../concepts/connection-modes.md).

## Steps

1. Open **Settings**: choose the gear button at the bottom left of the window.
2. Choose **Connection Mode**.
3. Choose **Direct** or **Local Agent**. The change applies at once.
4. For **Local Agent**: if Smart IDE shows **Set up the agent on this computer**, no agent is running yet. Follow its steps, or see [Install the agent](install-the-agent.md). If the agent is installed but not running, start it: see [Run the local agent](run-the-local-agent.md).
5. For **Local Agent**, Smart IDE finds the agent on your computer. The first time, your browser asks whether Smart IDE may access apps and services on this device: choose **Allow**. The first time, if only one agent answers, Smart IDE selects it; if more than one, choose yours under **Agents**. After that, Smart IDE keeps your choice: if your agent stops answering, it says so, and you choose again. See [Choose the agent](run-the-local-agent.md#choose-the-agent-in-moca-client).
6. Close **Settings** and run a query to check that it works.

The mode is saved for you in this browser and applies to all your connections. The connection button at the top right shows the mode in use: **Direct** or **Agent**. Choose it, then **Change**, to come back to this page of **Settings**. If your agent stops, the button turns red: start the agent, then choose **Try again**.

![Settings, Connection Mode, with Direct chosen](../images/connection-mode.png)

> [!NOTE]
> The desktop app always uses its own built-in agent, so there is nothing to set up and no **Connection Mode** in its **Settings**.

## If something goes wrong

- Your agent is not listed, Smart IDE says the agent you chose is not answering, or queries fail with **Failed to fetch**: the agent is not running, or your browser is not allowed to reach it. See [Local agent problems](../reference/local-agent-problems.md#moca-client-cannot-reach-the-agent).
- **Direct** is chosen and connecting fails with **Cannot reach MOCA server**: your server may be reachable only from your company network. Use **Local Agent**.
- See [Error messages](../reference/error-messages.md) for other messages.
