---
title: Data kept and for how long
summary: What Smart IDE keeps for you, where, and when it is removed.
section: reference
order: 60
keywords: data, retention, how long, 30 days, deleted, expire, privacy, kept, saved
---

| What | Where | Kept |
|------|-------|------|
| Your saved connections, with their passwords | This browser, encrypted, for you only | Until you delete them, or 30 days without using them |
| Your sign-in to a MOCA server | This browser, encrypted | 8 hours, then Smart IDE signs in again; removed when you sign out |
| Your AI API key | This browser, encrypted | Until you clear it, or 30 days without using it |
| The GitHub repo you connected in **Scripts**: its address and your access token | This browser, encrypted, for you only | Until you disconnect it, or 30 days without using it |
| Which scripts you opened last (**Recent**), and the names of your own / commands | This browser, for you only | The last 10 scripts, until you open others; the names, until you disconnect the repo |
| Folders you opened by their path in **Server files**, on a server with **Common folders only** | This browser, for you only | Until the connection's address changes. The last 50 for each connection |
| Your own scripts | Your GitHub repo. Smart IDE holds a copy only while it is open | Until you delete them in the repo |
| Your AI provider and model, and **Require a data source before chat** | Your account, with a copy in this browser | Until you change them |
| Your sign-in to Smart IDE | This browser | Up to 30 days; removed when you sign out |
| Editor settings, theme, and which release notes you have seen | Your account, with a copy in this browser | Until you change them |
| The connection you selected | This browser | Until you select another or delete it |
| The connection you last used in each tenant, by its name | Your account | Until you choose another |
| Your choice of **Direct** or **Local agent**, the local agent you chose and the agents you added | This browser | Until you change them |
| Which tenant you chose | This browser | Until you sign out |
| The tenant you used last | Your account | Until you use another |
| Autocomplete data: each MOCA server's commands and tables | This browser | Until you delete the last connection to that server |
| Query tabs, their queries and results | Nowhere | Gone when you reload or close Smart IDE |
| Server files and scripts of your own you have open, with changes you have not saved | Nowhere | Gone when you reload or close Smart IDE, which asks first |
| The AI assistant's chat | Nowhere | Gone when you reload or clear it |
| Data uploaded for the AI assistant | Smart IDE's online service, for your tenant | Until you delete it |

"30 days without using them" starts again each time you use Smart IDE in that browser.

The local agent keeps its own files on your computer: see [Local agent files and logs](local-agent-files-and-logs.md). The desktop app keeps the same data as the browser, in its own folder, and keeps your settings and last connection there too instead of in your account: see [What is stored where](../concepts/what-is-stored-where.md).
