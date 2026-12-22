---
title: Run a query
summary: Run everything in the editor or just a selection, and comment lines in and out.
section: how-to
order: 50
group: queries
keywords: run, execute, query, selection, command, comment, uncomment, enter, f1, command palette
---

You need a connection selected at the top of the window. See [Add and edit connections](add-and-edit-connections.md).

## Run all of the query

1. Click in the editor, with nothing selected.
2. Press **Enter** or **F5**, or choose **Run** above the results.

Press **Shift+Enter** for a new line. To run with **Cmd+Enter** or **Ctrl+Enter** instead, and type new lines with **Enter**, see [Choose the run key](choose-the-run-key.md).

## Run a selection

1. Select the part of the query to run.
2. Press the run key or **F5**, or right-click and choose **Execute Selection**.

Only the selected text runs. If you select several pieces of text, only the first one runs.

## Comment lines in and out

1. Select the lines, or put the cursor on one line.
2. Press **Cmd+/** (Mac) or **Ctrl+/** (Windows), or right-click and choose **Toggle Comment**.

Each line gets its own `/* ... */` comment. Do the same again to remove them.

## While a query runs

The **Run** button shows **Running…** and how long the query has been running, and the tab shows a spinner. You can work in other tabs. When the query finishes, the tab shows a green check, or a red mark if it failed.

## Find a command

Press **F1** in the editor to open the **Command Palette**: it lists every editor command with its keys. See [Keyboard shortcuts](../reference/keyboard-shortcuts.md).

## If something goes wrong

- **Select a connection to run a query.**: choose a connection at the top of the window.
- **A query is already running.**: wait for it to finish, or use another tab.
- **A selected line already has a /\* \*/ comment in it.**: remove that comment first; MOCA comments cannot be inside each other.
- The query shows an error: see [Error messages](../reference/error-messages.md#running-a-query).
