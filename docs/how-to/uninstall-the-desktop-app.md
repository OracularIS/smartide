---
title: Uninstall the desktop app
summary: Remove the desktop app from your computer, and the data it keeps if you want that gone too.
section: how-to
order: 101
group: desktop
keywords: desktop, uninstall, remove, delete, saved data, clean up, silent, purge, trash, all users, everyone
---

The desktop app is called **Smart IDE**. Uninstalling removes the app and asks whether to remove your data too. If you keep it, your saved connections and settings are there again when you install Smart IDE later.

## Uninstall

- On a Mac, open the **Smart IDE** menu and choose **Uninstall Smart IDE...**.
- On Windows, open **Settings**, then **Apps**, then **Installed apps**. Choose **...** next to **Smart IDE**, then **Uninstall**.

On a Mac, Smart IDE asks what to do with your data, then closes. On Windows, it closes Smart IDE if it is open, then asks:

- To keep your saved connections and settings for a future install, choose **Uninstall** on a Mac, or **No** on Windows.
- To remove them as well, choose **Remove Data Too** on a Mac, or **Yes** on Windows. This deletes your saved connections, with their passwords, and your AI settings from this computer. It cannot be undone. The built-in agent's files go too; if you also use the local agent on its own, the files it uses are kept.

On a Mac you can also drag **Smart IDE** from the **Applications** folder in your home folder to the **Trash**. That removes the app and keeps your data; to remove the data later, see [Remove the data it kept on a Mac](#remove-the-data-it-kept-on-a-mac).

### Uninstall without questions

To uninstall from a command prompt or a Terminal, with no questions:

- **Windows**, to keep the data: `"%LOCALAPPDATA%\Programs\Smart IDE\Uninstall Smart IDE.exe" /S`
- **Windows**, to remove the data too: `"%LOCALAPPDATA%\Programs\Smart IDE\Uninstall Smart IDE.exe" /S /PURGEDATA`
- **Mac**, to keep the data: `"$HOME/Applications/Smart IDE.app/Contents/Resources/bin/smart-ide-agent" --uninstall-desktop`
- **Mac**, to remove the data too: `"$HOME/Applications/Smart IDE.app/Contents/Resources/bin/smart-ide-agent" --uninstall-desktop --purge`

On a Mac, use the path of the app where you keep it, if it is not in the **Applications** folder in your home folder. Smart IDE is closed first if it is open.

### If an administrator installed it for everyone

Then only an administrator can remove it, and it is removed for everyone on the computer: on Windows it is listed as **Smart IDE (all users)** in **Installed apps**, and on a Mac **Uninstall Smart IDE...** asks for an administrator's name and password. See [Install the desktop app for everyone on a computer](install-the-desktop-app-for-everyone.md#remove-it).

## Remove the data it kept on Windows

> [!WARNING]
> This deletes your saved connections, with their passwords, and your AI settings from this computer. It cannot be undone.

Do this once Smart IDE is removed, if you kept your data then.

1. Open **File Explorer**, type `%APPDATA%\Smart IDE\desktop` in the address bar and press **Enter**, then go up one folder and delete the `desktop` folder.
2. The app's built-in agent keeps its log and autocomplete data in `%APPDATA%\Smart IDE` and `%LOCALAPPDATA%\Smart IDE`. If you do not use the local agent on its own, you can delete both `Smart IDE` folders instead. See [Local agent files and logs](../reference/local-agent-files-and-logs.md).

## Remove the data it kept on a Mac

> [!WARNING]
> This deletes your saved connections, with their passwords, and your AI settings from this computer. It cannot be undone.

1. Quit Smart IDE, if it is still installed.
2. In Finder, choose **Go**, then **Go to Folder**, type `~/Library/Application Support/Smart IDE/desktop` and delete that folder.
3. You can also delete **Smart IDE Safe Storage** in **Keychain Access**.
4. The app's built-in agent keeps its log and autocomplete data in the same `~/Library/Application Support/Smart IDE` folder. If you do not use the local agent on its own, you can delete the whole `Smart IDE` folder instead. See [Local agent files and logs](../reference/local-agent-files-and-logs.md).

To remove the local agent you installed on its own, see [Uninstall the agent](uninstall-the-agent.md).
