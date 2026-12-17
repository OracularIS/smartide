---
title: Error messages
summary: Every message MOCA Client shows when something goes wrong, what it means and what to do.
section: reference
order: 50
keywords: error, message, failed, cannot reach, timeout, invalid username or password, session ended, what to try
---

Messages are listed by where you meet them. Where a message names your server, it shows the server's name and port, for example `wms.example.com:4500`; here that part is written as *server*.

## Connecting to a MOCA server

You see these when you connect, choose **Validate and Save**, or run a query. In the connection panel they start with **Validation failed:**.

### Cannot reach the MOCA server

| Message | What to do |
|---------|------------|
| **Cannot reach MOCA server at** *server*. **Check that the host/port is reachable (VPN, firewall, DNS) and that the server is running.** | Check the server address. In **Direct** mode the server must be reachable from the internet: if it is reachable only from your company network or VPN, use **Local Agent** mode (see [Direct or Local agent](../concepts/connection-modes.md)). In **Local Agent** mode, check that you are on the right network or VPN. |
| **Cannot connect to MOCA server at** *server*. **Server may be down or not accessible from this network.** | The server refused the connection. Check the port in the address, and ask your MOCA administrator whether the server is running. |
| **Cannot resolve hostname:** *server*, followed by a tip | The server's name is not known on this network. Check its spelling, try its IP address, or use **Local Agent** mode. |
| **Connection timeout to** *server*. **Server may be slow or blocking connections.** | The server did not answer in time. Try again; if it keeps happening, ask your MOCA administrator. |
| **Connection failed:** followed by details | Check the address and try again. The details say what failed. |
| **Could not test connection** | In **Local Agent** mode, the agent was not reached: see [Local agent problems](local-agent-problems.md#moca-client-cannot-reach-the-agent). |
| **Sign-in failed** followed by a number | In **Local Agent** mode, the agent refused MOCA Client. See [Local agent problems](local-agent-problems.md#moca-client-cannot-reach-the-agent). |

### Invalid username or password

**Invalid username or password**: the MOCA server did not accept your MOCA user name or password. Choose **Edit** next to the connection, type them again, and choose **Validate and Save**.

### The server did not answer like a MOCA server

**The server answered HTTP** followed by a number **instead of a MOCA reply**: the address leads to a web server, but not to MOCA. Check the service path at the end of the address, for example `/service`.

### The address is not valid

| Message | What to do |
|---------|------------|
| **MOCA server URL is required** | Type the server's address. |
| **The MOCA server address is not a valid http or https URL. Check the connection's URL.** | Type the whole address, for example `https://wms.example.com/service`. Put the user name and password in their own fields, never in the address: MOCA Client takes them out of it and sends nothing to an address that has them. |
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
| **Connection error**, with one of the messages above under it | MOCA Client could not reach the MOCA server: see [Cannot reach the MOCA server](#cannot-reach-the-moca-server). |
| **Failed to fetch**, **NetworkError when attempting to fetch resource** or **Load failed**, often with **Tip: Check your network connection and ensure the MOCA server is accessible.** | MOCA Client could not send the query. In **Local Agent** mode, the agent is not running, your browser is not allowed to reach it, or the agent is restarting with a new version: see [Local agent problems](local-agent-problems.md#moca-client-cannot-reach-the-agent). In **Direct** mode, check your internet connection and try again. |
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
| **There is nothing to run.** | Type a query first. |
| **Nothing is selected to run.** | Only blank space is selected. Select the text to run, or click in the editor to clear the selection and run the whole query. |
| **Only the first selection was run.** | You selected several pieces of text; only the first ran. Run the others one at a time. |
| **A selected line already has a /\* \*/ comment in it. MOCA comments cannot be nested, so nothing was changed.** | Remove the comment on that line first, or select fewer lines. |

## Your session and tenant

| Message | What to do |
|---------|------------|
| **Your session has ended. Please sign in again.** | Sign in again. MOCA Client usually does this for you. |
| **Session expired** on the sign-in page | Choose **Sign In**. |
| **Authentication failed** on the sign-in page | Choose **Sign In** again. If it keeps happening, ask your administrator. |
| **No tenant is selected. Select a tenant to continue.** | Choose a tenant on the **Select tenant** page. |
| **This page belongs to another tenant than the one selected. Reload the page to continue.** | You switched tenant in another tab. Reload the page. |
| **No tenants are available for your account. Please contact your administrator.** | Ask your administrator to give you access. |
| The tenant list could not be loaded, with **Retry** | Choose **Retry**. |

## Saved connections

| Message | What to do |
|---------|------------|
| **Your saved connections could not be loaded right now.** | Nothing was deleted. Choose **Try again**, or wait: MOCA Client tries again when you come back to the window. |
| **Your saved connections could not be read in this browser.** | Nothing was deleted. Open MOCA Client in an up-to-date browser, at its `https://` address, and choose **Try again**. |
| **Your saved connections were saved with a different key and cannot be read.** | They are kept and can come back. Try again later; if they still cannot be read, choose **Start over**, then **Delete and start over**, and add your connections again. |
| **Your connections could not be saved** | MOCA Client saves them again by itself. If the message keeps coming back, reload the page. |
| **Not saved**, or **Not saved: your saved connections have not loaded yet** | Your saved connections had not loaded yet, or you are signed out. Wait, or sign in, and make the change again. |
| **Not saved yet - it will be saved again automatically.** | Nothing to do: MOCA Client saves it by itself. |

## Copying and downloading results

| Message | What to do |
|---------|------------|
| **Too many rows for Excel** or **Too many cells for Excel** | The results are larger than an Excel file can hold. Choose **Download CSV** instead. |
| **Copy failed**, **Download failed** or **Excel download failed** | Try again. For Excel, you can choose **Download CSV** instead. |
| **Still working on the last copy or download** | Wait until it has finished, then try again. |

## Settings that could not be saved

**Editor settings not saved** or **Assistant settings not saved**, with **The browser refused to store them.**: your change works until you reload the page. Check that your browser allows this site to store data.

## Local agent

For the messages the local agent shows, see [Local agent problems](local-agent-problems.md).
