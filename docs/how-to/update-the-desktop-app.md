---
title: Update the desktop app
summary: How the desktop app updates itself, and what to do if your saved data cannot be opened.
section: how-to
order: 100
group: desktop
keywords: desktop, update, new version, restart, restart now, check for updates, saved data, keychain, start over
---

The desktop app, **Smart IDE**, keeps itself up to date: you are never asked to install anything. Your connections and settings are kept through an update. Text in open query tabs is lost whenever Smart IDE closes, including for an update. So are changes to server files that you have not saved: Smart IDE asks before you close it, but not before it restarts to update.

On a Mac, the desktop app runs on Macs with Apple silicon (M1 or later).

## How it updates

If you installed Smart IDE yourself:

- **When you open Smart IDE**, it looks for a new version. On a Mac, opening it again from the Dock after closing its window installs a new version it has already downloaded. If there is one, a small **Updating Smart IDE...** window shows the download's progress; Smart IDE then installs it and opens on the new version. You do not click anything. If there is no new version, or it cannot be checked or downloaded quickly, Smart IDE opens as usual.
- **While Smart IDE is open**, a new version downloads in the background and is installed the next time you quit or open Smart IDE.

## If Smart IDE was installed for everyone on the computer

If an administrator installed Smart IDE for everyone on the computer, the computer installs each new version, unless your organization turned that off:

- **when you open Smart IDE** and nobody else on the computer has it open. A small **Updating Smart IDE...** window appears, Smart IDE closes while the new version installs, then opens again by itself on it. You do not click anything. On a Mac this includes opening it again from the Dock after closing its window. If someone else has Smart IDE open, it opens at once on the version you have;
- once nobody has Smart IDE open; or
- if someone always has it open, once every open copy has been left unused (no typing or mouse) for 4 hours. A blue bar then says **Smart IDE will restart to update in 10 minutes**. Choose **Restart Now** to restart at once, or just carry on working: any typing or mouse use puts the restart off, and the bar says it is postponed. When the restart happens, Smart IDE closes, the new version is installed, and Smart IDE opens again by itself. Text in open query tabs and unsaved changes to server files are lost; save anything you need when the warning appears.

**Check for Updates...** then says **Smart IDE is installed for all users of this computer.** and which of these applies. See [Install the desktop app for everyone on a computer](install-the-desktop-app-for-everyone.md#keep-it-up-to-date).

## Check for an update yourself

1. Choose **Check for Updates...**: in the **Smart IDE** menu on a Mac, or the **Help** menu on Windows.
2. If you have the newest version, **Smart IDE is up to date.** appears. If a new version is available, a message says so: it downloads in the background and installs the next time you quit or start Smart IDE.

## If your saved connections cannot be read

The app keeps your connections and settings in a file on your computer, and protects them with a key kept by your Mac's keychain or your Windows account. If it cannot open them when it starts, it asks what to do. Nothing has been deleted at that point.

| You see | What to do |
|---------|------------|
| **Your saved connections cannot be unlocked** | Choose **Try again**. On a Mac, if macOS asks to allow access to the keychain, choose **Allow**. |
| **Waiting for the key to your saved connections** | Choose **Try again** when your computer is less busy. |
| **The key to your saved connections could not be read** | Choose **Try again**, or **Quit** and open Smart IDE again. |
| **Your saved connections and settings could not be read** | Choose **Try Again**, for example once a network or external drive is back. |

Starting over is the last resort, and works differently in each case:

- **Your saved connections cannot be unlocked**: **Start over**, then **Start over** to confirm. Your saved connections, with their passwords, and your AI settings must then be entered again. The old key is kept, so your administrator may still be able to recover them.
- **Your saved connections and settings could not be read**: **Start Over...**, then **Start Over** to confirm. The unreadable file is kept as a backup, and the app gathers again what it can from its own storage; anything only that file held must be entered again.

## If something goes wrong

- If Smart IDE opens without installing a new version it found, it tries once more the next time it starts. After that, the update installs when you quit Smart IDE.
- **Could not check for updates.**: check your internet connection and try again later.
- **On a Mac, Smart IDE never updates and has no Check for Updates...**: this copy is in a folder you cannot change. Usually an administrator moved it into the computer's **Applications** folder. Smart IDE never asks you for an administrator's password, so this copy updates only when the administrator who put it there opens it. Either install your own copy in the **Applications** folder in your home folder (see [Install Smart IDE for yourself](download-smart-ide-and-the-agent.md#install-smart-ide-for-yourself)), or ask your administrator to install Smart IDE for everyone on the Mac. Either way, it then updates without administrator rights.
