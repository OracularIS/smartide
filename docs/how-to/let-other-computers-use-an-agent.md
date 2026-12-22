---
title: Let other computers use an agent
summary: "For administrators: start a local agent that people on other computers can use, over a secure connection with your organization's certificate."
section: how-to
order: 86
group: agent
keywords: administrator, admin, network, other computers, server, shared agent, organization, everyone, add-agent, change-agent, certificate, tls-cert, tls-key, allow-client, allow-moca-host, MOCA server, same computer, firewall
agent: true
---

A local agent normally serves only the computer it runs on. An administrator can start one that people on other computers use too, for example on a server close to the MOCA servers. The agent then accepts connections from the network, always over a secure (HTTPS) connection with your organization's certificate.

There are two ways:

- Add it as one of the agents for everyone on the computer, so it starts with the computer, even when no one is signed in, and every Smart IDE user in your organization who can reach the computer can use it. See [Add an agent for everyone that other computers use](#add-an-agent-for-everyone-that-other-computers-use).
- Start it yourself from an agent installed for yourself. It runs while you keep it running. See [Start the agent for other computers](#start-the-agent-for-other-computers).

## What you need

- A certificate for the computer the agent runs on, issued by your organization, with the names people will type to reach it, such as `agent-host.example.com`, and its private key. Both are files in PEM format. The certificate file holds the computer's certificate first, then any intermediate certificates.
- The private key file readable only by the account that starts the agent. On a Mac or Linux, run `chmod 600 <key file>`. On Windows, make sure groups such as **Users** or **Everyone** cannot read it.
- Your organization's certificate authority trusted on each person's computer, so their browser trusts the agent's certificate. Most organizations already do this for their own websites.

## Allow the agent through the firewall

The agent never changes the firewall: allow its port yourself. Do this before you start the agent for other computers the first time. On Windows, a program that first accepts connections on a public network can be blocked without any question, and a block wins over an allow added later.

- On Windows, in **Command Prompt** with **Run as administrator**: `netsh advfirewall firewall add rule name="Smart IDE Agent 4700" dir=in action=allow protocol=TCP localport=4700`. Use the agent's port, and one rule for each agent. If the agent was started first, open **Windows Defender Firewall with Advanced Security**, **Inbound Rules**, and delete the **Block** rules for **Smart IDE Agent**.
- On a Mac, open **System Settings**, **Network**, **Firewall**, **Options**, and allow incoming connections for the agent. A new version of the agent may ask again after it updates itself.

## Start the agent for other computers

1. Open a terminal on the computer the agent runs on (on Windows, **Command Prompt**, not PowerShell).
2. Start the agent with `--network`, the certificate and its key, giving the full path of each file:

   ```
   "<agent program>" --network --tls-cert "<certificate file>" --tls-key "<key file>"
   ```

3. To let only some computers connect, add `--allow-client` with their addresses or ranges, separated by commas, for example `--allow-client 10.1.0.0/16,10.2.3.4`. The computer the agent runs on can always use it. Without `--allow-client`, any computer that can reach the agent may use it through Smart IDE. The agent refuses requests that do not come from Smart IDE, which stops web pages of other sites, but a program on another computer can pretend to be Smart IDE: `--allow-client` is the way to limit which computers may connect.
4. To let people on other computers reach only your MOCA servers, add `--allow-moca-host` with their names, separated by commas, for example `--allow-moca-host wms.example.com,wms-test.example.com:4500`. List each name people use: a short name and a full name are separate, for example `wms01:7010,wms01.example.com:7010`. Without `--allow-moca-host`, people reach any MOCA server, including one on the agent's own computer. See [A MOCA server on the agent's own computer](#a-moca-server-on-the-agents-own-computer).
5. Check that the dashboard shows **Network** with the addresses other computers use, such as `https://agent-host.example.com:4700`, the certificate under **TLS**, and under **MOCA** the servers people on other computers can reach. With a wildcard certificate, such as one for `*.example.com`, the agent shows the computer's own name when it is in that domain, such as `https://agent-host.example.com:4700`. If the computer has only a short name, the agent adds the domain to it and says that people can use that address only if your DNS has the name. If the computer's name is in another domain, the agent shows no name for the wildcard and says so: people use the name your DNS gives the computer in the certificate's domain. If the certificate cannot be used, the agent does not start and says why. See [If something goes wrong](#if-something-goes-wrong).

## A MOCA server on the agent's own computer

You can install the agent on the MOCA server itself, so that people on other computers get autocomplete and query statistics for that server through it. Nothing extra is needed: people use the server's usual name in Smart IDE.

For example, with the agent on a computer named `wms01`, both of these work:

- `http://wms01:7010/service`
- `http://wms01.example.com:7010/service`

The agent still never reaches, for people on other computers:

- `localhost`, `127.0.0.1`, or any name that leads only to them. Some computers list their own name as `127.0.0.1` or `127.0.1.1` in their hosts file (`/etc/hosts` on Linux and Mac, `C:\Windows\System32\drivers\etc\hosts` on Windows). Remove that line, or the agent refuses the name.
- The ports agents use: 4700 to 4719, the agent's `--port`, and the port of each agent added for everyone on the computer.
- Any address that does not end in `/service`, or that has a `?` and more after it.

If the agent cannot read the agents added for everyone on the computer, it does not reach a server on its own computer until it can. See [If something goes wrong](#if-something-goes-wrong).

**Keep in mind:** people who can connect to the agent can send MOCA requests to any program on the agent's computer that accepts connections from the network, even one its own firewall would block for them. On a shared network, use `--allow-client` to choose which computers may connect, and `--allow-moca-host` to name your MOCA servers.

## Add an agent for everyone that other computers use

First install the agent for everyone on the computer. See [Install the agent for everyone on a computer](install-the-agent-for-everyone.md). Then, in a terminal opened as an administrator:

1. Add the agent with `--network`, the certificate and its key, giving the full path of each file:
   - On Windows: `"C:\Program Files\Smart IDE Agent\Smart IDE Agent.exe" --add-agent 1 --network --tls-cert "<certificate file>" --tls-key "<key file>"`
   - On a Mac: `sudo "/Library/Application Support/Smart IDE Agent/Smart IDE Agent" --add-agent 1 --network --tls-cert "<certificate file>" --tls-key "<key file>"`
2. Add `--allow-client` and `--allow-moca-host` at the end if you want them, as in [Start the agent for other computers](#start-the-agent-for-other-computers).
3. Check that it says **Added agent 1**, **on the network**, and the names and end date of the certificate.
4. Allow the agent's port through the firewall, as in [Allow the agent through the firewall](#allow-the-agent-through-the-firewall). On Windows nothing asks: other computers cannot reach the agent until you add the rule.

The agent keeps its own copy of the certificate and key, which only it and administrators can read, so you can delete or move the files you gave. The files must not be reached through a shortcut or link, such as `/tmp` on a Mac: give the folder where they really are.

- To give the agent a renewed certificate: `--change-agent 1 --network --tls-cert "<certificate file>" --tls-key "<key file>"`. The agent starts again with it at once.
- To change its other options and keep its certificate: `--change-agent 1 --network` and the options it should have.
- To let only this computer use it again: `--change-agent 1` without `--network`. Its copy of the certificate is removed.
- `--list-agents` shows **yes** under **NETWORK** for an agent other computers can use.

## What each person does

Give each person the agent's computer name and port, such as `agent-host.example.com:4700`. The name must be one of those on the certificate, and their computer must trust the certificate.

They add the agent in Smart IDE:

1. Open **Settings**, choose **Connection**, then **Local agent**.
2. Choose **Add agent**, or **Add by address** when no agent was found.
3. In **Agent address**, type the computer name and port, then choose **Add**. If the browser asks for permission, choose **Allow**.

Smart IDE adds the agent once it answers, and chooses it. See [Add an agent by its address](run-the-local-agent.md#add-an-agent-by-its-address).

Their MOCA user name and password travel to the agent over the secure connection, and the agent keeps none of them.

## If something goes wrong

- The agent says **--network needs the organization's certificate**: add `--tls-cert` and `--tls-key`.
- The agent says **--network serves HTTPS only**: leave out `--no-tls`.
- The agent says the certificate **expired**, **is not valid until** a date, or **names no host name or address**: ask for a new certificate with the names people use.
- The agent says the private key is **readable by others**: make it readable only by the account that starts the agent, or by you when you add an agent for everyone, as in [What you need](#what-you-need).
- Adding an agent for everyone says a file is **a symbolic link** or **reached through a link**: give the path of the folder where the file really is.
- Changing an agent for everyone says it **has no copy of the organization's certificate**: add `--tls-cert` and `--tls-key`.
- The agent says the certificate and key **cannot be used together**: the key belongs to another certificate. Use the pair that was issued together.
- Signing in or a query from another computer ends with **The local agent does not reach** the server **for other computers**, followed by the reason:
  - **it is not one of the MOCA servers the agent is allowed to reach**: the server is not in `--allow-moca-host`. Add it to the list if it should be reachable.
  - **the URL names the agent's own computer in a way only that computer can use**: the connection uses `localhost`, `127.0.0.1`, a name that leads only to them, or a port agents use. Use the server's network name and its own port, such as `http://wms01:7010/service`. See [A MOCA server on the agent's own computer](#a-moca-server-on-the-agents-own-computer). Otherwise connect to that server with **Direct**.
  - **the agent cannot read which ports the agents added for everyone on that computer use**: the server runs on the agent's own computer, and the agent does not reach it while it cannot read the agents added for everyone on that computer, since one of them could be listening on that port. If the server is listed in `--allow-moca-host` and the agent already could not read them when it started, the **MOCA** line on the dashboard says why; otherwise the dashboard does not show it. Run `--list-agents` on that computer, and correct or remove an agent it cannot read.
  - **its address is one the agent never reaches for other computers**: the server's name leads to an address that is never allowed, such as a cloud provider's internal address. Check the URL.
  - **other computers reach only a MOCA server's address**: the URL does not end in `/service`, or has a `?` and more after it. Correct the URL in the connection, such as `http://wms.example.com:4500/service`.
  - **its URL is not an http or https address**: correct the URL in the connection.

  An agent started with `--headless`, or added for everyone, also writes the full reason in its log, with the address it found for the server. With the dashboard, the full reason is not kept. See [Local agent files and logs](../reference/local-agent-files-and-logs.md).
- Autocomplete from another computer says it **needs your MOCA user name and password**: the connection must have them saved, since the agent signs in to the MOCA server before it shares autocomplete data with another computer.
- People cannot reach the agent, or adding it ends with **No secure answer from** its address: check that the firewall allows its port, that their computer's address is in `--allow-client` if you gave it (the agent writes **Refused a connection from** and the address), that their computer trusts the certificate, and that they typed one of the names on it.
