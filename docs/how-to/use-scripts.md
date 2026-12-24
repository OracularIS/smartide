---
title: Use scripts
summary: Open and run ready-made MOCA scripts, type / for short commands, and keep your own scripts in your GitHub repo.
section: how-to
order: 53
group: queries
keywords: script, scripts, menu, slash, command, commands, msql, github, git, repo, repository, token, access token, connect, save query, copy, customer, ready-made
---

A script is a saved piece of MOCA text with a name and a description. The **Scripts** menu lists them in two sections:

- **Smart IS**: more than 100 ready-made scripts, the same for everyone. You can run them and save copies, but not change them.
- **Customer**: your own scripts, from a GitHub repo you connect. Only you see them in your Smart IDE. Others can see them in theirs by connecting the same repo.

Many scripts only read data. Smart IDE asks before it runs one that is marked as changing data.

## Open and run a script

1. Choose **Scripts** in the bar on the left. On a phone, open the menu at the top left first. The list opens beside your query tabs.
2. Open a folder, or type in **Search scripts**. The search looks at names, descriptions, commands and folders.
3. Choose a script. It opens in a new tab, with its name and what it does above the text. It does not run yet.
4. If the script takes values, fill them in at the top, between the single quotes, for example `where ordnum = 'ORD1001'`.
5. Check the connection at the top of the window, then choose **Run**.

The results appear under the editor, as for any query. You can change the text in the tab before you run it: the script in the list stays as it is.

If the script changes data, Smart IDE first asks **This changes data on the server** and names the script and the connection. Choose **Run** to go on, or **Cancel**.

To close the list, choose **Hide panel**, or **Scripts** again.

## Type a / command

Some scripts also have a short command, which you type in the query editor.

1. In an empty tab, or on a line of its own, type `/`. A list shows every command with its values, what it does and whose it is: **Smart IS** or **Customer**.
2. Choose a command, or keep typing its name.
3. Type its values after it, for example `/ol ORD1001`.
4. Press your run key, or choose **Run**.

| Command | What it does |
|---------|--------------|
| `/cmd <command>` | Finds the source files of commands and triggers by name |
| `/code <column>` | Lists the codes of a column with their descriptions |
| `/col <column> [value]` | Lists tables with a column, or their rows where the column matches a value |
| `/desc <column> [value]` | Finds code descriptions in the `dscmst` table by column name and value |
| `/loc_inv <location>` | Lists the inventory in a location with its order, shipment and wave |
| `/lod_inv <load>` | Lists the inventory on a load with its order, shipment and wave |
| `/ol <order>` | Lists the lines of an order with their quantities and parts |
| `/ord_inv <order>` | Lists the inventory assigned to an order |
| `/picks <order>` | Lists the picks of an order, wave or shipment |
| `/pol <policy code> [variable] [value] [text]` | Finds policies by parts of the policy code, variable, value and first text field |
| `/rcvinv <truck>` | Lists the inventory received from a truck, from the inventory view |
| `/rcvtrk <truck>` | Shows a receive truck with its trailer ID |
| `/sl <order>` | Lists the shipment lines of an order, shipment or wave, except those in status B |
| `/val <column> <value>` | Finds rows with a given column value in every table that has the column |
| `/work [wave]` | Lists the work queue, optionally for one wave, with the assigned user first |

A value in `< >` is needed. One in `[ ]` can be left out. Do not type the brackets. Put double quotes around a value that has a space in it, and write `""` for a value you skip. `/cmd` takes the rest of the line as it is, without quotes.

A command runs on its own. If the tab has other text below it, select the command's line and press your run key, or right-click and choose **Run selection**.

For more about `/pol` and `/cmd`, see [Find policies and commands](find-policies-and-commands.md).

## Connect your GitHub repo

Your own scripts are kept in a repo on github.com. You need a repo, which can be empty, and an access token that lets Smart IDE read and write that one repo.

### Create the access token

1. On github.com, choose your profile picture, then **Settings**.
2. Choose **Developer settings**, then, under **Personal access tokens**, **Fine-grained tokens**.
3. Choose **Generate new token**.
4. Type a **Token name**, for example `Smart IDE scripts`, and choose an **Expiration**.
5. Under **Resource owner**, choose the account or organization the repo belongs to.
6. Under **Repository access**, choose **Only select repositories**, then your scripts repo.
7. Under **Permissions**, find **Contents** and give it read and write access. The token needs nothing else.
8. Choose **Generate token** and copy it. GitHub shows it only once.

If the repo belongs to an organization, its administrator may have to approve the token before it works.

### Connect the repo

1. Choose **Scripts**. In the **Customer** section, choose **Connect a repo**.
2. In **Repo address**, type the repo's address, for example `https://github.com/your-organization/scripts`.
3. In **Access token**, paste the token.
4. Choose **Connect**.

Smart IDE reads the repo first and connects it only when that works. Your scripts then show under **Customer**. An empty repo shows **No scripts yet.**

The repo's address and the token are encrypted and stay in this browser, or in the desktop app on your computer. In another browser, connect the repo again. See [What is stored where](../concepts/what-is-stored-where.md).

## Save a query as a script

1. Copy the query from its tab.
2. In **Scripts**, choose **+** (**New file**). If no repo is connected yet, Smart IDE asks you to connect one first.
3. Type a **Name**, and choose a **Folder**, or **New folder...** to add one.
4. Type a **Description**: it shows above the script and in the list of commands.
5. In **Script**, paste the query.
6. If it adds, changes or deletes anything, tick **Changes data on the server**. Smart IDE then asks before it runs.
7. Choose **Save to my repo**.

The script opens in a new tab, which says **Saved to your repo.**, and shows under **Customer**.

> [!NOTE]
> Everyone who can open the repo can read its scripts. Do not put passwords in a script.

## Save a copy of a ready-made script

1. Open the script and change its text if you want to.
2. Choose **Save a copy**, next to **Run**.
3. Check the name, the folder and the description. If the script has a command and you do not want yours to replace it, clear **Also a / command** or type another name.
4. Choose **Save to my repo**.

The tab now holds your copy. The ready-made script stays as it is.

## Change your own script

1. Open the script under **Customer** and change its text.
2. Choose **Save**, next to **Run**.
3. Change its name, description or command if you want to, then choose **Save to my repo**.

Each save is a commit in the repo's default branch, so GitHub keeps the earlier versions. If someone changed the script in the repo after you opened it, Smart IDE does not save over their version. To delete a script or move it to another folder, do that on GitHub.

## Make a command of your own

1. Create a script, or open one of yours and choose **Save**.
2. Tick **Also a / command**.
3. In **Command**, type its name, for example `/late_orders`. Use letters, numbers and `_`, and start with a letter.
4. In **Values, in order**, type the names of the MOCA variables it takes, with commas between them, for example `ordnum, wh_id`. In the script, use them as `@ordnum` and `@wh_id`. To let the last value take the rest of the line, end the list with `...`.
5. Choose **Save to my repo**.

Type `/` in the editor to find it. A value that is left out when you type the command is null in the script.

To replace one of the ready-made commands with your own, give yours the same name, for example `/pol`. The list then says **Customer, replaces ours**, and typing the command runs your script. The ready-made script stays in the menu.

## Change the token or disconnect

1. In **Scripts**, choose the branch button (**Your Git repo**) next to **Customer**.
2. Do one of these:
   - To use a new token, for example because the old one expired, paste it in **Access token** and choose **Connect**.
   - To connect another repo, change **Repo address**, paste its token and choose **Connect**.
   - To disconnect, choose **Disconnect**. Smart IDE forgets the address and the token. The repo and its scripts stay on GitHub.

If you do not need a token any more, delete it on GitHub too.

## Add script files on GitHub

You can also add files to the repo without Smart IDE. A script is a file in a folder inside `scripts`, for example `scripts/shipping/late-orders.msql`. File and folder names have only small letters, numbers and hyphens. The file starts with a header, followed by the MOCA text:

```
/*
name: Late orders
command: late_orders
syntax: /late_orders <warehouse>
description: Lists the orders of a warehouse.
values: wh_id
changes data: no
*/
[select * from ord where wh_id = @wh_id]
```

Leave out `command` and `syntax` for a script without a command, and `values` for one that takes none. A file you add or change on GitHub shows in Smart IDE when you use the scripts more than 5 minutes after it last read the repo, or when you reload the page.

## If something goes wrong

- **Enter the address of a repo on github.com.**: only repos on github.com can be connected. Check the address.
- **GitHub did not accept the access token. It may have expired.**: create a new token and [change it](#change-the-token-or-disconnect).
- **There is no such repo, or the access token has no access to it.**: check the address, and that the token is for this repo.
- **1 file can't be shown**, or more files: open the line to see which file and why. Usually its header or its name is not as described in [Add script files on GitHub](#add-script-files-on-github).
- **This changes data on the server** appears for a command of yours that only reads: **Changes data on the server** is ticked for your script. Open it, choose **Save**, clear the tick and save it.
- For other messages, see [Error messages](../reference/error-messages.md#scripts-and--commands).
