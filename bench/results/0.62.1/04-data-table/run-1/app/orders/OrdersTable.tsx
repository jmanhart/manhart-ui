"use client";

import { useEffect, useMemo, useState } from "react";
import { DataTable, Pill, type DataTableColumn, type PillProps, type TableSort } from "manhart-ui";
import { fetchOrders, type Order, type OrderStatus } from "./orders";

type SortKey = "customer" | "placedAt" | "totalCents";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateTime = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" });

const STATUS_TONE: Record<OrderStatus, PillProps["tone"]> = {
  Delivered: "success",
  Shipped: "success",
  Processing: "warning",
  Cancelled: "error",
};

const columns: DataTableColumn<Order>[] = [
  { key: "number", header: "Order", tone: "strong", mono: true },
  { key: "customer", header: "Customer", sortable: true },
  {
    key: "placedAt",
    header: "Date",
    sortable: true,
    cell: (o) => <time dateTime={o.placedAt}>{dateTime.format(new Date(o.placedAt))}</time>,
  },
  {
    key: "totalCents",
    header: "Total",
    align: "end",
    sortable: true,
    cell: (o) => money.format(o.totalCents / 100),
  },
  {
    key: "status",
    header: "Status",
    cell: (o) => <Pill text={o.status} tone={STATUS_TONE[o.status]} interactive={false} />,
  },
];

const compare: Record<SortKey, (a: Order, b: Order) => number> = {
  customer: (a, b) => a.customer.localeCompare(b.customer),
  // ISO 8601 UTC timestamps sort correctly as strings.
  placedAt: (a, b) => (a.placedAt < b.placedAt ? -1 : a.placedAt > b.placedAt ? 1 : 0),
  totalCents: (a, b) => a.totalCents - b.totalCents,
};

export function OrdersTable({ empty }: { empty: boolean }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<TableSort>({ key: "placedAt", direction: "desc" });

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchOrders({ empty }).then((result) => {
      if (cancelled) return;
      setOrders(result);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [empty]);

  const sorted = useMemo(() => {
    const cmp = compare[sort.key as SortKey];
    const sign = sort.direction === "asc" ? 1 : -1;
    // Order number breaks ties so equal keys keep a stable, predictable order.
    return [...orders].sort((a, b) => sign * cmp(a, b) || b.number.localeCompare(a.number));
  }, [orders, sort]);

  return (
    <DataTable
      aria-label="Recent orders"
      columns={columns}
      rows={sorted}
      rowKey="id"
      loading={loading}
      empty="No orders yet."
      sort={sort}
      // The kit cycles asc → desc → off; a third click flips back to asc so
      // each click on a heading simply reverses the order.
      onSortChange={(next) => setSort(next ?? { key: sort.key, direction: "asc" })}
    />
  );
}
