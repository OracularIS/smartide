---
title: Upload data for the AI assistant
summary: Give the AI assistant your MOCA server's commands, tables and APIs, so its answers fit your system.
section: how-to
order: 92
group: assistant
keywords: ai, sources, upload, data, dataset, mcmd, commands, tables, apis, ingestion, delete
---

The assistant can use your own MOCA commands, tables and APIs, uploaded for a connection. The data is used only when **Require a data source before chat** is on in **Settings**, **AI Assistant**.

## Upload a file

1. Choose the connection at the top of the window.
2. In the AI assistant panel, choose **Show sources**. The **Sources** panel opens.
3. Under **Upload**, drag a file onto **Drag a file here or browse**, or choose **Browse**. The file can be MCMD, HTML, JSON or ZIP, up to 300 MB.
4. Choose **Upload**. **Upload queued** appears.
5. Wait while the data is processed. The status shows **Queued**, then **Processing**, then **Ready**. You can keep working.

Under **Assistant Data**, **Tables**, **Commands** and **APIs** show how many items the assistant can use.

## Delete uploaded data

1. In **Sources**, choose **Delete source data**.
2. Choose what to delete: **Tables**, **Commands** or **APIs**. Choose nothing to delete everything for this connection.
3. Choose **Delete Selected** or **Delete All**. This cannot be undone.

## If something goes wrong

- **Invalid file**: the file is not MCMD, HTML, JSON or ZIP, or is larger than 300 MB.
- **Upload failed**: try again. The message says why.
- **Ingestion failed**: upload the file again, or try another export of the data.
- **Source ingestion in progress** or **Sources not ready yet**: the data is still being processed. Wait, or open **Sources** to see its progress.
- **Please upload some data first**: **Require a data source before chat** is on and this connection has no data yet. Upload a file, or turn the setting off.
