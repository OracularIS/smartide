---
title: Smart IDE
summary: The web and desktop IDE for MOCA, with a query editor, connections, autocomplete and the AI assistant.
section: tutorials
order: 0
---

Open MOCA Client in your browser, or start Smart IDE, the desktop app. This guide covers both: sign in, connect to your MOCA servers, run queries and read their results, and set up the agent.

## What's new in version 2.5.46623

Released 17 December 2026. Agent version 2.2.46620. Desktop app version 1.2.46627. Every release, newest first, is under [Release notes](release-notes/2-5-46623.md).

### MOCA Client

- When an agent shared with other computers turns down a MOCA server on its own computer, MOCA Client now says how that server can be reached.
- Fixed: a user name or password typed into a MOCA server address is taken out at once, and never shown or written to a log. An address that has one is refused with a clear message, and a connection saved with one is marked so you can edit and save it.
- Fixed: a brief network problem no longer signs you out. If the sign-in service cannot be reached for a moment, MOCA Client asks you to try again and keeps you signed in.
- Help opens the user guide in a new tab, as a full documentation site with search, a page list, dark mode and pages that fit a phone. The ? buttons and What to try under a message open the guide at the part about them.
- Fixed: MOCA Client opens in your computer's light or dark setting until you choose a theme. It no longer always starts in dark mode.

### Smart IDE, the desktop app

- In Smart IDE, Help, the ? buttons and What to try open the user guide in your web browser.
- Fixed: Smart IDE opens in your computer's light or dark setting until you choose a theme.
- Fixed: Smart IDE installed for everyone on a computer now installs a waiting update when you open it while nobody else is using it, instead of showing the restart bar later. If someone else has it open, the bar stays as before.
- Fixed: on a Mac, opening Smart IDE again from the Dock after closing its window installs an update it has already downloaded before the window opens.

### The agent

- Fixed: an agent shared with other computers could not reach some cloud-hosted MOCA servers and showed "Cannot reach MOCA server". It now connects to them as it does for your own computer.
- An agent shared with other computers now records each request and the reason it turned one down in its log file, and tells the other computer why in plain words.
- When an agent is shared with other computers using a wildcard certificate, it now shows the address the other computers should use.
- Fixed: a MOCA server address with a password typed into it is never written to the agent's log, and an address the agent cannot read correctly is refused with a clear message.
- An agent that other computers use now reaches a MOCA server on its own computer by the server's usual name, with no extra setting.
- People on other computers reach a MOCA server through the agent only by an address that ends in `/service`, such as `http://wms.example.com:7010/service`.
- Fixed: the agent refuses a MOCA server address that has a user name or password in it, with the same clear message as MOCA Client, and sends nothing to it.
- The computer's updater for Smart IDE installed for everyone installs a waiting update within seconds of everyone closing Smart IDE, or of someone opening it while nobody else is using it.
