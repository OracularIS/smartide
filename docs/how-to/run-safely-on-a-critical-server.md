---
title: Run safely on a critical server
summary: Mark a server such as production as critical, so every run asks first and your changes are rolled back until you choose to save them.
section: how-to
order: 15
group: connections
keywords: critical, production, prod, confirm, rollback, roll back, commit, save changes, read only, safe, write
---

Mark a connection as a critical server when a mistake there would matter, for example your production server. On a critical server:

- Every run asks you first, in **Run on a critical server?**.
- **Run without saving changes** starts on, so the changes your runs make are rolled back until you turn it off.

## Mark a connection as critical

1. Choose the connection picker at the top of the window.
2. Choose **Edit** next to the connection. To mark a new connection, start with [Add a connection](add-and-edit-connections.md#add-a-connection).
3. Turn on **Critical server**.
4. Choose **Save**.

The next time you run a query on that connection, MOCA Client asks you first.

## Run a query on a critical server

1. Choose the critical connection, and type your query.
2. Choose **Run**, or press your [run key](choose-the-run-key.md). **Run on a critical server?** opens. It says whether **Run without saving changes** is on.
3. Choose **Run without saving** (or **Run and save changes** when the setting is off) to run the query. Choose **Cancel** to go back without running it.

## Run without saving changes

**Run without saving changes** is beside the **Run** button. When it is on, MOCA Client runs your query and then rolls back what it changed, at the end of the same run. You see the results as usual, but the changes are not saved: the next run starts from the data as it was.

Use it to check what a command does before you run it for real. If the command has a syntax error, the line number in the message can be one or two more than in your query.

1. Turn on **Run without saving changes**.
2. Run your query, and check the results.
3. When you are sure, turn it off and run the query again to save its changes.

The setting is kept for each connection until you reload the page. It starts on for a critical server and off for any other, and starts again from that whenever you change **Critical server**.

> [!WARNING]
> Some changes are saved even when **Run without saving changes** is on, because the command saves them by itself:
>
> - a command that runs `commit` saves everything it changed up to that point;
> - a statement that changes a table's structure, such as `create`, `alter` or `truncate`, is saved at once on some databases, such as Oracle, with the changes made before it;
> - numbers taken from a sequence are not given back;
> - work done somewhere else, such as a `remote` call or a job the command starts, is not rolled back.
>
> If you are not sure, run the command on a test server first.

> [!NOTE]
> MOCA Client does not keep changes open between runs. Each run is saved or rolled back when it ends, so there is no separate **Commit** or **Rollback** button.
