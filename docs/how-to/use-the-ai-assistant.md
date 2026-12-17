---
title: Use the AI assistant
summary: Ask the AI assistant to write or explain MOCA commands, and put its answer in the editor.
section: how-to
order: 91
group: assistant
keywords: ai, assistant, chat, ask, generate, moca command, api, curl, insert, copy, valid, invalid
---

Set up the assistant first: see [Set up the AI assistant](set-up-the-ai-assistant.md). You also need a connection that is connected.

## Ask a question

1. Choose **AI Assistant** (the sparkle button) in the bar on the left, or press **Cmd+Shift+A** (macOS) or **Ctrl+Shift+A** (Windows). The panel opens on the right.
2. Under the message box, choose the mode:
   - **MOCA**: MOCA commands and their syntax. This is the default.
   - **API**: API endpoints and curl statements.
3. Type your question, for example `list the open orders for warehouse WH01`, and press **Enter**. **Shift+Enter** starts a new line.

The assistant sees the query in your current tab, so you can ask about it. While it works, it shows its steps, for example **Finding commands** and **Checking syntax**.

## Use the answer

Each MOCA command in an answer has two buttons:

- **Copy to clipboard** copies it.
- **Insert into editor** puts it in your current tab.

> [!WARNING]
> **Insert into editor** replaces everything in the tab. Copy anything you want to keep first, or open a new tab.

The assistant checks the syntax of the MOCA commands it writes:

| You see | Means |
|---------|-------|
| **Valid** on the command, and **Validated** under the answer | The command's syntax is right. It has not been run. |
| **Invalid** on the command | The syntax is wrong. **Insert into editor** is turned off; ask again. |
| **Could not validate** under the answer | The assistant could not get a command that passes the syntax check. Read the command carefully, or ask again. |

Always check a command before you run it, especially one that changes data.

## Clear the chat and close the panel

- Choose **Clear**, then **Clear** again, to start a new chat. The chat is also gone when you reload the page.
- Choose **Close AI Assistant**, or press **Esc**, to close the panel.

## If something goes wrong

| Message | What to do |
|---------|------------|
| **Configure AI** | Choose **Open Settings** and set up the assistant. |
| **Select a connection first** | Choose a connection at the top of the window. |
| **Connection unavailable** | Connect the connection again. |
| **Your API key was rejected. Update it in AI settings.** | Enter your key again in **Settings**, **AI Assistant**. |
| **Rate limit exceeded. Please wait a moment and try again.** | Wait and ask again. |
| **The selected model is not available right now. Choose another model in AI settings.** | Pick another **Model**. |
| **The AI provider could not complete the request. Please try again.** | Ask again. |
