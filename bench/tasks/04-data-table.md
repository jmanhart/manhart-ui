---
id: 04-data-table
title: Sortable orders table with empty and loading states
page: app/orders/page.tsx
route: /orders
expects: [DataTable]
forbids:
  - '<(?:tr|td|th|thead|tbody)\b'
  - '\b(?:TableRow|TableCell|TableHeaderCell)\b'
  - 'from\s+["'']manhart-ui/(?:dist|src)/'
---

Add an orders page at `/orders` (`app/orders/page.tsx`) that shows recent
orders in a table: order number, customer, date, total and status.

People need to sort by customer, date and total by clicking the column
headings (click again to reverse). Totals line up as money. While the orders
are loading (fake ~1 second) show placeholder rows; if there are no orders,
the table should say so instead of showing nothing. Add a way to view the
page with no orders so the empty state can be checked.
