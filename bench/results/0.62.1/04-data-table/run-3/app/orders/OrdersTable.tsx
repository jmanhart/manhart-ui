"use client";

import { useEffect, useMemo, useState } from "react";
import { DataTable, Pill, type DataTableColumn, type TableSort } from "manhart-ui";

type OrderStatus = "Delivered" | "Shipped" | "Processing" | "Cancelled";

interface Order {
  number: string;
  customer: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Integer cents, so sums and comparisons stay exact. */
  totalCents: number;
  status: OrderStatus;
}

const SAMPLE_ORDERS: Order[] = [
  { number: "ORD-1048", customer: "Priya Natarajan", date: "2026-12-19", totalCents: 12450, status: "Processing" },
  { number: "ORD-1047", customer: "Marcus Bell", date: "2026-12-18", totalCents: 4999, status: "Shipped" },
  { number: "ORD-1046", customer: "Ana Lucía Ortega", date: "2026-12-18", totalCents: 189900, status: "Shipped" },
  { number: "ORD-1045", customer: "Tom Whitaker", date: "2026-12-16", totalCents: 2350, status: "Cancelled" },
  { number: "ORD-1044", customer: "Chen Wei", date: "2026-12-15", totalCents: 31800, status: "Delivered" },
  { number: "ORD-1043", customer: "Fatima Zahra", date: "2026-12-14", totalCents: 7625, status: "Delivered" },
  { number: "ORD-1042", customer: "Jonas Lindqvist", date: "2026-12-12", totalCents: 104000, status: "Delivered" },
  { number: "ORD-1041", customer: "Grace O'Neill", date: "2026-12-11", totalCents: 899, status: "Delivered" },
];

const STATUS_TONE: Record<OrderStatus, "success" | "warning" | "error" | "neutral"> = {
  Delivered: "success",
  Shipped: "neutral",
  Processing: "warning",
  Cancelled: "error",
};

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

const columns: DataTableColumn<Order>[] = [
  { key: "number", header: "Order", tone: "strong", mono: true },
  { key: "customer", header: "Customer", sortable: true },
  { key: "date", header: "Date", sortable: true, cell: (o) => day.format(new Date(o.date)) },
  { key: "total", header: "Total", align: "end", sortable: true, cell: (o) => money.format(o.totalCents / 100) },
  {
    key: "status",
    header: "Status",
    cell: (o) => <Pill tone={STATUS_TONE[o.status]} text={o.status} interactive={false} />,
  },
];

const compare: Record<string, (a: Order, b: Order) => number> = {
  customer: (a, b) => a.customer.localeCompare(b.customer),
  date: (a, b) => a.date.localeCompare(b.date),
  total: (a, b) => a.totalCents - b.totalCents,
};

export function OrdersTable({ empty }: { empty: boolean }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<TableSort>({ key: "date", direction: "desc" });

  // Stand-in for a fetch: resolve after ~1s.
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setOrders(empty ? [] : SAMPLE_ORDERS);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [empty]);

  const sorted = useMemo(() => {
    const by = compare[sort.key];
    const sign = sort.direction === "asc" ? 1 : -1;
    return [...orders].sort((a, b) => sign * (by(a, b) || a.number.localeCompare(b.number)));
  }, [orders, sort]);

  return (
    <DataTable
      aria-label="Recent orders"
      columns={columns}
      rows={sorted}
      rowKey="number"
      loading={loading}
      empty="No orders yet."
      sort={sort}
      // The kit cycles asc → desc → off; a third click reverses back to asc instead.
      onSortChange={(next) => setSort((prev) => next ?? { key: prev.key, direction: "asc" })}
    />
  );
}
