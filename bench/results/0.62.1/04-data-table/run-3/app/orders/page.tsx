import { TextLink } from "manhart-ui";
import { OrdersTable } from "./OrdersTable";

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const empty = (await searchParams).empty === "1";

  return (
    <main
      style={{
        maxWidth: "var(--container-lg)",
        margin: "0 auto",
        padding: "var(--space-6) var(--space-4)",
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: "var(--space-4)",
          marginBottom: "var(--space-5)",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "var(--h2-size)",
            fontWeight: "var(--h2-weight)",
            lineHeight: "var(--h2-line-height)",
            color: "var(--text-primary)",
          }}
        >
          Recent orders
        </h1>
        {empty ? (
          <TextLink href="/orders" size="small">
            View sample orders
          </TextLink>
        ) : (
          <TextLink href="/orders?empty=1" size="small">
            View with no orders
          </TextLink>
        )}
      </header>
      <OrdersTable empty={empty} />
    </main>
  );
}
