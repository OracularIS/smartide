---
title: Local agent problems
summary: What a local agent message or problem means, and what to do about it.
section: reference
order: 73
keywords: troubleshooting, error, cannot connect, port in use, port taken, failed to fetch, not running, not reachable, not answering, agent list
agent: true
---

## MOCA Client cannot reach the agent

You see one of these:

- In **Settings**, **Connection**, with **Local agent** chosen, Smart IDE says **No agent found on this computer** or **The agent you chose is not answering**, or your agent shows **Not running** or is not in the list.
- The connection button at the top right is red and says **Not running**.
- A query ends with **Failed to fetch**, **NetworkError when attempting to fetch resource** or **Load failed**, and a **Connection error** message may appear.

Your browser shows the same message for each of the causes below, so check them in order:

1. Check that the agent is running and its dashboard shows **LISTENING**. If not, start it. See [Run the local agent](../how-to/run-the-local-agent.md).
2. Check that Smart IDE may reach the agent. The first time, your browser asks whether Smart IDE may access apps and services on this device. If you chose **Block**, allow it again: select the icon at the left of the address bar, open the site settings, and set the permission for apps and services on this device (or the local network) to **Allow**. If your organization manages your browser, your IT team can allow it for everyone: see [Install the agent for everyone](../how-to/install-the-agent-for-everyone.md#let-browsers-reach-the-agent-without-asking).
3. Open **Settings** and choose **Connection**. Check that the agent you chose under **Agents** has the port the dashboard shows under **Listening**. If you started the agent with a port outside 4700 to 4719, Smart IDE does not find it: add it by its address. For an agent on another computer, ask your administrator for its name and port. See [Add an agent by its address](../how-to/run-the-local-agent.md#add-an-agent-by-its-address).
4. In Safari, for an agent on your own computer, trust its certificate again: open `https://localhost:4700/health`, with the port the dashboard shows, and continue to the page. For an agent on another computer, never continue past a certificate warning: ask your IT team. Safari uses only the secure connection, and the agent started with `--no-tls` has none. See [Trust the local agent's certificate](../how-to/trust-the-local-agent-certificate.md).
5. Choose **Check again** or **Look again** on the **Connection** page, or **Try again** on the connection button.

## The agent waits: the port is in use

You started the agent with `--port`, and it shows **Port 4700 cannot be used now - another program holds it**. The agent keeps running and starts listening as soon as the port is free.

Another program, or another copy of the agent, already uses that port. Do one of these:

1. Close the other program, or the other copy of the agent.
2. Or start the agent without `--port`: it then picks a free port by itself, from 4700 to 4719, and Smart IDE finds it there.

## The agent will not start: an option is wrong

| Message | What to do |
|---------|------------|
| **--headless and --dashboard cannot be used together** | Use one of them. |
| **--dashboard needs a terminal** | Start the agent in a terminal, or use `--headless`. |
| **--allow-origin ... is not an origin** | Give a full web address, such as `https://moca.example.com`. |
| **... is for --network only**, **--network needs the organization's certificate**, **--network serves HTTPS only**, or a message about the certificate or key | See [Let other computers use an agent](../how-to/let-other-computers-use-an-agent.md#if-something-goes-wrong). |
| **flag provided but not defined** | The option is misspelled. See [Local agent options](local-agent-options.md). |
| **unexpected argument** | Everything after the agent file's name must be an option that starts with `--`. See [Local agent options](local-agent-options.md). |

## The agent cannot reach the MOCA server

A query or a connection ends with **Cannot reach MOCA server at** the server's name, or **Connection timeout to** the server's name.

1. Check that your computer is on the network or VPN the MOCA server is on.
2. Check the server address in the connection.
3. Ask your MOCA administrator whether the server is running.

## Statistics will not be kept

You see **Query statistics will not be kept after this run** in the activity log, because another agent is using the same folder.

Two agents run with the same instance number. Do one of these:

1. Stop one of the agents.
2. Or start it with another `--instance` number. It then has its own port too.

## Statistics start again from zero

You see **Query statistics start again from zero**. The agent could not read its statistics file, so it counts from zero from now on and keeps the new counts. Nothing else is affected.

## If none of this helps

1. Stop the agent.
2. Start it again with `--headless` added.
3. Send the log file to your Smart IDE administrator. See [Local agent files and logs](local-agent-files-and-logs.md). The log holds no passwords or query text.
