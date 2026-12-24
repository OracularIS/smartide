---
title: Install the desktop app for everyone on a computer
summary: "For administrators: install Smart IDE once for every person who uses a Windows computer or a Mac. Covers how it keeps itself up to date and how to remove it."
section: how-to
order: 102
group: desktop
keywords: desktop, smart ide, administrator, admin, all users, everyone, shared computer, program files, applications, installer package, pkg, deployment, silent, allusers, updates, automatic updates, noautoupdate, task scheduler, uninstall
---

An administrator can install the desktop app, **Smart IDE**, once for everyone who uses a Windows computer or a Mac. The program is then kept where only administrators can change it (`C:\Program Files\Smart IDE` on Windows, the computer's **Applications** folder on a Mac), and every person can open it. Each person's connections, settings and passwords stay their own: nobody else on the computer sees them.

Installing and removing need administrator rights; using the app does not, and new versions install themselves. People can still install Smart IDE for themselves instead, without administrator rights: see [Download the desktop app and the agent](download-smart-ide-and-the-agent.md#install-smart-ide-for-yourself).

## Install it on Windows

You need the Smart IDE setup file, `Smart IDE Setup <version>.exe`, from **Settings**, **Downloads**.

1. Open **Command Prompt** with **Run as administrator**, and go to the folder that holds the setup file, for example `cd %USERPROFILE%\Downloads`.
2. Install it for everyone:
   - With the usual setup windows: `"Smart IDE Setup <version>.exe" /allusers`
   - With no questions: `"Smart IDE Setup <version>.exe" /S /allusers`
3. Check that **Smart IDE** is in **Settings**, then **Apps**, then **Installed apps**. Every person finds **Smart IDE** on the desktop and in the Start menu.

Without `/allusers`, the setup file installs Smart IDE only for the person who runs it.

If you started the setup file without administrator rights, Windows asks for them before it installs.

## Install it on a Mac

You need the installer package, `Smart IDE-<version>-arm64.pkg`. In **Settings**, **Downloads**, it is **Mac, for all users**, in the **Desktop App** box.

- Open the package and follow its steps. It asks for an administrator's name and password.
- Or, with no questions, run this in **Terminal**, in the folder that holds the package: `sudo installer -pkg "Smart IDE-<version>-arm64.pkg" -target /`

Smart IDE is then in the computer's **Applications** folder, for everyone on the Mac.

## Keep it up to date

Smart IDE installed for everyone updates itself. When a new version comes out, the computer installs it once nobody on the computer has Smart IDE open, or as someone opens Smart IDE while nobody else has it open: they see **Updating Smart IDE...**, and Smart IDE opens again on the new version. If Smart IDE stays open, it installs it once every open copy has been left unused for 4 hours: each person sees a 10-minute warning, with **Restart Now**, that any typing or mouse use puts off; Smart IDE then closes, updates and opens again for each of them. Text in open query tabs and unsaved changes to server files are lost when it restarts; connections and settings are kept. It checks for a new version when the computer starts and every few hours. Nobody needs administrator rights for this, and the people who use Smart IDE are not asked anything.

When someone chooses **Check for Updates...**, it says **Smart IDE is installed for all users of this computer.**, that updates install automatically when Smart IDE opens while no one else has it open, once everyone has closed it, or once every open copy has been left unused for 4 hours, and which version it is.

On Windows you can see the updates in **Task Scheduler**: the install adds the task **Smart IDE Desktop Updater**. Leave it in place: it is how the computer gets new versions.

### Turn automatic updates off

If your organization installs each new version itself, turn automatic updates off. Smart IDE then stays on the version you installed, and **Check for Updates...** says that your organization turned off automatic updates. To install a newer version, install its setup file or package the same way as the first.

- **On Windows**, add `/noautoupdate` when you install: `"Smart IDE Setup <version>.exe" /S /allusers /noautoupdate`. Each install decides again: run it with `/noautoupdate` to keep automatic updates off, or without it to turn them back on.
- **On a Mac**, run `sudo defaults write /Library/Preferences/com.smartis.smart-ide AutoUpdate -bool false` in **Terminal**, then `sudo chmod 644 /Library/Preferences/com.smartis.smart-ide.plist` so **Check for Updates...** can show it. `sudo defaults delete /Library/Preferences/com.smartis.smart-ide AutoUpdate` turns automatic updates back on. Either takes effect within a few minutes, and stays through new installs.

## Remove it

Ask everyone to quit Smart IDE first. Any copy still open is closed. Removing it asks whether to remove the data and settings of every person on the computer too, or, with no questions, keeps them unless you add the option that removes them.

### On Windows

- In **Settings**, then **Apps**, then **Installed apps**, choose **...** next to **Smart IDE (all users)**, then **Uninstall**, and give administrator rights when Windows asks. It then asks whether to remove everyone's data too.
- With no questions, from **Command Prompt** with **Run as administrator**:
  - To keep everyone's data: `"C:\Program Files\Smart IDE\Uninstall Smart IDE.exe" /S /allusers`
  - To remove everyone's data too: `"C:\Program Files\Smart IDE\Uninstall Smart IDE.exe" /S /allusers /PURGEDATA`

This removes the program for everyone, and the **Smart IDE Desktop Updater** task with it.

### On a Mac

- Choose **Uninstall Smart IDE...** in the **Smart IDE** menu, and give an administrator's name and password.
- With no questions, in **Terminal**: `sudo "/Applications/Smart IDE.app/Contents/Resources/bin/smart-ide-agent" --uninstall-desktop --all-users`. Add `--purge` at the end to remove everyone's data too.

If the uninstall stops before Smart IDE is removed, for example because it could not be closed, the menu does not show **Uninstall Smart IDE...**. Finish with the Terminal command above; the message shows it.

### What happens to each person's data

Unless you chose to remove it, each person's connections, settings and passwords are kept on the computer, in their own folders, for a future install; each person can remove their own, on [Windows](uninstall-the-desktop-app.md#remove-the-data-it-kept-on-windows) or on [a Mac](uninstall-the-desktop-app.md#remove-the-data-it-kept-on-a-mac).

> [!WARNING]
> Removing everyone's data deletes every person's saved connections, with their passwords, and settings from this computer. It cannot be undone. A person who also installed Smart IDE for themselves keeps theirs. On a Mac, that means a copy in the **Applications** folder inside their own home folder: someone who keeps their own copy anywhere else loses their data too.
