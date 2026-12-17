---
title: Copy and download results
summary: Copy rows to paste into Excel, or download your results as a CSV or Excel file.
section: how-to
order: 61
group: queries
keywords: copy, paste, excel, csv, download, export, xlsx, clipboard, save
---

Copying and downloading use the rows as you see them: filtered, sorted and with the columns in their order.

## Copy rows

1. Select the rows. See [Filter, sort and read results](filter-sort-and-read-results.md#select-rows).
2. Press **Cmd+C** or **Ctrl+C**, or right-click and choose **Copy row** (**Copy 5 rows** when you selected five), or **Copy row with headers** to include the column names.

To copy one value exactly as it is, right-click it and choose **Copy cell**. To copy everything, choose **Copy all rows**, which shows how many there are. Paste into Excel or another program.

## Download a file

1. Choose the download button above the results (**Copy or download results**), or right-click the results.
2. Choose **Download CSV** or **Download Excel (.xlsx)**.

The file is named after the connection, with the date and time, for example `Example DC - Test 2026-11-04 09-30-00.csv`. In the desktop app, you choose where to save it.

In a CSV file and in copied rows, a value that starts with `=`, `+`, `-` or `@` gets an apostrophe in front, so a spreadsheet shows it as text instead of running it as a formula. Numbers such as `-5` are left as they are. An Excel file keeps every value as it is.

## If something goes wrong

- **Too many rows for Excel** or **Too many cells for Excel**: an Excel file cannot hold that much. Choose **Download CSV**.
- **Copy failed**, **Download failed** or **Excel download failed**: try again. For Excel, you can choose **Download CSV** instead.
