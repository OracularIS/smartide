---
title: Find policies and commands
summary: Type /pol or /cmd in the query editor to search policies, or the command files on the server.
section: how-to
order: 52
group: queries
keywords: policy, policies, poldat, command, mcmd, search, find, slash, pol, cmd
---

Smart IDE has two searches you type in the query editor, like the Java client's **#pol** and **#cmd**. They only read.

## Find a policy

1. Type `/pol` and part of the policy's code, for example `/pol ALLOCATE`.
2. Run it, as you run a query.

The results list every policy with that text in its code. You can add more parts to narrow the search, in this order: policy code, variable, value, first text.

- `/pol ALLOCATE INV` finds policies with **ALLOCATE** in the code and **INV** in the variable.
- `/pol ALLOCATE "" Y` leaves the variable out: write `""` for a part you skip.
- `/pol "PICK LIST"` puts quotes around text with a space in it.

Capital and small letters are the same.

## Find a command

1. Type `/cmd` and words from the command's name, for example `/cmd list warehouse`.
2. Run it.

The results list the command files on the server with those words in their name, in that order. Write the words without quotes. To open a file you found, see [Work with server files](work-with-server-files.md).

This search looks in Windows folders, so it finds nothing on a MOCA server that runs on Linux or Unix.

## If something goes wrong

- **There is no command /...**: check the name. Only `/pol` and `/cmd` start with a slash.
- **/pol takes up to 4 values**: put double quotes around text with spaces, or remove what is not needed.
- **/pol runs on its own.**: select its line, then run the selection.
