---
title: Filter, sort and read results
summary: Find rows in your results, sort them, resize columns and select rows.
section: how-to
order: 60
group: queries
keywords: results, grid, filter, search, sort, column, width, resize, select, rows, null
---

The results show each value exactly as MOCA sent it. An empty cell is a null value. Point at a cell to see its full value.

![The results with a filter and a sorted column](../images/results-grid.png)

A CSV file you open in **Server files** shows in the same grid. See [Work with server files](work-with-server-files.md#open-a-csv-file).

## Filter

1. Type in **Filter results...** above the results.

Only rows with that text in any column stay. The text can be anywhere in the value, and capitals do not matter. The count shows, for example, **12 of 1,234 rows**. Press **Esc** in the box to clear it.

## Sort

1. Click a column's header to sort by it, smallest first. Click again to sort largest first.
2. To sort by a second column too, **Shift+click** its header.

Numbers sort as numbers and dates as dates. Empty values always come last.

## Change a column's width

- Drag the edge of a column's header.
- Double-click the edge to fit the column to its values.
- With the keyboard, on a header: **Alt+Left** and **Alt+Right** (**Option** on a Mac) change the width; **Alt+Enter** fits it.

## Select rows

- Click a row to select it; **Shift+click** selects a range; **Cmd+click** or **Ctrl+click** adds or removes a row.
- **Cmd+A** or **Ctrl+A** selects all rows; **Esc** clears the selection.

Each tab keeps its own filter, sort and column widths while you run its query again.

## If something goes wrong

- **No results match** your filter: change or clear the filter.
- **No data available**: the query ran and returned no rows.
