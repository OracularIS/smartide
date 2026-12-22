---
title: Trust the local agent's certificate
summary: In Safari, let your browser connect securely to the local agent, once, after you start it the first time.
section: how-to
order: 81
group: agent
keywords: certificate, https, not secure, privacy error, ssl, tls, local agent, safari
agent: true
---

Chrome, Edge and Firefox reach the local agent on your computer without a certificate, so they need no step here. Safari reaches it only over a secure (HTTPS) connection, with a certificate the agent makes for your computer. Safari does not ask for permission and does not know that certificate, so you tell it once that it can be trusted. Until then, Smart IDE says **No agent found on this computer**. The desktop app trusts it on its own.

## Trust the certificate

1. Start the local agent. See [Run the local agent](run-the-local-agent.md).
2. In the browser you use for Smart IDE, go to `https://localhost:4700/health` in a new tab. If the agent's dashboard shows another address under **Listening**, such as `https://localhost:4701`, use that address followed by `/health`.

   > **Note:** The browser warns that the connection is not private. This is expected: the certificate is the agent's own.

3. Continue to the page:
   - Chrome: choose **Advanced**, then **Proceed to localhost (unsafe)**.
   - Edge: choose **Advanced**, then **Continue to localhost (unsafe)**.
   - Firefox: choose **Advanced**, then **Accept the Risk and Continue**.
   - Safari: choose **Show Details**, then **visit this website**, and confirm. Safari may ask for your Mac password.
4. Check that the page shows a line starting with `{"status":"healthy"`. The browser now trusts the agent.
5. Go back to Smart IDE, open **Settings** and choose **Connection**.
6. Choose **Local agent**, then **Check again**. If you already see a list of agents, choose **Look again** instead, the round arrow next to **Agents**. Your agent shows in the list as **Connected**, with its version.

These steps are only for the agent on your own computer (`localhost`). An agent on another computer uses your organization's certificate, which your computer must trust. If your browser warns about it, do not continue: ask your IT team. See [Add an agent by its address](run-the-local-agent.md#add-an-agent-by-its-address).

## When you need to do it again

- The certificate is valid for one year. After that the agent makes a new one when it starts, and you trust the new one.
- If you use another browser, trust the certificate in that browser too.

## If something goes wrong

- **The page does not open at all**: the agent is not running, or was started with `--no-tls`. Start it without options.
- **Your browser does not offer to continue**: your organization may not allow it. Use Chrome, Edge or Firefox, which need no certificate, or the desktop app. Or ask your IT team to allow certificates for `localhost`.
- See also [Local agent problems](../reference/local-agent-problems.md).
