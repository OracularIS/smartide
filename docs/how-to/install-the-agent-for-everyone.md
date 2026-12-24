---
title: Install the agent for everyone on a computer
summary: "For administrators: install the local agent once for every person who uses a Windows or Mac computer, add agents that run for everyone, and control updates."
section: how-to
order: 85
group: agent
keywords: administrator, admin, all users, everyone, shared computer, install-central, uninstall-central, add-agent, remove-agent, list-agents, service, start with the computer, program files, deployment, silent, updates off
agent: true
---

An administrator of a Windows or Mac computer can install the agent once for everyone who uses it. The program is then kept where only administrators can change it, and the computer keeps it up to date. The administrator then adds the agents that run for everyone: each starts with the computer, even when no one is signed in, and starts again if it stops. People use these agents; they do not start the agent from it themselves. Installing, adding and removing need administrator rights; using an agent does not.

## Install it

1. Download the agent file for the computer, in Smart IDE: **Settings**, **Downloads**. See [Get the agent](install-the-agent.md#get-the-agent).
2. Open a terminal as an administrator, in the folder that holds the agent file:
   - On Windows, open **Command Prompt** with **Run as administrator**, and go to the folder, for example `cd %USERPROFILE%\Downloads`.
   - On a Mac, if the folder holds `smart-ide-agent-darwin-arm64.zip` rather than `smart-ide-agent-darwin-arm64`, double-click the ZIP file to open it. Then right-click the folder in Finder and choose **New Terminal at Folder**.
3. Install it for everyone:
   - On Windows: `.\smart-ide-agent-windows-amd64.exe --install-central`
   - On a Mac: `sudo ./smart-ide-agent-darwin-arm64 --install-central`, then type your password.
4. Check that it says **Installed the Smart IDE Agent** and the version, followed by how to add agents.

You can delete the file you downloaded afterwards.

## Add agents that run for everyone

Add each agent with a number from 1 to 20. Agent 1 uses port 4700, agent 2 port 4701, and so on; if another program already uses that port, the agent takes the next free one from 4700 to 4719.

1. Open a terminal as an administrator, as for the install.
2. Add the agent:
   - On Windows: `"C:\Program Files\Smart IDE Agent\Smart IDE Agent.exe" --add-agent 1`
   - On a Mac: `sudo "/Library/Application Support/Smart IDE Agent/Smart IDE Agent" --add-agent 1`
3. Check that it says **Added agent 1** and where its files are.

To keep an agent on one port, add `--port` and the port at the end, for example `--add-agent 2 --port 4710`. Two agents cannot be given the same port.

Each agent runs on its own, under an account of its own with no rights beyond its own files, which only administrators can open. Everyone who uses the computer can use it: Smart IDE finds it, and each person's browser asks once whether Smart IDE may access apps and services on this device. With more than one agent, each person chooses one in Smart IDE. In Safari, each person trusts its certificate once instead. See [Trust the local agent's certificate](trust-the-local-agent-certificate.md).

An agent added for everyone can also serve people on other computers in your organization, with your organization's certificate. See [Let other computers use an agent](let-other-computers-use-an-agent.md#add-an-agent-for-everyone-that-other-computers-use).

### Let browsers reach the agent without asking

Chrome, Edge and Firefox ask each person once whether Smart IDE may access apps and services on this device, the first time Smart IDE finds an agent. If your organization manages its browsers, you can allow Smart IDE for everyone, so no one is asked:

| Browser | Policy | Value |
|---|---|---|
| Chrome and Edge | **LocalNetworkAccessAllowedForUrls**, with Group Policy, Intune or your device management tool | Smart IDE's address as your browser shows it, starting with `https://` and ending with the site name, with nothing after it |
| Firefox (145 or later) | **LocalNetworkAccess**, with **SkipDomains** | The site name of Smart IDE's address alone, without `https://` |

The browser uses the policy after it is restarted. This works for agents each person runs and for agents you add for everyone.

### See the agents

Anyone can list the agents added for everyone, with their port, whether other computers can use each one, whether each is running and the version:

- On Windows: `"C:\Program Files\Smart IDE Agent\Smart IDE Agent.exe" --list-agents`
- On a Mac: `"/Library/Application Support/Smart IDE Agent/Smart IDE Agent" --list-agents`

### Change or remove an agent

As an administrator, with the same start of the command as for adding one:

- `--change-agent 2 --port 4711` moves agent 2 to another port; `--change-agent 2` lets it take its usual port again. The agent starts again at once.
- `--remove-agent 2` removes agent 2. Its log and other files, and its copy of your organization's certificate if it had one, are kept, for administrators only; add `--purge` at the end to remove them too.

## People who want their own agent

No one starts the agent from the program installed for everyone: started by anyone, it says that its agents are added by an administrator and run for everyone, and does not start. Someone who wants an agent of their own installs it for themselves, with no administrator rights. See [Install the agent](install-the-agent.md).

## Updates

The computer checks for a new version when it starts and every 6 hours, and installs it for everyone, with no administrator and nothing for anyone to do: no one is asked anything, and it happens whether or not anyone is signed in. Before installing a new version it tries it, and installs it only if it starts. It then waits until nobody is using the agents added for everyone, for up to 17 minutes, so running queries are not cut off. The agents are then restarted on it together, so they are unavailable for a few seconds; if any of them does not start on the new version, they all go back to the version before.

To install new versions yourself instead, for example to test each one first, turn automatic updates off when you install:

- On Windows: `.\smart-ide-agent-windows-amd64.exe --install-central --no-auto-update`
- On a Mac: `sudo ./smart-ide-agent-darwin-arm64 --install-central --no-auto-update`

Then install each new version by running the same command with the newer agent file. Every install run sets the switch again: add `--no-auto-update` to every run to keep automatic updates off, and run without it to turn them back on. Running the install again with a newer file updates it; with the same file it repairs it. It never goes back to an older version.

## Install it with a deployment tool

The commands ask nothing, so a software deployment tool can run them on many computers, as an administrator (or as the system account on Windows). Each command ends with code 0 when it worked, and with another code, and a message saying what failed, when it did not. If an install stopped part way, running it again carries on where it stopped.

## Remove it

Remove it as an administrator. The agents added for everyone are stopped and removed by the removal itself.

- On Windows: open **Settings**, then **Apps**, then **Installed apps**. Choose **...** next to **Smart IDE Agent (all users)**, then **Uninstall**, and allow it to make changes when Windows asks. In the window that opens, press Enter to remove it, or type `2` and press Enter to also remove the files of the agents added for everyone and the update log the computer kept. When it is done, press Enter to close the window.
- On a Mac: in the Finder, choose **Go**, then **Go to Folder**, and open `/Library/Application Support/Smart IDE Agent`. Open **Uninstall Smart IDE Agent**, choose **Uninstall** (or **Remove data too** to also remove the files of the agents added for everyone and the update log), and enter an administrator's name and password when asked.

This removes the agents added for everyone, the program and the automatic updates. The files of the agents added for everyone are kept, for administrators only, unless you remove the data too. Agents people installed for themselves are not touched.

### Remove it with a command

For a deployment tool, or a terminal, run the agent with `--uninstall-central` as an administrator. It asks nothing:

- On Windows, in **Command Prompt** with **Run as administrator**: `"C:\Program Files\Smart IDE Agent\Smart IDE Agent.exe" --uninstall-central`
- On a Mac: `sudo "/Library/Application Support/Smart IDE Agent/Smart IDE Agent" --uninstall-central`

Add `--purge` at the end to also remove the files of the agents added for everyone and the update log the computer kept.

## If something goes wrong

- It says it **needs administrator rights**: open **Command Prompt** with **Run as administrator** on Windows, or put `sudo` in front of the command on a Mac.
- It says the **port is** another agent's: choose another port with `--port`.
- It says agent **is already added**: change it with `--change-agent`, or remove it with `--remove-agent` first.
- It says the agent's folder **is already there, from an earlier agent**: that agent was removed but its files were kept. Remove them with `--remove-agent` and the number, then `--purge`, or choose another number.
- It says **run the downloaded Smart IDE Agent, not the installed one**: run the install with the file you downloaded.
- Someone starting the agent from the program installed for everyone is told it **does not start for you**: that is expected. They choose one of the agents added for everyone in Smart IDE, or install the agent for themselves.
- For the first start of a downloaded file on a Mac or on Windows, see [Install the agent](install-the-agent.md#if-something-goes-wrong).
