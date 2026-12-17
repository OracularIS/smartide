---
title: Data kept and for how long
summary: What MOCA Client keeps for you, where, and when it is removed.
section: reference
order: 60
keywords: data, retention, how long, 30 days, deleted, expire, privacy, kept, saved
---

| What | Where | Kept |
|------|-------|------|
| Your saved connections, with their passwords | This browser, encrypted, for you only | Until you delete them, or 30 days without using them |
| Your sign-in to a MOCA server | This browser, encrypted | 8 hours, then MOCA Client signs in again; removed when you sign out |
| Your AI provider, model and API key | This browser, encrypted | Until you clear them, or 30 days without using them |
| Your sign-in to MOCA Client | This browser | Up to 30 days; removed when you sign out |
| Editor settings, connection mode and the local agent's address | This browser | Until you change them |
| Which tenant you chose | This browser | Until you sign out |
| Autocomplete data: each MOCA server's commands and tables | This browser | Until you delete the last connection to that server |
| Query tabs, their queries and results | Nowhere | Gone when you reload or close MOCA Client |
| The AI assistant's chat | Nowhere | Gone when you reload or clear it |
| Data uploaded for the AI assistant | MOCA Client's online service, for your tenant | Until you delete it |

"30 days without using them" starts again each time you use MOCA Client in that browser.

The local agent keeps its own files on your computer: see [Local agent files and logs](local-agent-files-and-logs.md). The desktop app keeps the same data as the browser, in its own folder: see [What is stored where](../concepts/what-is-stored-where.md).
