---
title: Uninstall the agent
summary: Remove the local agent from your computer, and choose whether to keep or remove its files.
section: how-to
order: 84
group: agent
keywords: uninstall, remove, delete, purge, clean up, files, data, for everyone, administrator
agent: true
---

Removing the agent takes away the program. Its files (log, statistics, certificate and autocomplete data) are kept in case you install it again, unless you ask for them to be removed too.

## Uninstall an agent you installed for yourself

1. Stop every agent you run. The removal does nothing while one is still running.
2. Open the uninstall:
   - On Windows: open **Settings**, then **Apps**, then **Installed apps**. Choose **...** next to **Smart IDE Agent**, then **Uninstall**. The agent is also listed in **Programs and Features** in Control Panel. It is listed once you have started the agent at least once after installing it.
   - On a Mac: open the `Applications` folder in your home folder, then `Smart IDE Agent`, and open **Uninstall Smart IDE Agent**.
3. Choose whether to keep your files:
   - On Windows, a window asks: press Enter to remove the agent and keep your files, or type `2` and press Enter to remove your files too. When it is done, press Enter to close the window.
   - On a Mac, choose **Uninstall** to keep your files, or **Remove data too** to remove them as well.

This removes the agent program, the `Smart IDE Agent` folder.

### Uninstall with a command

You can do the same removal without any questions, for scripts or if you prefer a terminal. Open a terminal (on Windows, **Command Prompt**, not PowerShell) and type:

- On a Mac: `"$HOME/Applications/Smart IDE Agent/Smart IDE Agent" --uninstall`
- On Windows: `"%LOCALAPPDATA%\Programs\Smart IDE Agent\Smart IDE Agent.exe" --uninstall`

Your files are kept. To remove them too, add `--purge` at the end.

### What removing your files removes

Removing your files removes the agent's own folders, such as `config/local-1`. If the desktop app is not installed, it also removes the `Smart IDE` folders. Otherwise the files the desktop app uses are kept. On a Mac, a desktop app you dragged to the **Trash** still counts as installed, so its `Smart IDE` folder is kept; delete it by hand. See [Local agent files and logs](../reference/local-agent-files-and-logs.md) for where it is. This does not happen when you remove the desktop app with **Uninstall Smart IDE...** in its **Smart IDE** menu.

## Uninstall an agent installed for everyone

An agent installed for everyone on the computer is removed by an administrator, for everyone at once: on Windows from **Installed apps**, where it is listed as **Smart IDE Agent (all users)**, and on a Mac with the **Uninstall Smart IDE Agent** app in its folder. See [Install the agent for everyone on a computer](install-the-agent-for-everyone.md#remove-it). The `--uninstall` command above does not remove it, and says so.

## The desktop app

The desktop app's built-in agent is removed with the desktop app. See **Uninstall the desktop app** in Help.

## If something goes wrong

- It says the agent is running: stop it, then uninstall again.
- It says it stopped before it finished: it says what to do. Do that and uninstall again. It carries on where it stopped.
