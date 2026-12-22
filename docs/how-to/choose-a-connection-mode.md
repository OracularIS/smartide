---
title: Choose Direct or Local agent
summary: "Pick how Smart IDE reaches your MOCA server: directly, or through a local agent."
section: how-to
order: 40
group: connections
keywords: connection, connection mode, direct, local agent, settings, switch mode
---

Not sure which one you need? See [Direct or Local agent](../concepts/connection-modes.md).

## Steps

1. Open **Settings**: choose the gear button at the bottom left of the window.
2. Choose **Connection**.
3. Choose **Direct** or **Local agent**. The change applies at once.
4. For **Local agent**, choose your agent under **Agents**. Your browser may ask whether Smart IDE may access apps and services on this device: choose **Allow**. If Smart IDE says **No agent found on this computer**, see [If no agent is found](#if-no-agent-is-found).
5. Close **Settings** and run a query to check that it works.

![Settings, Connection, with Direct chosen](../images/connection-mode.png)

Your choice is saved in this browser and applies to all your connections. The connection button at the top right shows it: **Direct** or **Agent**. To come back to this page of **Settings**, choose that button, then **Change**.

> [!NOTE]
> The desktop app always uses its own built-in agent, so there is nothing to set up and no **Connection** in its **Settings**.

## If no agent is found

The page offers three buttons:

- **Install the agent** opens **Downloads**, where you get the agent. See [Install the agent](install-the-agent.md).
- **Check again** looks for an agent again. Use it after you start the agent. See [Run the local agent](run-the-local-agent.md).
- **Add by address** adds an agent on another computer. See [Add an agent by its address](run-the-local-agent.md#add-an-agent-by-its-address).

If the agent is running and still not found, your browser is not allowed to reach it. In Chrome, Edge or Firefox, choose **Allow** when it asks. Safari does not ask: it needs the agent's certificate instead. See [Trust the local agent's certificate](trust-the-local-agent-certificate.md).

## If something goes wrong

- Your agent shows **Not running**, Smart IDE says **The agent you chose is not answering**, or queries fail with **Failed to fetch**: see [Local agent problems](../reference/local-agent-problems.md#moca-client-cannot-reach-the-agent).
- The connection button turns red and says **Not running**: start the agent, then choose the button and **Try again**.
- With **Direct**, connecting fails with **Cannot reach MOCA server**: your server may be reachable only from your organization's network. Use **Local agent**.
- See [Error messages](../reference/error-messages.md) for other messages.
