---
title: Run the local agent
summary: Start the installed local agent, choose it in MOCA Client, and stop it.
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

   If an administrator installed the agent for everyone on the computer, you do not start it: choose one of the agents they added (see below). To run your own as well, install it for yourself first. See [Install the agent](install-the-agent.md).

3. Check that the dashboard shows **LISTENING** and the agent's address, usually `https://localhost:4700`. If another program already uses that port, the agent picks the next free one, such as `https://localhost:4701`, and says so. See [The local agent dashboard](../reference/local-agent-dashboard.md).

Keep the terminal open while you work. The agent stops when you close it. To run more than one agent, see [Run several agents](run-several-agents.md).

## Choose the agent in MOCA Client

1. In MOCA Client, open **Settings** and choose **Connection Mode**.
2. Choose **Local Agent**. Under **Agents**, MOCA Client lists the agents running on your computer, with each agent's name, address and version. If yours is not there yet, choose **Refresh**, or **Check again** if MOCA Client shows **Set up the agent on this computer**. The first time, your browser asks whether MOCA Client may access apps and services on this device: choose **Allow**.
3. The first time, when only one agent answers, MOCA Client chooses it for you. With more than one, choose your agent in the list. MOCA Client keeps your choice from then on, even if that agent stops answering. The one you chose is highlighted.

If the agent is not in the list, type its address under **Connect to an agent by its address** and choose **Add**:

- An agent on your computer started on a port outside 4700 to 4719: its address with `localhost`, such as `https://localhost:4720`.
- An agent on another computer, set up by your administrator: the address they give you, such as `https://agent-host.example.com:4700`. It must start with `https://`, so your MOCA password travels over a secure connection. See [Let other computers use an agent](let-other-computers-use-an-agent.md).

Only add addresses your administrator gives you: MOCA Client sends your MOCA user name and password to the agent you choose. MOCA Client keeps it in the list for you and chooses it. To take it off the list, choose the bin button next to it.

Your queries now go through the agent. The connection status at the top of the window shows **Local Agent**.

## Stop the agent

1. Go to the terminal where the agent runs.
2. Press **q**, or **Ctrl+C**.

The agent waits up to 5 seconds for running queries to finish, then shows a summary of its statistics.

To remove the agent from your computer, see [Uninstall the agent](uninstall-the-agent.md).

## If something goes wrong

- Your agent is not in the list, or MOCA Client says **The agent you chose is not answering**: check that the agent is still running, and that you allowed MOCA Client to access apps and services on this device when your browser asked. In Safari, check that you trusted its certificate. See [Local agent problems](../reference/local-agent-problems.md#moca-client-cannot-reach-the-agent).
- For other problems, see [Local agent problems](../reference/local-agent-problems.md).
