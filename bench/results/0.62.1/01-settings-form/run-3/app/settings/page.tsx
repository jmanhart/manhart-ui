import type { Metadata } from "next";
import { SettingsForm } from "./SettingsForm";

export const metadata: Metadata = {
  title: "Account settings",
};

export default function SettingsPage() {
  return (
    <main
      style={{
        maxWidth: "var(--container-sm)",
        margin: "0 auto",
        padding: "var(--space-8) var(--space-4)",
      }}
    >
      <h1
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "var(--h2-size)",
          fontWeight: "var(--h2-weight)",
          lineHeight: "var(--h2-line-height)",
          marginBottom: "var(--space-6)",
        }}
      >
        Account settings
      </h1>
      <SettingsForm />
    </main>
  );
}
