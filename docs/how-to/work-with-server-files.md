---
title: Work with server files
summary: Browse, open, edit, upload, download and search the files on your MOCA server.
section: how-to
order: 65
group: queries
keywords: files, server, edit, lesdir, mcmd, upload, download, rename, delete, search, compare, log
---

**Server files** shows the files on the MOCA server of the connection at the top. Your query tabs stay as they are while you use it.

## Open a file

1. Choose **Server files** at the left. On a phone, open the menu first. You see the folder `$LESDIR`.
2. Open a folder with the arrow beside it, or double-click it to go inside. The **Up** button goes back one folder.
3. Choose a file. It opens in a tab.

**Places** jumps to folders people use often, such as commands and logs. You can also type a path. **Show as list** shows sizes and dates.

Text files, pictures and CSV files open. You can download other files. Of a text file over 5 MB you see the last 1,000 lines. Programs, such as `.exe` files, can't be opened, uploaded or downloaded.

## Change a file

1. Open the file and make your changes. A dot on its tab shows that they are not saved.
2. To see what you changed, choose **Changes**. Choose **Edit**, beside it, to go on editing. The two buttons show while the file has changes that are not saved.
3. Choose **Save**. With the cursor in the file, you can also press **Cmd+S** (Mac) or **Ctrl+S** (Windows). The key saves only the file you are working in, and does nothing elsewhere.

Saving replaces the file on the server at once.

If you close a file with changes, Smart IDE asks **Save your changes?** It also asks before you close the page or the desktop app.

## If someone else changed the file

If the file changed on the server after you opened it, Smart IDE does not save over it. It shows **This file changed on the server**.

1. Choose **Compare** to see both versions side by side.
2. Bring over what you need into your version.
3. Choose **Replace server version** to save yours over it, or **Edit** to go on editing first.

The version on the server is replaced only when you choose **Replace server version**. Until then, **Save** asks again.

## Add, rename and delete

- Choose **+**, or right-click a folder, for **New file**, **New folder** and **Upload files**. A new file never replaces one that is there.
- To rename, right-click and choose **Rename**, or press **Return** (Mac) or **F2** (Windows). Type the new name in the list and press **Enter**; **Esc** keeps the old name. For an open file, **Rename** is also in its **More** menu (the three dots).
- To delete, right-click and choose **Delete**. You can't undo it. A folder must be empty first.

The main folders in `$LESDIR` keep their names and can't be deleted, because MOCA needs them.

## Search

1. Go to the folder to search in.
2. Choose **Search**, type what you look for, and choose **Text in files** or **File names**.
3. Choose **Search this folder**. It looks in the folders inside it too.

A large folder can take a while. Choose **Stop** when you have what you need: the search ends, and the files found so far stay in the list.

## If something goes wrong

- **Save** is not available: your organization limits who can change files on this server. Ask the person who manages it.
- **Not saved.** with a reason: your changes are still in the tab. Choose **Try again**.
- **This folder was not found.**: check the path. You can start it with `$LESDIR`.
