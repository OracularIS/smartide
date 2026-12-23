---
title: Download the desktop app and the agent
summary: Get the newest Smart IDE desktop app and the newest local agent from Settings, and install them for yourself or for everyone on a computer.
section: how-to
order: 76
group: desktop
keywords: download, downloads, desktop, smart ide, agent, local agent, install, newest, latest, version, setup, zip, installer package, all users, everyone, administrator
---

In **Settings**, **Downloads** you find the newest **Desktop App** and the newest **Agent**, with their version numbers when they can be shown. Smart IDE shows the downloads for the computer you are using; if it cannot tell which computer that is, it shows them all.

## Download them

1. Open **Settings** and choose **Downloads**.
2. Choose **Download** next to **Desktop App** or **Agent**. Your browser saves the file, usually in your computer's downloads folder.

The files for other computers are under **Other downloads**, in one box for the **Desktop App** and one for the **Agent**. To set up a computer for all its users, see [below](#install-smart-ide-for-everyone-on-a-computer).

The desktop app and the agent run on Windows and on Macs with Apple silicon (M1 or later). On a Mac with an Intel processor, use the web app with **Direct**, which works when your MOCA server can be reached from the internet: see [Direct or Local agent](../concepts/connection-modes.md). If your server can be reached only from your organization's network, use a Windows computer or a Mac with Apple silicon.

## Install Smart IDE for yourself

You do not need administrator rights.

- **On a Mac**: download the ZIP file and open it. Move **Smart IDE** to the **Applications** folder in your home folder, then open it from there. To find that folder, in Finder choose **Go**, then **Home**. If it has no **Applications** folder, create one with **File**, then **New Folder**, and name it `Applications`.
- **On Windows**: download the setup file, open it and follow its steps. To install it for one person with no questions, for example from a deployment tool run as that person, use `"Smart IDE Setup <version>.exe" /S`.

Smart IDE then keeps itself up to date: see [Update the desktop app](update-the-desktop-app.md). It has the agent built in, so you do not need the agent as well. To remove it, see [Uninstall the desktop app](uninstall-the-desktop-app.md).

On a Mac, keep your own copy in your home folder. The **Applications** folder in Finder's sidebar belongs to the whole computer: moving Smart IDE there needs an administrator's password, and a copy there updates only when the administrator who put it there opens it. On a Mac where people do not have administrator rights, an administrator installs Smart IDE for everyone instead, as described below.

## Install Smart IDE for everyone on a computer

An administrator can install Smart IDE once for every person who uses a computer. Each person's data stays their own, and the computer keeps Smart IDE up to date with no administrator rights.

| To install | Use this download | Steps |
|---|---|---|
| The desktop app on Windows | The same setup file, run with `/allusers` | [Install the desktop app for everyone](install-the-desktop-app-for-everyone.md) |
| The desktop app on a Mac | **Mac, for all users**, an installer package | [Install the desktop app for everyone](install-the-desktop-app-for-everyone.md) |
| The agent, on Windows or a Mac | The same agent download, with an install option | [Install the agent for everyone](install-the-agent-for-everyone.md) |

## Install the agent

You need the agent only for the web app, when you use **Local agent**. Start it once and it installs itself for you: on a Mac, open the ZIP file and double-click the agent in it; on Windows, run the file from a terminal. See [Install the agent](install-the-agent.md#install-and-start-it). To install it once for everyone on a computer, see [Install the agent for everyone on a computer](install-the-agent-for-everyone.md).

## If something goes wrong

- **The desktop app downloads cannot be shown right now.** Try again later. The agent downloads are still shown.
- **Your browser or computer warns about the agent file.** See [Install the agent](install-the-agent.md#if-something-goes-wrong).
