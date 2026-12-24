---
title: Error messages
summary: Every message Smart IDE shows when something goes wrong, what it means and what to do.
section: reference
order: 50
keywords: error, message, failed, scripts, github, token, server files, cannot reach, timeout, invalid username or password, session ended, what to try
---

Messages are listed by where you meet them. Where a message names your server, it shows the server's name and port, for example `wms.example.com:4500`; here that part is written as *server*.

## Connecting to a MOCA server

You see these when you connect, choose **Validate and Save**, or run a query. In the connection panel they start with **Validation failed:**.

### Cannot reach the MOCA server

| Message | What to do |
|---------|------------|
| **Cannot reach MOCA server at** *server*. **Check that the host/port is reachable (VPN, firewall, DNS) and that the server is running.** | Check the server address. With **Direct**, the server must be reachable from the internet: if it is reachable only from your organization's network or VPN, use **Local agent** (see [Direct or Local agent](../concepts/connection-modes.md)). With **Local agent**, check that you are on the right network or VPN. |
| **Cannot connect to MOCA server at** *server*. **Server may be down or not accessible from this network.** | The server refused the connection. Check the port in the address, and ask your MOCA administrator whether the server is running. |
| **Cannot resolve hostname:** *server*, followed by a tip | The server's name is not known on this network. Check its spelling, try its IP address, or use **Local agent**. |
| **Connection timeout to** *server*. **Server may be slow or blocking connections.** | The server did not answer in time. Try again; if it keeps happening, ask your MOCA administrator. |
| **Connection failed:** followed by details | Check the address and try again. The details say what failed. |
| **Could not test connection** | With **Local agent**, the agent was not reached: see [Local agent problems](local-agent-problems.md#moca-client-cannot-reach-the-agent). |
| **Sign-in failed** followed by a number | With **Local agent**, the agent refused Smart IDE. See [Local agent problems](local-agent-problems.md#moca-client-cannot-reach-the-agent). |

### Invalid username or password

**Invalid username or password**: the MOCA server did not accept your MOCA user name or password. Choose **Edit** next to the connection, type them again, and choose **Validate and Save**.

### The server did not answer like a MOCA server

**The server answered HTTP** followed by a number **instead of a MOCA reply**: the address leads to a web server, but not to MOCA. Check the service path at the end of the address, for example `/service`.

### The address is not valid

| Message | What to do |
|---------|------------|
| **MOCA server URL is required** | Type the server's address. |
| **The MOCA server address is not a valid http or https URL. Check the connection's URL.** | Type the whole address, for example `https://wms.example.com/service`. Put the user name and password in their own fields, never in the address: Smart IDE takes them out of it and sends nothing to an address that has them. |
| **URL must be 255 characters or less** | Check the address: it is too long. |
| **Please provide a connection name** or **Please provide a MOCA server URL** | Fill in the field. |
| **Missing required fields:** followed by the fields | The connection has no user name or password. Choose **Edit**, add them, and choose **Validate and Save**. |
| **Connection saved but validation requires username and password** | The connection is saved. Add a user name and password to check it. |

## Running a query

### MOCA errors

**MOCA Error** followed by a number and MOCA's own message: MOCA ran your command and reported an error, as it would anywhere else. Check the command. A command that finds no rows answers this way too, with MOCA's own number for it.

### The query could not run

| Message | What to do |
|---------|------------|
| **Connection error**, with one of the messages above under it | Smart IDE could not reach the MOCA server: see [Cannot reach the MOCA server](#cannot-reach-the-moca-server). |
| **Failed to fetch**, **NetworkError when attempting to fetch resource** or **Load failed**, often with **Tip: Check your network connection and ensure the MOCA server is accessible.** | Smart IDE could not send the query. With **Local agent**, the agent is not running, your browser is not allowed to reach it, or the agent is restarting with a new version: see [Local agent problems](local-agent-problems.md#moca-client-cannot-reach-the-agent). With **Direct**, check your internet connection and try again. |
| **Connection lost. Your command may not have finished.** | The connection dropped after the command was sent, so Smart IDE cannot tell whether MOCA finished it. If the command changes data, check first whether the change was made. Then choose **Run again** to run the same command on the same connection. |
| **The Smart IDE Agent is installing an update. Try again in a few seconds.** | The local agent is restarting with a new version. Wait a few seconds and run your query again. See [Updates](../how-to/install-the-agent.md#updates). |
| **Query cannot be empty** | Type a query to run. |
| **Query is too long (max 1,000,000 characters)** | Run a shorter query, or part of it. |
| **Internal server error during query execution**, **Streaming error occurred**, **No readable stream available** or **Unknown error** | Something went wrong on the way. Run the query again. |
| **HTTP** followed by a number and a description | The query was refused. Run it again; if it keeps happening, sign out and sign in again. |

### Messages in the editor

These show next to the cursor when you run a query or use **Toggle Comment**, from its keys or the right-click menu.

| Message | What to do |
|---------|------------|
| **Select a connection to run a query.** | Choose a connection at the top of the window. |
| **A query is already running.** | Wait for it to finish. |
| **Go to Queries to run a query.** | **Server files** is shown. Choose **Queries** in the bar at the left. |
| **There is nothing to run.** | Type a query first. |
| **Nothing is selected to run.** | Only blank space is selected. Select the text to run, or click in the editor to clear the selection and run the whole query. |
| **Only the first selection was run.** | You selected several pieces of text; only the first ran. Run the others one at a time. |
| **A selected line already has a /\* \*/ comment in it. MOCA comments cannot be nested, so nothing was changed.** | Remove the comment on that line first, or select fewer lines. |

## Scripts and / commands

### Running a / command

These show in the results. Nothing was sent to the MOCA server.

| Message | What to do |
|---------|------------|
| **There is no command** followed by what you typed. **Type / to see them all.** | Check the name, or type `/` and choose from the list. |
| **Too many values. Use** followed by how to type the command | Put double quotes around a value that has spaces, or remove what is not needed. |
| *Command* **takes no values.** | Type the command alone. |
| *Command* **runs on its own. Select its line, then right-click and choose Run selection.** | The tab has other text below the command. Select the command's line, then press your run key, or right-click and choose **Run selection**. |
| *Command* **was not run. Your own scripts can't be read, and it may be one of them. The Scripts panel says why.** | Open **Scripts**, read the message under **Customer** and choose **Try again**. |
| **The list of commands could not be read. Try again.** | Check your internet connection and run the command again. |

### Your own scripts

These show in the **Scripts** list, or when you connect a repo or save a script. See [Use scripts](../how-to/use-scripts.md).

| Message | What to do |
|---------|------------|
| **The scripts could not be read.** | Choose **Try again**. |
| **Enter the address of a repo on github.com.** | Type the repo's address, for example `https://github.com/your-organization/scripts`. |
| **Enter an access token, without spaces.** | Paste the token again, with nothing before or after it. |
| **GitHub did not accept the access token. It may have expired.** | Create a new token and [change it](../how-to/use-scripts.md#change-the-token-or-disconnect). |
| **There is no such repo, or the access token has no access to it.** | Check the address, and that the token is for this repo. In an organization, an administrator may have to approve the token first. |
| **The access token may not read this repo.** | Give the token read and write access to the repo's contents. |
| **The access token may not save to this repo. It needs to read and write its contents.** or **This could not be saved. The access token needs to read and write the repo's contents.** | Give the token read and write access to the repo's contents, on GitHub. |
| **This script changed on GitHub** | Someone else saved it after you opened it. Choose **Changes** to see both versions. See [Change your own script](../how-to/use-scripts.md#change-your-own-script). |
| **This script is not on GitHub anymore** | Someone else renamed, moved or deleted it. Choose **Save as a new script** to keep yours. |
| **It was changed on GitHub meanwhile. The list has the version that is there now.** | Look at the script or folder in the list, then try again. |
| **That name is taken in this folder. Choose another one.** | Type another name, or choose another folder. |
| **GitHub did not confirm this change. Look at the list before you try again.** | The change may have been made. Choose **Refresh** in the menu next to **Customer** and look before you repeat it. |
| **Choose a folder, or add one.**, **Enter a description.** or **The name needs at least one letter or number.** | Fill in what is missing under **Script details**. |
| **GitHub has had too many requests with this token. Try again later.** | Wait, then try again. |
| **GitHub could not be reached, or its answer could not be read. Try again.** | Check your internet connection and try again. |
| **Your connected repo could not be read on this device. Try again.** | Choose **Try again**. If it keeps happening, choose the three dots next to **Customer** and connect the repo again. |
| **GitHub refused to save to the repo's default branch. The branch may be protected, so that changes need a pull request.** | Ask the repo's administrator to let you save to the default branch, or connect another repo. |
| **This repo was renamed or moved on GitHub. Connect it again with its new address.** | Copy the new address from GitHub and [connect the repo again](../how-to/use-scripts.md#change-the-token-or-disconnect). |
| **The script can't be saved:** followed by the reason | Correct what it names. A script cannot have Groovy (`[[ ]]`) in it. |
| **Your script** followed by its name **is** a command **already.** | Another script of yours has this command. Choose another name. |

## Server files

See [Work with server files](../how-to/work-with-server-files.md).

| Message | What to do |
|---------|------------|
| **Could not open the server's files.** | Read the reason under it, check the connection, and choose **Try again**. |
| **This folder was not found.** | Check the path. You can start it with `$LESDIR`. |
| A folder **can't be opened on this server.** | Your server may not have this folder, or has it under another name. Choose **Open a path** and type where it is. |
| **Common folders only** or **Common folders searched** | The server does not share the full list of its main folder, so some folders may be missing. Choose **Open a path** to go to another one. See [If you see Common folders only](../how-to/work-with-server-files.md#if-you-see-common-folders-only). |
| **Some folders or files could not be read.** | The server refused some of them. The rest is shown. Ask the person who manages the server if you need them. |
| **Showing the last 1,000 lines.** | The file is too large to open whole. Choose **Download**, when it is there, to see all of it. See [Open a large file](../how-to/work-with-server-files.md#open-a-large-file). |
| **The file is** followed by its size, **over the limit of** and a size | The file is too large to open, download or upload here. With **Direct**, try **Local agent**, which takes larger files. |
| **Stopped: one search reads up to** and a size | One search with **Direct** looks inside up to 50 MB. Search a smaller folder, or use **Local agent**. |
| **This file changed on the server** | Someone else saved the file after you opened it. Choose **Compare**. See [If someone else changed the file](../how-to/work-with-server-files.md#if-someone-else-changed-the-file). |
| **Not saved.** followed by the reason | Your changes are still in the tab. Correct what it names and choose **Try again**. |
| **The open files of** a connection **were closed** | The connection's address was changed, or the connection was deleted, in another browser tab or window. Changes that were not saved are lost. See [When you change or delete the connection](../how-to/work-with-server-files.md#when-you-change-or-delete-the-connection). |
| **The address of this connection was changed.** | Nothing was saved or changed. Open the file again, at the new address. |
| **Shown as text. A table has up to 5,000 columns.** | The CSV file has more columns than a table can show. You can still read and change it as text. |
| **Folders can't be uploaded** | Drop files only. To upload a folder's files, make the folder with **New** first. |
| **View only. Your server does not let you change this file.** | Your organization limits who can change files on this server. Ask the person who manages it. |
| **This name is already used in this folder.** | Choose another name. A new file or a rename never replaces a file. |
| A file **is already in** a folder, when you upload | Choose **Replace**, **Skip** or **Stop upload**. See [If a name is already in use](../how-to/work-with-server-files.md#if-a-name-is-already-in-use). |
| **This folder is not empty** | Delete what is in the folder first. |
| **Programs can't be opened here.** or **Programs can't be added here.** | Programs, such as `.exe` files, cannot be used in **Server files**. |
| **1 file was not uploaded**, or more files | The reason is under it, for example a file that is too large. |

## Your session and tenant

| Message | What to do |
|---------|------------|
| **Your session has ended. Please sign in again.** | Sign in again. Smart IDE usually does this for you. |
| **Could not reach the sign-in service. Try again in a moment.** | You stay signed in. Check your internet connection and try again. |
| **Session expired** on the sign-in page | Choose **Sign In**. |
| **Authentication failed** on the sign-in page | Choose **Sign In** again. If it keeps happening, ask your administrator. |
| **No tenant is selected. Select a tenant to continue.** | Choose a tenant on the **Select tenant** page. |
| **This page belongs to another tenant than the one selected. Reload the page to continue.** | You switched tenant in another tab. Reload the page. |
| **No tenants are available for your account. Please contact your administrator.** | Ask your administrator to give you access. |
| The tenant list could not be loaded, with **Retry** | Choose **Retry**. |

## Saved connections

| Message | What to do |
|---------|------------|
| **Your saved connections could not be loaded right now.** | Nothing was deleted. Choose **Try again**, or wait: Smart IDE tries again when you come back to the window. |
| **Your saved connections could not be read in this browser.** | Nothing was deleted. Open Smart IDE in an up-to-date browser, at its `https://` address, and choose **Try again**. |
| **Your saved connections were saved with a different key and cannot be read.** | They are kept and can come back. Try again later; if they still cannot be read, choose **Start over**, then **Delete and start over**, and add your connections again. |
| **Your connections could not be saved** | Smart IDE saves them again by itself. If the message keeps coming back, reload the page. |
| **Not saved**, or **Not saved: your saved connections have not loaded yet** | Your saved connections had not loaded yet, or you are signed out. Wait, or sign in, and make the change again. |
| **Not saved yet - it will be saved again automatically.** | Nothing to do: Smart IDE saves it by itself. |

## Copying and downloading results

| Message | What to do |
|---------|------------|
| **Too many rows for Excel** or **Too many cells for Excel** | The results are larger than an Excel file can hold. Choose **Download CSV** instead. |
| **Copy failed**, **Download failed** or **Excel download failed** | Try again. For Excel, you can choose **Download CSV** instead. |
| **Still working on the last copy or download** | Wait until it has finished, then try again. |

## Settings that could not be saved

**Editor settings not saved** or **Assistant settings not saved**, with **The browser refused to store them.**: your change works until you reload the page. Check that your browser allows this site to store data.

## Local agent

You see these in **Settings**, **Connection**, with **Local agent** chosen.

| Message | What to do |
|---------|------------|
| **No agent found on this computer** | Install or start the agent, then choose **Check again**. See [If no agent is found](../how-to/choose-a-connection-mode.md#if-no-agent-is-found). |
| **The agent you chose is not answering. Check that it is running, or choose another one.** | Start the agent, or choose another in the list. See [Local agent problems](local-agent-problems.md#moca-client-cannot-reach-the-agent). |

### Adding an agent

You see these under **Agent address**. The address you typed is written here as *address*.

| Message | What to do |
|---------|------------|
| **Enter the computer name and port, such as build-pc:4700.** | Type only the computer name, a colon and the port. |
| **Leave out any user name or password: the agent's address has none.** | Type only the computer name and port. |
| **An agent on another computer needs a secure address: leave out http://.** | Type the computer name and port without `http://`. |
| **No agent answers at** *address*. **Check the port and that the agent is running.** | Start the agent on your computer, and type the port its dashboard shows under **Listening**. If your browser asks for permission, choose **Allow**. |
| **No secure answer from** *address*. **Check the name and port, that the agent there accepts other computers, and that this computer trusts its certificate.** | Check the name and port with your administrator, and that you are on your organization's network or VPN. To check the certificate, open the agent's address in your browser, for example `https://agent-host.example.com:4700/health`. If the browser warns about the certificate, do not continue: ask your IT team to make your computer trust it. See [Let other computers use an agent](../how-to/let-other-computers-use-an-agent.md). |

For the messages the local agent shows in its own window, see [Local agent problems](local-agent-problems.md).
