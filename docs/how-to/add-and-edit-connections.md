---
title: Add and edit connections
summary: Save the MOCA servers you work with as connections, and change, connect or delete them.
section: how-to
order: 10
group: connections
keywords: connection, server, url, address, add, new, edit, delete, reconnect, username, password, validate
---

A connection is a MOCA server with the user name and password you sign in to it with. You pick the connection to run queries against at the top of the window.

## Add a connection

1. Choose the connection picker at the top of the window (**Select connection...** when none is chosen).
2. Choose **+** (**Add connection**), or **Add your first connection** when you have none. The **New Connection** panel opens.
3. In **Connection Name**, type a name you will recognise, for example `Example DC - Test`.
4. In **MOCA Server URL**, type the full address of the MOCA server, with `http://` or `https://`, the port if it has one, and the service path, for example `https://wms.example.com/service`. Leave the user name and password out of it: they go in their own fields, and Smart IDE takes them out of the address. If it cannot tell where they end, it hides the address instead: type it again without them.
5. Type your MOCA **Username** and **Password**.
6. Choose the arrow next to **Save** (**More save options**).
7. Choose **Validate and Save**. Smart IDE signs in to the server first, and saves the connection only when that works.

To save without signing in first, choose **Save** instead. You can connect later.

## Connect

1. Choose the connection picker at the top of the window.
2. Choose the connection. Smart IDE signs in to it, and its status shows **Connecting**, then **Connected**.

If a connection shows as disconnected, choose its **Connect** button (the circular arrow) in the list.

## Edit a connection

1. Choose the connection picker at the top of the window.
2. Choose **Edit** next to the connection.
3. Change what you need, then choose **Save**, or **Validate and Save** to check it.

A connection marked **Sign-in details in the address: edit and save this connection** was saved with a user name or password in its address. Edit it and choose **Save**: the address is saved without them. Check that its **Username** and **Password** fields hold them.

If you change the server address while files of this connection are open in **Server files**, those files are closed. When some have changes that are not saved, Smart IDE asks **Change the server address?** first. Choose **Cancel** to go back and save them, or **Change and close files** to lose those changes.

## Delete a connection

1. Choose the connection picker at the top of the window.
2. Choose **Delete** (the bin) next to the connection.
3. In **Delete Connection**, choose **Delete**. This cannot be undone.

You can also delete a connection from **Edit Connection**, under **Danger Zone**.

If the connection has server files with changes that are not saved, Smart IDE names how many. Choose **Show files**, save or close them, and delete the connection after that.

## Where connections are kept

Your connections are saved in this browser, for you only, and the passwords are encrypted. If you do not open Smart IDE in this browser for 30 days, your saved connections are removed. See [What is stored where](../concepts/what-is-stored-where.md).

## If something goes wrong

- **Validation failed: Could not test connection**: with **Local agent**, the agent is not running, or your browser is not allowed to reach it. See [Local agent problems](../reference/local-agent-problems.md#moca-client-cannot-reach-the-agent).
- **Connection failed** when you choose **Connect**: the message under it says why. See [Error messages](../reference/error-messages.md#connecting-to-a-moca-server).
- **Validation failed** with another message: see [Error messages](../reference/error-messages.md#connecting-to-a-moca-server).
- The URL is refused: type the full address, including `http://` or `https://` and the service path.
- **Your saved connections could not be loaded right now**, or **could not be read**: see [Error messages](../reference/error-messages.md#saved-connections).
