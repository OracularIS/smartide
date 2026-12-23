---
title: Run several agents
summary: Run more than one local agent on your computer at the same time, each with its own address, and choose which one Smart IDE uses.
section: how-to
order: 82
group: agent
keywords: several agents, more than one, second agent, instance, port, 4701, address, choose
agent: true
---

Each agent you start has a number. The first is agent 1. Start another with `--instance` and another number, and it keeps its own log and statistics, apart from the others. Agents 1 to 20 each have their own address, below; an agent with a higher number takes the first free one between 4700 and 4719.

| Agent | Started with | Its address |
|-------|--------------|-------------|
| 1 | no `--instance` | `https://localhost:4700` |
| 2 | `--instance 2` | `https://localhost:4701` |
| 3 | `--instance 3` | `https://localhost:4702` |

And so on, up to `https://localhost:4719`. If another program already uses an agent's address, the agent takes the next free one between 4700 and 4719 and shows which in its dashboard. Smart IDE finds every agent on these addresses by itself.

Do not use `--instance 0`: the desktop app uses it.

On a computer where the agent is installed for everyone, an administrator adds the agents everyone uses, each with its own number and address, and they show in the same list. See [Install the agent for everyone on a computer](install-the-agent-for-everyone.md#add-agents-that-run-for-everyone).

## Steps

1. Start your first agent as usual. See [Run the local agent](run-the-local-agent.md#start-the-agent).
2. Open a second terminal (on Windows, **Command Prompt**, not PowerShell).
3. Type the same command, followed by `--instance 2`. For example, for an agent installed for yourself:
   - On a Mac: `"$HOME/Applications/Smart IDE Agent/Smart IDE Agent" --instance 2`
   - On Windows: `"%LOCALAPPDATA%\Programs\Smart IDE Agent\Smart IDE Agent.exe" --instance 2`
4. Check that its dashboard shows **LISTENING** and its address, such as `https://localhost:4701`.
5. In Smart IDE, open **Settings**, choose **Connection**, then **Local agent**. Under **Agents**, each agent on your computer is listed as **This computer** with its port: usually **Port 4700** is agent 1 and **Port 4701** is agent 2. Each agent's dashboard shows its port under **Listening**. If one is not there yet, choose **Check again**, the round arrow next to **Agents**.
6. Choose the agent your queries should go through.

## If something goes wrong

- An agent is not in the list: check that it is running and shows **LISTENING**. If you started it with `--port` and a port outside 4700 to 4719, add it with **Add agent**. See [Add an agent by its address](run-the-local-agent.md#add-an-agent-by-its-address).
- An agent waits because its port is in use: see [Local agent problems](../reference/local-agent-problems.md#the-agent-waits-the-port-is-in-use).
