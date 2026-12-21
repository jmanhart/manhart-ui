"use client";

import { useEffect, useMemo, useState } from "react";
import { DataTable, Pill, type DataTableColumn, type TableSort } from "manhart-ui";

type OrderStatus = "Delivered" | "Shipped" | "Processing" | "Cancelled";

interface Order {
  id: string;
  number: string;
  customer: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Integer cents, so sorting and formatting never hit float rounding. */
  totalCents: number;
  status: OrderStatus;
}

const SAMPLE_ORDERS: Order[] = [
  { id: "o_1048", number: "#1048", customer: "Priya Natarajan", date: "2026-12-19", totalCents: 12_450, status: "Processing" },
  { id: "o_1047", number: "#1047", customer: "Marcus Webb", date: "2026-12-18", totalCents: 4_999, status: "Shipped" },
  { id: "o_1046", number: "#1046", customer: "Ana Lucía Ortega", date: "2026-12-18", totalCents: 238_000, status: "Processing" },
  { id: "o_1045", number: "#1045", customer: "Tom Becker", date: "2026-12-16", totalCents: 1_850, status: "Cancelled" },
  { id: "o_1044", number: "#1044", customer: "Yuki Tanaka", date: "2026-12-15", totalCents: 87_320, status: "Delivered" },
  { id: "o_1043", number: "#1043", customer: "Fatima Al-Sayed", date: "2026-12-14", totalCents: 15_600, status: "Shipped" },
  { id: "o_1042", number: "#1042", customer: "Oliver Brandt", date: "2026-12-12", totalCents: 9_475, status: "Delivered" },
  { id: "o_1041", number: "#1041", customer: "Chloé Martin", date: "2026-12-10", totalCents: 1_204_999, status: "Delivered" },
];

const STATUS_TONE: Record<OrderStatus, "success" | "warning" | "error" | "neutral"> = {
  Delivered: "success",
  Shipped: "neutral",
  Processing: "warning",
  Cancelled: "error",
};

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** Stand-in for a real request: resolves after ~1 second. */
function fetchOrders(empty: boolean): Promise<Order[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(empty ? [] : SAMPLE_ORDERS), 1000);
  });
}

const columns: DataTableColumn<Order>[] = [
  { key: "number", header: "Order", tone: "strong", mono: true, width: "14%" },
  { key: "customer", header: "Customer", sortable: true },
  {
    key: "date",
    header: "Date",
    width: "18%",
    sortable: true,
    cell: (o) => <time dateTime={o.date}>{dateFormat.format(new Date(o.date))}</time>,
  },
  {
    key: "total",
    header: "Total",
    width: "16%",
    align: "end",
    sortable: true,
    cell: (o) => money.format(o.totalCents / 100),
  },
  {
    key: "status",
    header: "Status",
    width: "16%",
    cell: (o) => <Pill text={o.status} tone={STATUS_TONE[o.status]} interactive={false} />,
  },
];

function compare(a: Order, b: Order, key: string): number {
  switch (key) {
    case "customer":
      return a.customer.localeCompare(b.customer);
    case "date":
      return a.date.localeCompare(b.date);
    case "total":
      return a.totalCents - b.totalCents;
    default:
      return 0;
  }
}

export function OrdersTable({ empty }: { empty: boolean }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<TableSort>({ key: "date", direction: "desc" });

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchOrders(empty).then((result) => {
      if (cancelled) return;
      setOrders(result);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [empty]);

  const sorted = useMemo(() => {
    const sign = sort.direction === "asc" ? 1 : -1;
    return [...orders].sort((a, b) => sign * compare(a, b, sort.key));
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
      // The kit cycles asc → desc → none; a third click on the same column flips back to asc instead.
      onSortChange={(next) => setSort(next ?? { key: sort.key, direction: "asc" })}
    />
  );
}
