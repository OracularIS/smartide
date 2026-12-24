---
title: Work with server files
summary: Browse, open, edit, upload, download and search the files on your MOCA server.
section: how-to
order: 65
group: queries
keywords: files, server, edit, lesdir, mcmd, places, upload, drag, drop, download, rename, delete, search, compare, changes, diff, log, csv, large file, restricted
---

**Server files** shows the files on the MOCA server of the connection at the top. The folders and your files are at the left, and the file you open is beside them. Your query tabs stay as they are while you use it.

![Server files, with the folders at the left and the Places beside them](../images/server-files.png)

You can:

- [open files](#open-a-file) from the list, a path or a place
- [change them](#change-a-file) and see what you changed before you save
- [add, rename and delete](#add-rename-and-delete) files and folders
- [upload](#upload-files) and [download](#download-a-file) files
- [search](#search) file names, and the text inside files

## Open a file

1. Choose **Server files** in the bar at the left. On a phone, choose **Files** in the bar at the bottom. You see the main folder, `$LESDIR`, and the **Places**.
2. Open a folder with the arrow beside it, or double-click it to go inside. **Up, one folder** goes back.
3. Choose a file. It opens in a tab, with its full path above it. Choose a part of the path to go to that folder. A phone shows only the name.

**Show as list** shows sizes and dates, and lets you sort by them. **Refresh** reads the folders again.

Text files, pictures and CSV files open. You can download other files. Programs, such as `.exe` files, can't be opened, uploaded or downloaded.

## Go to a place or a path

**Places** are the folders people use most. You see them when no file is open, and at any time with the **Places** button beside the path.

| Group | Place | Folder in `$LESDIR` |
|-------|-------|---------------------|
| **Commands and code** | **Commands** | `src/cmdsrc` |
| | **Custom commands** | `src/cmdsrc/usrint` |
| | **RF source** | `src/rfsrc` |
| | **Form logic** | `mtfclient/src/java/com/redprairie/les/formlogic` |
| **Database** | **Database** | `db` |
| | **Tables** | `db/ddl/Tables` |
| | **Safe to load** | `db/data/load/base/safetoload` |
| | **Bootstrap only** | `db/data/load/base/bootstraponly` |
| **Files and output** | **Files** | `files` |
| | **Logs** | `log` |
| | **Reports** | `reports` |
| | **Labels** | `labels` |
| | **Temporary** | `temp` |

**Main folder**, at the top of the **Places** menu, goes back to `$LESDIR`.

To go to any other folder:

1. Choose the field with the folder's name, above the list. It shows the whole path.
2. Type the folder's path. It can start with `$LESDIR`.
3. Press **Enter**. The list shows that folder.

Not every server has every place. If one can't be opened, Smart IDE says so, for example **src/rfsrc can't be opened on this server.**, and the place turns gray until you choose **Refresh**. Choose **Open a path** to type where the folder is on your server.

### If you see Common folders only

Some servers do not share the full list of their main folder. Smart IDE then shows the usual folders it can open, with **Common folders only** above them. Other folders can be there too.

1. Choose **Open a path**.
2. Type the path of the folder and press **Enter**. The folder opens, and stays in the list for this connection in this browser.

## Change a file

1. Open the file and make your changes. A dot on its tab shows that they are not saved, and a blue mark stands beside each changed line.
2. To see everything you changed, choose **Changes**. See [See your changes](#see-your-changes).
3. Choose **Save**. With the cursor in the file, you can also press **Cmd+S** (Mac) or **Ctrl+S** (Windows). The key saves only the file you are working in.

Saving replaces the file on the server at once.

The editor is the one you use for queries, with the same settings. In a command file (`.mcmd`) or a trigger file (`.mtrg`), the MOCA command inside has the same colors, suggestions and help as in a query tab.

If you close a file with changes, Smart IDE asks **Save your changes?** It also asks before you close the page or the desktop app.

### See your changes

1. Choose **Changes**, above the file. You see the version **On the server** and **Yours**, and the number of changes.
2. Use the arrows, **Previous change** and **Next change**, to go through them.
3. Choose **Side by side** for two columns, or **Inline** for one. On a phone, it is always one column.
4. Choose **Back to edit** to go on editing.

Smart IDE remembers your choice of layout and uses it for scripts too. You can also set it in **Settings**, **Editor**.

![The changes of a file side by side, On the server and Yours](../images/server-files-changes.png)

To undo a single change, choose the blue mark beside the line, or right-click the line and choose **Show this change**. You see the old line. Choose **Undo this change** to bring it back. You can turn the marks off in **Settings**, **Editor**.

![A changed line with its mark open, the old line and Undo this change](../images/server-files-mark.png)

## If someone else changed the file

If the file changed on the server after you opened it, Smart IDE does not save over it. It shows **This file changed on the server**.

1. Choose **Compare** to see both versions.
2. Bring over what you need into your version.
3. Choose **Replace server version** (**Replace** on a phone) to save yours over it, or **Back to edit** to go on editing first.

The version on the server is replaced only when you choose **Replace server version**. Until then, **Save** asks again.

## Use the menu of a file or folder

Right-click a file or folder, or choose the three dots at the end of its row. The dots show when you point at the row, and always on a phone.

| Menu of | Items |
|---------|-------|
| A file | **Open**, **Download**, **Copy path**, **Rename**, **Delete** |
| A folder | **New file**, **New folder**, **Upload here**, **Search in this folder**, **Copy path**, **Rename**, **Delete** |

An open file has the same menu, without **Open**, in the three dots above it. If you can't change a file or folder, its menu has only the items that change nothing.

## Add, rename and delete

- **Add**: choose a folder in the list, then **New**, and **New file** or **New folder**. Type a name and choose **Create**. A new file never replaces one that is there.
- **Rename**: choose **Rename** in the menu, or press **Return** (Mac) or **F2** (Windows). Type the new name in the list and press **Enter**. **Esc** keeps the old name.
- **Delete**: choose **Delete** in the menu, or press **Cmd+Delete** (Mac) or **Delete** (Windows). Smart IDE names the file, the connection and the folder. Choose **Delete file** or **Delete folder** to go on. You can't undo it. A folder must be empty first.

The main folders in `$LESDIR` keep their names and can't be deleted, because MOCA needs them.

## Upload files

1. Drag the files from your computer onto a folder in the list. The folder lights up, and you see how many files go there. Below the last row, they go to the folder you are in.
2. Drop them. The bottom of the list shows how far the upload is, for example **Uploading 2 of 3 to cmdsrc**.

You can also choose a folder in the list and then **Upload**, or **Upload here** in its menu. **Stop** ends the upload. Files that are already on the server stay there. Folders can't be uploaded, only files.

### If a name is already in use

Smart IDE never replaces a file by itself. It says that the name is already in the folder and when the file on the server was changed. Choose one of these:

- **Replace**: your file takes the place of the one on the server. You can't undo it.
- **Skip**: the file on the server stays as it is, and the upload goes on with the next file.
- **Stop upload**: nothing more is uploaded.

To give the same answer for the rest, tick **Do the same for the other 2 files** first. The number is that of your files.

![The question when order_types.csv is already in the folder, with Stop upload, Skip and Replace](../images/server-files-name-in-use.png)

## Download a file

1. Open the menu of the file.
2. Choose **Download**.

You can download and upload files of up to 10 MB with **Direct**, and up to 50 MB with **Local agent** or the desktop app.

## Open a large file

Of a text file over 5 MB you see the end, with **Showing the last 1,000 lines.** above it. You can read it but not change it.

Choose **Download** to see all of the file. If the button is not there, the file is too large to download here. With **Direct**, a file of up to 50 MB can be downloaded when you use **Local agent** instead. See [Choose Direct or Local agent](choose-a-connection-mode.md).

## Open a CSV file

A CSV file opens as a table, in the same grid as query results. Its first row is the headings. You can filter, sort, copy and download it as you do there. See [Filter, sort and read results](filter-sort-and-read-results.md).

To change the file, choose **Text** above it. Choose **Table** to go back to the table. A file with more than 5,000 columns opens as text only.

## Search

A search looks in the folder you are in and in every folder inside it. File names come first, because that takes a few seconds. Looking inside the files can take minutes, so you start it yourself.

1. Go to the folder to search in, or choose **Search in this folder** in its menu.
2. Type in **Search file names** and press **Enter**. The files and folders found show under **File names**.
3. To look for the text in the files too, choose **Search inside** with the number of files, for example **Search inside 1,720 files (9 MB)**. What it finds shows under **Inside files**, with the number of lines that match.
4. Choose a result to open it.

While it looks inside files, you see how many files are done and, after a few seconds, about how much time is left. **Stop** ends the search at once and keeps what was found.

![A search for order looking inside files, with the time left and the files found so far](../images/server-files-search.png)

Choose the **X** in the search field, or press **Esc**, to clear the search and see the folders again. A list of results shows up to 500 files, and files over 2 MB are not searched inside.

On a server with **Common folders only**, a search of the main folder says **Common folders searched**. To search another folder, choose **Open a path** and open it first.

With **Direct**, one search looks inside up to 50 MB of files. If it stops there, search a smaller folder, or use **Local agent**.

## When you change or delete the connection

Open files belong to the server they came from.

- **You change the connection's server address**: all open files of that connection are closed. If some have changes that are not saved, Smart IDE asks first. Choose **Change and close files** to go on and lose those changes, or **Cancel** to keep the old address and save the files.
- **The address is changed in another browser tab or window**: the open files of that connection close here too, without a question. Changes that are not saved are lost, and Smart IDE tells you that the files were closed. Save your files before you change the address in another tab.
- **You delete the connection**: if it has files that are not saved, choose **Show files**, then save or close them. You can delete the connection after that. If it is deleted in another tab, its files close here, and changes that are not saved are lost.

A file is never saved to another server than the one it was opened from.

## If something goes wrong

- **View only. Your server does not let you change this file.**: your organization limits who can change files on this server. Ask the person who manages it.
- **Not saved.** with a reason: your changes are still in the tab. Choose **Try again**.
- **This folder was not found.**: check the path. You can start it with `$LESDIR`.
- **No file names match** what you typed: check the spelling, or search inside the files.
- For other messages, see [Error messages](../reference/error-messages.md#server-files).
