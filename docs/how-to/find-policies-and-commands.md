---
title: Find policies and commands
summary: Type /pol or /cmd in the query editor to search policies, or the command files on the server.
section: how-to
order: 52
group: queries
keywords: wildcard, percent, underscore, policy, policies, poldat, command, mcmd, search, find, slash, pol, cmd
---

You can search for policies and command files with two short commands you type in the query editor, like the Java client's **#pol** and **#cmd**. They only read. Type `/` to see these and all other commands: see [Use scripts](use-scripts.md#type-a--command).

## Find a policy

1. Type `/pol` and part of the policy's code, for example `/pol ALLOCATE`.
2. Run it, as you run a query.

The results list every policy with that text in its code. You can add more parts to narrow the search, in this order: policy code, variable, value, first text.

- `/pol ALLOCATE INV` finds policies with **ALLOCATE** in the code and **INV** in the variable.
- `/pol ALLOCATE "" Y` leaves the variable out: write `""` for a part you skip.
- `/pol "PICK LIST"` puts quotes around text with a space in it.

Two characters are wildcards in every part:

- `%` stands for any text, or none. `/pol PICK%ZONE` finds **PICK-ZONE** and **PICK-TO-ZONE**.
- `_` stands for any one character. `/pol PICK_ZONE` finds **PICK_ZONE** and also **PICK-ZONE**.

Capital and small letters are the same, except in the first text: type that as it is in the policy.

## Find a command

1. Type `/cmd` and words from the command's name, for example `/cmd list warehouse`.
2. Run it.

The results list the command files on the server with those words in their name, in that order. Write the words without quotes. To open a file you found, see [Work with server files](work-with-server-files.md).

## If something goes wrong

- **There is no command /...**: check the name. Type `/` to see every command.
- **Too many values.**: put double quotes around text with spaces, or remove what is not needed.
- **/pol runs on its own.**: the tab has other text below the command. Select the command's line, then press your run key, or right-click and choose **Run selection**.
- The results are not what is described here: a command of your own may replace `/pol` or `/cmd`. The list you get when you type `/` says so. See [Make a command of your own](use-scripts.md#make-a-command-of-your-own).
