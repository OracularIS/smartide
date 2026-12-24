---
title: Autocomplete
summary: How the editor suggests MOCA commands and tables as you type, and where those suggestions come from.
section: concepts
order: 30
keywords: autocomplete, suggestions, commands, tables, hover, highlight
---

As you type, the editor suggests what fits:

- MOCA commands, at the start of a command or after a `;`.
- Tables and SQL functions, inside `[ ]`, where you write SQL.
- Short commands, such as `/ol`, when you type `/` at the start of a line. See [Use scripts](../how-to/use-scripts.md#type-a--command).

You get the same suggestions in a script, and in the MOCA command inside a command file (`.mcmd`) or trigger file (`.mtrg`) you open in **Server files**.

Point at a command to see what it does, its type and its triggers. Commands your MOCA server knows are highlighted.

## Where the suggestions come from

The suggestions for commands and tables are your MOCA server's own, loaded once and kept in this browser, one set for each server.

With **Local agent**, the agent loads them from the MOCA server when you connect, and refreshes them when they are more than a day old. The first time, this can take a minute; suggestions appear when it is done.

With **Direct**, the editor uses the set already in this browser for that server, if there is one. It does not load a new one.

The short commands come with Smart IDE and from the GitHub repo you connect, so they are there with every connection.

## When a set is removed

A server's set is removed from this browser when you delete your last connection to that server. The local agent keeps its own copy for 7 days. See [Data kept and for how long](../reference/data-kept.md).
