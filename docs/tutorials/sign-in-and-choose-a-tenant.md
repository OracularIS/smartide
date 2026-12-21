---
title: Sign in and choose a tenant
summary: Sign in to Smart IDE for the first time with your organization account, and see which tenant you work in.
section: tutorials
order: 10
keywords: sign in, login, log in, tenant, organization, single sign-on, sso, first time, browser, waiting for your browser, copy address
---

Smart IDE uses your organization account: the one you use for other work applications. You do not need a separate password for Smart IDE.

## Sign in

1. Open Smart IDE in your browser, or start the Smart IDE desktop app.
2. The **Smart IDE** sign-in page appears and takes you to your organization's sign-in page by itself. If it does not, choose **Sign In**.
3. Sign in with your organization account.
4. Smart IDE picks your tenant for you: the one you used last, or else your default organization. See [Which tenant Smart IDE picks](../concepts/tenants-and-sign-in.md#which-tenant-smart-ide-picks).

The editor opens. Your name and tenant show in the account menu, at the top right. To work in another tenant, choose **Switch tenant** in the account menu: see [Switch tenant and sign out](../how-to/switch-tenant-and-sign-out.md).

## Sign in to the desktop app

The desktop app signs you in in your default web browser, like other desktop apps. If that browser is already signed in to your organization account, you do not enter your password again.

1. Start the desktop app. Your organization's sign-in page opens in your web browser, and Smart IDE shows **Waiting for your browser…**.
2. Sign in in the browser. The browser tab then says **You can close this tab and return to Smart IDE.**
3. Smart IDE comes to the front, signed in, in your default organization. Until you sign out, the desktop app keeps the tenant you work in. See [Which tenant Smart IDE picks](../concepts/tenants-and-sign-in.md#which-tenant-smart-ide-picks).

While Smart IDE waits, **Try again** opens the sign-in in your browser again, and **Cancel** stops waiting.

### If your browser does not open

Smart IDE shows **Your web browser could not be opened** and the sign-in address.

1. Choose **Copy**.
2. Open a web browser on the same computer, paste the address into its address bar, and sign in. On a server you use over remote desktop, use a browser inside that remote desktop session: a browser on your own computer cannot finish the sign-in.

Smart IDE keeps waiting and continues by itself when you have signed in. If no browser window appeared after you started Smart IDE, the same address is under **No browser window? Copy the sign-in address**.

> [!NOTE]
> A tenant is the organization you work for in Smart IDE. Each tenant has its own data for the AI assistant. See [Tenants and single sign-on](../concepts/tenants-and-sign-in.md).

## What to do next

Add a connection to your MOCA server and run your first query: see [Your first connection and query](first-connection-and-query.md).

## If something goes wrong

- **Access denied** and **No tenants are available for your account**: ask your administrator to give you access to Smart IDE.
- **Authentication failed**: choose **Sign In** again. If it keeps happening, ask your administrator.
- **Session expired**: choose **Sign In**.
- The browser tab says **This sign-in can't be completed**: the sign-in took too long or was already used. Go back to Smart IDE and choose **Try again**.
- Smart IDE still shows **Waiting for your browser…** after you closed the browser tab without signing in: choose **Try again**.
- Smart IDE signs you in with another account: your web browser is signed in with that account. Sign out of it, or switch account, in the browser, then sign in to Smart IDE again.
- The tenant list does not load: choose **Retry**, or **Refresh tenants** next to the list.
