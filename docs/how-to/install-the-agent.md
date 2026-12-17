---
title: Install the agent
summary: Download the local agent and install it for yourself, with no administrator rights, and keep it up to date.
section: how-to
order: 78
group: agent
keywords: local agent, download, get, install, set up, first start, update, updates, terminal, command prompt, zip, double-click, textedit, gatekeeper, smartscreen, intel mac
agent: true
---

You need the agent only for **Local Agent** mode in the web app. Smart IDE, the desktop app, has its own agent built in. The agent installs itself for you, in your own folders, the first time you start it: you do not need administrator rights. To install it once for everyone on a computer, see [Install the agent for everyone on a computer](install-the-agent-for-everyone.md).

## Get the agent

The agent runs on Windows and on Macs with Apple silicon (M1 or later). It does not run on Macs with an Intel processor: on such a Mac, use **Direct** mode if your MOCA server can be reached from the internet, or use a Windows computer or a Mac with Apple silicon.

1. In MOCA Client, open **Settings** and choose **Connection Mode**.
2. Choose **Local Agent**. Until an agent is running, MOCA Client shows **Set up the agent on this computer**, with the steps for your computer.
3. Choose **Download**. Your browser saves the file, usually in your **Downloads** folder. On Windows, if your browser says the file is not commonly downloaded, choose to keep it: in Edge, choose **Keep**, then **Keep anyway**.

The agent is also in **Settings**, **Downloads**. The files for other computers are under **Downloads for other computers** in both places; if MOCA Client cannot tell which computer you use, it lists every file.

| Computer | File |
|----------|------|
| Mac with Apple silicon (M1 or later) | `smart-ide-agent-darwin-arm64.zip`, a ZIP file that holds the agent, `smart-ide-agent-darwin-arm64` |
| Windows | `smart-ide-agent-windows-amd64.exe` |

## Install and start it

1. Make sure your computer can reach the MOCA server, for example that you are on the VPN.
2. Start the agent:
   - On a Mac, open the folder that holds the file in Finder, for example your **Downloads** folder. If you see `smart-ide-agent-darwin-arm64.zip` rather than `smart-ide-agent-darwin-arm64`, double-click the ZIP file to open it: Safari opens it for you, other browsers do not. Then double-click `smart-ide-agent-darwin-arm64`. **Terminal** opens and the agent starts in it. The first time, macOS may ask whether you are sure you want to open it, because it was downloaded from the internet: choose **Open**. Stay connected to the internet: macOS checks the file with Apple the first time.
   - On Windows, open the folder that holds the file in File Explorer, for example your **Downloads** folder, type `cmd` in the address bar and press **Enter**. Then type `.\smart-ide-agent-windows-amd64.exe` and press **Enter**. If you see **Windows protected your PC**, choose **More info**, then **Run anyway**.

   If the file has another name, for example with `(1)` or ` 2` added because you downloaded it before, use that one.
3. Check that the dashboard shows **LISTENING** and the agent's address, usually `https://localhost:4700`. See [The local agent dashboard](../reference/local-agent-dashboard.md).
4. Go back to MOCA Client, still on the **Local Agent** settings. The first time, your browser asks whether MOCA Client may access apps and services on this device: choose **Allow**. MOCA Client then finds the agent and selects it. In Safari, trust the agent's certificate instead, once: choose **Open the agent's page** and continue past the warning. If the dashboard shows another port, such as 4701, go to that address followed by `/health` instead, for example `https://localhost:4701/health`. See [Trust the local agent's certificate](trust-the-local-agent-certificate.md).
5. If your agent is not in the list yet, choose **Check again**. If you run more than one agent, choose yours in the list under **Agents**.

The agent is now installed, in a folder named **Smart IDE Agent**, and keeps running in the same terminal window. You can delete the files you downloaded. Next time, start the installed agent: see [Run the local agent](run-the-local-agent.md).

## Updates

The installed agent keeps itself up to date. When a newer version is available, the agent downloads it, waits until it has not been used for 10 minutes, and restarts with it in the same terminal. While it restarts, MOCA Client shows **Updating…** for a few seconds next to **Local Agent** at the top of the window, in place of the agent's address, and in **Settings**, **About**. You do not need to do anything. If the new version does not start, the agent goes back to the version it had.

To keep the agent on the version you have, start it with `--no-auto-update`. See [Local agent options](../reference/local-agent-options.md). To update it yourself, download the newer file and start it once, as in [Install and start it](#install-and-start-it).

## If something goes wrong

- On a Mac, the file opens in **TextEdit** instead of **Terminal**: it is a copy that did not come out of the ZIP file. Download the agent again from MOCA Client, open the ZIP file and double-click the agent in it.
- macOS says it cannot check the file: connect to the internet and start the agent again. If macOS still will not open it, open **System Settings**, choose **Privacy & Security**, scroll down to **Security** and choose **Open Anyway** next to the agent's name. Then start the agent again.
- Windows shows **Windows protected your PC**: choose **More info**, then **Run anyway**.
- For other problems, see [Local agent problems](../reference/local-agent-problems.md).
