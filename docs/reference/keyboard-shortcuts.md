---
title: Keyboard shortcuts
summary: The keys for queries, results, scripts and server files, and the ones that work everywhere.
section: reference
order: 30
keywords: keys, keyboard, shortcut, run, enter, comment, command palette, save, rename, refresh, delete, search, find a script, side panel, server files
---

The keys are listed by where they work, as in **Settings**, **Shortcuts**, which shows the most used ones with the keys that work on your computer. On this page, **Cmd** and **Option** are for macOS, **Ctrl** and **Alt** for Windows. On a Mac, the app shows them as symbols: **⌘** is Cmd, **⌥** is Option and **⇧** is Shift.

## Queries

These are the query editor's own commands. They are in its **Command Palette** too, and most are in its right-click menu.

| Command | Keys |
|---------|------|
| **Run query**, or **Run selection** when text is selected | Your run key (**Enter**, or **Cmd+Enter** or **Ctrl+Enter**), or **F5** |
| **Cancel command**, while the tab's query runs | **Cmd+.** or **Ctrl+.** |
| **Toggle Comment** | **Cmd+/** or **Ctrl+/**, or **Shift+Option+A** or **Shift+Alt+A** |

Which key runs a query is up to you: open **Settings**, choose **Editor**, and pick **Run query with**. With text selected, only the selection runs. **F5** and **Cancel command** also work outside the editor, while your queries are shown; there, **F5** runs the whole query.

### More keys in the editor

The editor also has the keys most code editors have, for example:

| Keys | Does |
|------|------|
| **F1** | Opens the **Command Palette**, which lists every editor command with its keys |
| **Cmd+F** or **Ctrl+F** | Find in the query |
| **Cmd+Z** or **Ctrl+Z** | Undo |
| **Shift+Enter** | A new line, when **Enter** runs the query |
| **/** at the start of a line | Lists the short commands. See [Use scripts](../how-to/use-scripts.md#type-a--command) |

### In the results

| Keys | Does |
|------|------|
| **Up**, **Down**, **Page Up**, **Page Down** | Move between rows |
| **Left**, **Right** | Move between cells |
| **Home**, **End** | First or last column; with **Cmd** or **Ctrl**, first or last row |
| **Shift+Up**, **Shift+Down** | Make the selection longer or shorter |
| **Shift+Space** | Select the row |
| **Shift+click** | Select a range of rows |
| **Cmd+click** or **Ctrl+click** | Add a row to the selection, or take it out |
| **Cmd+A** or **Ctrl+A** | Select all rows |
| **Cmd+C** or **Ctrl+C** | Copy the selected rows |
| **Esc** | Clear the selection, or the filter box when it has the focus |
| **Shift+F10** or the **Menu** key | Open the right-click menu |
| **Enter** or **Space** on a column header | Sort by the column; **Shift+Enter** adds it to the sort |
| **Alt+Left**, **Alt+Right** on a column header (**Option** on macOS) | Make the column narrower or wider |
| **Alt+Enter** on a column header | Fit the column to its values |

## Scripts

| Keys | Does |
|------|------|
| **Cmd+P** or **Ctrl+P** | Find a script |
| **Cmd+S** or **Ctrl+S** | Save the script of your own you are working in |
| **Return** (Mac) or **F2** (Windows) | Rename the script or folder of your own chosen in the list |
| **Cmd+Delete** (Mac) or **Delete** (Windows) | Delete the script or folder of your own chosen in the list. Smart IDE asks first |
| **Shift+F10** or the **Menu** key | Open the menu of the script or folder |

**Cmd+P** and **Ctrl+P** do not print the page in Smart IDE. To print, use your browser's menu.

## Server files

| Keys | Does |
|------|------|
| **Cmd+S** or **Ctrl+S** | Save the open file. Works only while you are in that file: its text, its tab or the bar above it |
| **Return** (Mac) or **F2** (Windows) | Rename the file or folder chosen in the list |
| **Cmd+Shift+F** or **Ctrl+Shift+F** | Search the server files |
| **F5** | Refresh the list |

### In the list of files

| Keys | Does |
|------|------|
| **Up**, **Down** | Move in the list; **Home** and **End** go to the first and last |
| **Right**, **Left** | Open or close the folder |
| **Cmd+Down** (Mac) or **Enter** (Windows) | Open the file, or go into the folder |
| **Cmd+Up** (Mac) or **Alt+Up** (Windows) | Go up one folder |
| **Cmd+Delete** (Mac) or **Delete** (Windows) | Delete the file or folder. Smart IDE asks first |
| **Shift+F10** or the **Menu** key | Open the menu of the file or folder |

## Everywhere

| Command | Keys |
|---------|------|
| Hide or show the list at the left | **Cmd+B** or **Ctrl+B** |
| **Toggle AI Assistant** | **Cmd+Shift+A** or **Ctrl+Shift+A** |
