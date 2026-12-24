---
title: Certificates and your organization's network
summary: What to do when your organization's network checks secure connections, and how certificates affect Smart IDE.
section: concepts
order: 50
keywords: certificate, proxy, organization network, https, ssl, tls, untrusted, root certificate, it department
---

Many organizations check secure (HTTPS) connections on their network with a proxy, which uses the organization's own certificate. Your computer trusts that certificate when your IT team has installed it.

## In the browser

Your browser uses the certificates your computer trusts. If Smart IDE opens without a warning, nothing more is needed.

With the local agent, Chrome, Edge and Firefox need no certificate: they reach the agent on your computer without one. Safari must trust the agent's own certificate once. See [Trust the local agent's certificate](../how-to/trust-the-local-agent-certificate.md).

## In the desktop app

The desktop app, and the agent built into it, trust the certificates your computer trusts: the **Keychain** on a Mac, or the **Trusted Root Certification Authorities** store on Windows. You cannot accept an untrusted certificate in the app itself.

If your IT team sets a proxy server for the computer with `HTTPS_PROXY` or `HTTP_PROXY`, the desktop app uses it, for example to sign in and for the AI assistant.

If the desktop app cannot sign in, or cannot reach a MOCA server, on your organization's network, ask your IT team to install the organization's root certificate in that store.

## With the local agent

The local agent reaches your MOCA server with the certificates your computer trusts, the same way. A MOCA server with a certificate your computer does not trust shows as **Cannot reach MOCA server**.
