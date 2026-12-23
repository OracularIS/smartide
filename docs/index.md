---
title: Smart IDE
summary: The web and desktop IDE for MOCA, with a query editor, connections, autocomplete and the AI assistant.
section: tutorials
order: 0
---

Open Smart IDE in your browser, or start the Smart IDE desktop app. This guide covers both: sign in, connect to your MOCA servers, run queries and read their results, and set up the agent.

## What's new in version 2.9.46948

Released 22 December 2026. Agent version 2.2.46950. Desktop app version 1.2.46913. The desktop app gets these changes with its next update. Every release, newest first, is under [Release notes](release-notes/2-9-46948.md).

- Cancel a running query: choose **Cancel**, next to **Run**, or press **Cmd+.** (Mac) or **Ctrl+.** (Windows). Smart IDE stops waiting, but MOCA may still finish the command. See [Cancel a query](how-to/run-a-query.md#cancel-a-query).
- The bar at the bottom shows how long a query has been running, and how long it took.
- Fixed: after you changed a connection's address, user name or password, Smart IDE could sign in once more than needed or show an old connection status.
- Fixed: when the agent started slowly, autocomplete could stay empty until the first query had run.
