import type { Metadata } from "next";
import { OrdersTable } from "./OrdersTable";

export const metadata: Metadata = {
  title: "Orders",
};

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ empty?: string }>;
}) {
  // `/orders?empty` (or `?empty=1`) shows the page as an account with no orders.
  const { empty } = await searchParams;

  return (
    <main
      style={{
        maxWidth: "var(--container-lg)",
        margin: "0 auto",
        padding: "var(--space-6) var(--space-5)",
      }}
    >
      <h1
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "var(--h2-size)",
          fontWeight: "var(--h2-weight)",
          lineHeight: "var(--h2-line-height)",
          margin: "0 0 var(--space-5)",
        }}
      >
        Recent orders
      </h1>
      <OrdersTable empty={empty !== undefined && empty !== "0"} />
    </main>
  );
}
