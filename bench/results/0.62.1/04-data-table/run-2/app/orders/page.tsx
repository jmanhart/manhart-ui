import { OrdersTable } from "./OrdersTable";

export const metadata = {
  title: "Orders",
};

// `/orders?empty` (or `?empty=1`) shows the page with no orders, to check the empty state.
export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ empty?: string | string[] }>;
}) {
  const { empty } = await searchParams;

  return (
    <main
      style={{
        maxWidth: "var(--container-lg)",
        margin: "0 auto",
        padding: "var(--space-6) var(--space-4)",
      }}
    >
      <h1
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "var(--h2-size)",
          fontWeight: "var(--h2-weight)",
          lineHeight: "var(--h2-line-height)",
          color: "var(--text-primary)",
          marginBottom: "var(--space-5)",
        }}
      >
        Recent orders
      </h1>
      <OrdersTable empty={empty !== undefined && empty !== "0"} />
    </main>
  );
}
