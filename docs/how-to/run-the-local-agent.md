---
title: Run the local agent
summary: Start the installed local agent, choose it in Smart IDE, and stop it.
section: how-to
order: 80
group: agent
keywords: local agent, start, run, choose, pick, stop, terminal, command prompt, firewall, vpn
agent: true
---

Once the agent is installed, you start it each time you want to use it. If it is not installed yet, see [Install the agent](install-the-agent.md).

## Start the agent

1. Make sure your computer can reach the MOCA server, for example that you are on the VPN.
2. Open a terminal (on Windows, **Command Prompt**, not PowerShell) and type the command:

   - On a Mac: `"$HOME/Applications/Smart IDE Agent/Smart IDE Agent"`
   - On Windows: `"%LOCALAPPDATA%\Programs\Smart IDE Agent\Smart IDE Agent.exe"`

   If an administrator installed the agent for everyone on the computer, you do not start it: choose one of the agents they added, as in [Choose the agent in Smart IDE](#choose-the-agent-in-smart-ide). To run your own as well, install it for yourself first. See [Install the agent](install-the-agent.md).

3. Check that the dashboard shows **LISTENING** and the agent's address, usually `https://localhost:4700`. If another program already uses that port, the agent picks the next free one, such as `https://localhost:4701`, and says so. See [The local agent dashboard](../reference/local-agent-dashboard.md).

Keep the terminal open while you work. The agent stops when you close it. To run more than one agent, see [Run several agents](run-several-agents.md).

## Choose the agent in Smart IDE

1. In Smart IDE, open **Settings** and choose **Connection**.
2. Choose **Local agent**. Your browser may ask whether Smart IDE may access apps and services on this device: choose **Allow**. In Safari, trust the agent's certificate instead: see [Trust the local agent's certificate](trust-the-local-agent-certificate.md).
3. Under **Agents**, choose your agent. An agent on your computer is listed as **This computer** with its port, such as **Port 4700**, and its version. If it is the only one, Smart IDE chooses it for you the first time.

If your agent is not in the list yet, choose **Look again**, the round arrow next to **Agents**. If Smart IDE says **No agent found on this computer**, choose **Check again**.

Your queries go through the agent you chose. The connection button at the top right shows **Agent** and **This computer**. Smart IDE keeps your choice, even when that agent stops answering.

## Add an agent by its address

Smart IDE finds the agents on your computer that use ports 4700 to 4719. Add any other agent yourself: one on another computer, or one on your computer with another port.

For an agent on another computer, ask your administrator for its name and port. Your computer must trust the agent's certificate, which your IT team usually takes care of.

1. In **Settings**, **Connection**, choose **Local agent**.
2. Choose **Add agent**, or **Add by address** when no agent was found.
3. In **Agent address**, type the computer name and port, such as `build-pc:4700`. For another port on your own computer, type `localhost` and the port, such as `localhost:4720`.
4. Choose **Add**. If your browser asks for permission, choose **Allow**.

Smart IDE adds the agent once it answers, and chooses it for you. An agent on another computer is listed under its computer name, with **On your network** and its port. To take an agent you added off the list, choose the bin button next to it.

> [!IMPORTANT]
> Only add agents your administrator tells you about: Smart IDE sends your MOCA user name and password to the agent you choose.

## Stop the agent

1. Go to the terminal where the agent runs.
2. Press **q**, or **Ctrl+C**.

The agent waits up to 5 seconds for running queries to finish, then shows a summary of its statistics.

To remove the agent from your computer, see [Uninstall the agent](uninstall-the-agent.md).

## If something goes wrong

- Your agent is not in the list, shows **Not running**, or Smart IDE says **The agent you chose is not answering**: check that the agent is still running, and that you chose **Allow** when your browser asked. In Safari, check that you trusted its certificate. See [Local agent problems](../reference/local-agent-problems.md#moca-client-cannot-reach-the-agent).
- Adding an agent ends with **No secure answer from** or **No agent answers at** its address: see [Adding an agent](../reference/error-messages.md#adding-an-agent).
- For other problems, see [Local agent problems](../reference/local-agent-problems.md).
