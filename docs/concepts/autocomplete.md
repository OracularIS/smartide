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

Point at a command to see what it does, its type and its triggers. Commands your MOCA server knows are highlighted.

## Where the suggestions come from

The suggestions are your MOCA server's own commands and tables, loaded once and kept in this browser, one set for each server.

In **Local Agent** mode, the local agent loads them from the MOCA server when you connect, and refreshes them when they are more than a day old. The first time, this can take a minute; suggestions appear when it is done.

In **Direct** mode, the editor uses the set already in this browser for that server, if there is one. It does not load a new one.

## When a set is removed

A server's set is removed from this browser when you delete your last connection to that server. The local agent keeps its own copy for 7 days. See [Data kept and for how long](../reference/data-kept.md).
