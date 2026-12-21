export type OrderStatus = "Delivered" | "Shipped" | "Processing" | "Cancelled";

export interface Order {
  id: string;
  number: string;
  customer: string;
  /** ISO 8601 timestamp. */
  placedAt: string;
  /** Integer cents, so money never goes through float arithmetic. */
  totalCents: number;
  status: OrderStatus;
}

const SAMPLE_ORDERS: Order[] = [
  { id: "o_10482", number: "#10482", customer: "Priya Raman", placedAt: "2026-12-19T16:42:00Z", totalCents: 18950, status: "Processing" },
  { id: "o_10481", number: "#10481", customer: "Marcus Webb", placedAt: "2026-12-19T09:15:00Z", totalCents: 4200, status: "Processing" },
  { id: "o_10480", number: "#10480", customer: "Elena Sokolova", placedAt: "2026-12-18T21:03:00Z", totalCents: 129999, status: "Shipped" },
  { id: "o_10479", number: "#10479", customer: "Ade Okafor", placedAt: "2026-12-18T11:27:00Z", totalCents: 7550, status: "Shipped" },
  { id: "o_10478", number: "#10478", customer: "Hannah Becker", placedAt: "2026-12-17T14:50:00Z", totalCents: 31000, status: "Cancelled" },
  { id: "o_10477", number: "#10477", customer: "Tomás Herrera", placedAt: "2026-12-16T08:05:00Z", totalCents: 999, status: "Delivered" },
  { id: "o_10476", number: "#10476", customer: "Yuki Tanaka", placedAt: "2026-12-15T19:38:00Z", totalCents: 56420, status: "Delivered" },
  { id: "o_10475", number: "#10475", customer: "Ade Okafor", placedAt: "2026-12-14T13:12:00Z", totalCents: 2375, status: "Delivered" },
  { id: "o_10474", number: "#10474", customer: "Grace Liu", placedAt: "2026-12-12T10:44:00Z", totalCents: 214500, status: "Delivered" },
  { id: "o_10473", number: "#10473", customer: "Oliver Grant", placedAt: "2026-12-11T17:20:00Z", totalCents: 8800, status: "Cancelled" },
];

const FAKE_LATENCY_MS = 1000;

/** Stand-in for an API call. `empty` simulates an account with no orders. */
export function fetchOrders({ empty = false }: { empty?: boolean } = {}): Promise<Order[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(empty ? [] : SAMPLE_ORDERS), FAKE_LATENCY_MS);
  });
}
