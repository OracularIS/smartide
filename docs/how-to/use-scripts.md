---
title: Use scripts
summary: Find and run ready-made MOCA scripts, type / for short commands, and keep your own scripts in your GitHub repo.
section: how-to
order: 53
group: queries
keywords: script, scripts, find a script, recent, new script, folder, rename, delete, menu, slash, command, commands, msql, github, git, repo, repository, token, access token, connect, save query, copy, customer, ready-made
---

A script is a saved piece of MOCA text with a name and a description. **Scripts** lists them beside your query tabs:

- **Recent**: the last five scripts you opened.
- **Customer**: your own scripts, from a GitHub repo you connect. Only you see them in your Smart IDE. Others can see them in theirs by connecting the same repo.
- **Smart IS**: more than 100 ready-made scripts, the same for everyone. You can run them and save copies, but not change them.

Many scripts only read data. Smart IDE asks before it runs one that is marked as changing data.

## Find a script

1. Choose **Find a script** in the **Scripts** list, or press **Cmd+P** (Mac) or **Ctrl+P** (Windows). A window opens with the last 10 scripts you opened.
2. Type part of a name, a description or a / command. Or choose a category at the left, for example **Shipping**, to see all its scripts with what they do.
3. Move with **Up** and **Down**, and press **Enter**, or choose the script. It opens in a tab.

**Esc** closes the window. You can also open the folders in the **Scripts** list and choose a script there.

![Find a script, with the category Shipping chosen](../images/find-a-script.png)

## Open and run a script

1. Choose **Scripts** in the bar at the left. On a phone, the bar is at the bottom. The list opens beside your query tabs. On a phone it covers them until you choose a script.
2. Choose a script, or [find one](#find-a-script). It opens in a tab, with its folder and name above the text. It does not run yet.
3. If the script takes values, fill them in at the top, between the single quotes, for example `where ordnum = 'ORD1001'`.
4. Check the connection at the top of the window, then choose **Run**.

The results appear under the script, as for any query. You can change the text of a ready-made script in its tab before you run it: the script in the list stays as it is.

If the script changes data, Smart IDE first asks **This changes data on the server** and names the script and the connection. Choose **Run** to go on, or **Cancel**.

To close the list, choose **Queries** or **Scripts**. To hide it for a moment and show it again, press **Cmd+B** (Mac) or **Ctrl+B** (Windows).

### Use the menu of a script

Right-click a script, or choose the three dots at the end of its row. The dots show when you point at the row, and always on a phone.

| Menu of | Items |
|---------|-------|
| A script of your own | **Open**, **Download**, **Copy command**, **Rename**, **Delete** |
| A Smart IS script | **Open**, **Download**, **Copy command**, **Save a copy** |
| A folder of your own | **New script here**, **New folder**, **Rename**, **Delete** |

**Copy command** is there when the script has a / command, and **Save a copy** when you have connected a repo. **New folder** starts a new script and asks for the name of the folder it goes in.

## Scripts that create or copy data

These ready-made scripts add data to your server. Each asks before it runs. Try them on a test server first.

| Script | What it does | Values you need |
|--------|--------------|-----------------|
| **Create footprint details** | Adds the each, case and pallet levels to a part footprint that has no levels yet | Part, footprint, units per case, units per pallet, warehouse |
| **Create test truck** | Creates a trailer, a receive truck and an invoice with one line, all with the same number | Truck, part, supplier, warehouse, invoice type |
| **Copy order** | Copies one order with its lines to a new order number, with nothing picked or shipped | The order to copy, the new order number |
| **Copy EO columns** | Copies the columns another EO segment does not have yet | Both EOs with version and segment, and the implementation to copy (`%` for all) |
| **Copy EO fields to IFD** | Adds the fields of an EO segment to an IFD segment. A field that is there is never replaced | The EO and the IFD, each with version and segment |
| **Map IFD fields to EO fields** | Maps the fields of an IFD segment that have no mapping to the EO fields with the same name | The EO and the IFD, each with version and segment |
| **Restore parent segments** | Gives the segments of an IFD that have no parent the parent they have in another IFD | The IFD to read and the IFD to change, each with its version |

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

In `/pol`, `%` stands for any text and `_` for any one character. For more about `/pol` and `/cmd`, see [Find policies and commands](find-policies-and-commands.md).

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

1. Choose **Scripts**. Under **Customer**, choose **Connect GitHub to add your own**.
2. In **Repo address**, type the repo's address, for example `https://github.com/your-organization/scripts`.
3. In **Access token**, paste the token.
4. Choose **Connect**.

Smart IDE reads the repo first and connects it only when that works. Your scripts then show under **Customer**, and **New script** shows at the top of the list.

The repo's address and the token are encrypted and stay in this browser, or in the desktop app on your computer. In another browser, connect the repo again. See [What is stored where](../concepts/what-is-stored-where.md).

## Create a script

You need a connected repo. Until then, **New script** and **Save a copy** are not shown.

1. Choose **New script** at the top of the **Scripts** list. A tab opens, with **New script, not saved yet** above the text and **Script details** at the right.
2. Type or paste the MOCA text. The editor is the one you use for queries.
3. In **Name**, type a name.
4. In **Folder**, choose where the script goes. See [Choose or add a folder](#choose-or-add-a-folder).
5. In **Description**, say what the script does and which values it takes. It shows in **Find a script**, when you type `/`, and when you point at the script in the list.
6. If the script adds, changes or deletes anything, tick **Changes data on the server**. Smart IDE then asks before it runs.
7. To try the script, choose **Run**. It runs on the connection at the top of the window. The script does not have to be saved first. The results open under it.
8. Choose **Save**, or press **Cmd+S** (Mac) or **Ctrl+S** (Windows). The script is saved to your repo and shows under **Customer**.

**Discard** drops a script you do not want to keep. It asks first. If you close the tab, the page or the desktop app before you save, Smart IDE asks too. **Hide details**, above the text, gives the text more room.

> [!NOTE]
> Everyone who can open the repo can read its scripts. Do not put passwords in a script.

### Choose or add a folder

1. Under **Script details**, choose **Folder**. You see the folders of your repo.
2. Choose a folder, or type in **Find a folder**.
3. To add one, point at the folder it goes in and choose the button at the end of its row, **New folder in** that folder. For the chosen folder, the button is also at the bottom. Type a name and press **Enter**. The new folder is chosen.

![A new script with its details filled in and the folders open](../images/new-script.png)

GitHub keeps no empty folders, so a new folder is made when you save the script.

## Save a query as a script

1. Copy the query from its tab.
2. Choose **New script** and paste it.
3. Fill in the details and choose **Save**, as in [Create a script](#create-a-script).

## Save a copy of a ready-made script

1. Open the script, and choose **Save a copy** above its text. It is also in the script's menu. The copy opens as a new script.
2. Check the name, the folder and the description, and change the text if you want to. If the script has a command and you do not want yours to replace it, clear **Also a / command** or type another name.
3. Choose **Save**.

The ready-made script stays as it is.

## Change your own script

1. Open the script under **Customer**.
2. Change its text, or its name, folder, description or command under **Script details**. **Unsaved changes** shows above the text.
3. To see what you changed in the text, choose **Changes**. It shows the version **On GitHub** and **Yours**, **Side by side** or **Inline**, and names the details that changed. Choose **Back to edit** to go on.
4. Choose **Save**, or **Discard** to go back to the saved version.

If the script takes values, they are at the top of the tab for you to fill in. They are only for this run and are never saved with the script.

Each save is a commit in the repo's default branch, so GitHub keeps the earlier versions.

If someone changed the script in the repo after you opened it, Smart IDE says **This script changed on GitHub** and saves nothing. Choose **Changes** to see both versions, then **Replace GitHub version** to save yours over theirs, or **Back to edit**. If they renamed, moved or deleted the script, you can choose **Save as a new script**.

## Rename or delete your own script

- **Rename**: choose **Rename** in the script's menu, or press **Return** (Mac) or **F2** (Windows). Type the new name and press **Enter**.
- **Move**: open the script, choose another **Folder** under **Script details**, and choose **Save**.
- **Delete**: choose **Delete** in the script's menu, or press **Cmd+Delete** (Mac) or **Delete** (Windows). Then choose **Delete script**.

A new name also renames the script's file in the repo. A script you delete is gone for everyone who uses the repo, and its / command stops working. GitHub keeps it in the repo's history.

Your folders have **Rename** and **Delete** in their menu too. **Delete folder** deletes every file in the folder.

## Make a command of your own

1. [Create a script](#create-a-script), or open one of yours.
2. Under **Script details**, tick **Also a / command**.
3. In **Command**, type its name, for example `/late_orders`. Use letters, numbers and `_`, and start with a letter.
4. In **Values, in order**, type the names of the MOCA variables it takes, with commas between them, for example `ordnum, wh_id`. In the script, use them as `@ordnum` and `@wh_id`. To let the last value take the rest of the line, end the list with `...`.
5. Choose **Save**.

Type `/` in the editor to find it. A value that is left out when you type the command is null in the script.

To replace one of the ready-made commands with your own, give yours the same name, for example `/pol`. The list then says **Customer, replaces ours**, and typing the command runs your script. The ready-made script stays in the menu.

## Change the token or disconnect

1. In **Scripts**, choose the three dots next to **Customer**.
2. Do one of these:
   - To use a new token, for example because the old one expired, choose **Change**, paste it in **Access token** and choose **Connect**.
   - To connect another repo, choose **Change**, type its **Repo address**, paste its token and choose **Connect**.
   - To disconnect, choose **Disconnect**, and **Disconnect** again. Smart IDE forgets the address and the token. The repo and its scripts stay on GitHub.

If you do not need a token any more, delete it on GitHub too.

The same menu has **Open on GitHub**, and **Refresh**, which reads the repo again.

## Add script files on GitHub

You can also add files to the repo without Smart IDE. A script is a file in a folder inside `scripts`, which can have folders of its own, for example `scripts/shipping/late-orders.msql`. File and folder names have only small letters, numbers and hyphens. The file starts with a header, followed by the MOCA text:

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

Leave out `command` and `syntax` for a script without a command, and `values` for one that takes none. A file you add or change on GitHub shows in Smart IDE when you use the scripts more than 5 minutes after it last read the repo, or at once when you choose **Refresh** in the menu next to **Customer**.

## If something goes wrong

- **Enter the address of a repo on github.com.**: only repos on github.com can be connected. Check the address.
- **GitHub did not accept the access token. It may have expired.**: create a new token and [change it](#change-the-token-or-disconnect).
- **There is no such repo, or the access token has no access to it.**: check the address, and that the token is for this repo.
- **1 file can't be shown**, or more files: open the line to see which file and why. Usually its header or its name is not as described in [Add script files on GitHub](#add-script-files-on-github).
- **This changes data on the server** appears for a command of yours that only reads: **Changes data on the server** is ticked for your script. Open it, clear the tick under **Script details** and choose **Save**.
- For other messages, see [Error messages](../reference/error-messages.md#scripts-and--commands).
