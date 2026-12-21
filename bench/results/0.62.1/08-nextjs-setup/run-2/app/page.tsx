"use client";

import { Button, toast } from "manhart-ui";

export default function Home() {
  return (
    <main style={{ padding: "var(--space-6)" }}>
      <h1 style={{ marginBottom: "var(--space-4)" }}>Bench app</h1>
      <Button type="button" onClick={() => toast.success("Saved")}>
        Save
      </Button>
    </main>
  );
}
