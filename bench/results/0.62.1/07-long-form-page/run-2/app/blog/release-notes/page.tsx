import type { Metadata } from "next";
import { ContentLayout, Prose, TextLink } from "manhart-ui";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "What we shipped this quarter",
  description: "Release notes: shared workspaces, a faster sync engine, audit logs and how to upgrade to 4.0.",
};

export default function ReleaseNotesPage() {
  return (
    <main className={styles.page}>
      <ContentLayout variant="prose" maxWidth="standard">
        <Prose as="article" className={styles.article}>
          <header className={styles.header}>
            <p className={styles.eyebrow}>
              Release notes · <time dateTime="2026-12-18">December 18, 2026</time>
            </p>
            <h1>What we shipped this quarter</h1>
            <p className={styles.lede}>
              Three months, four minor releases and one major one. This quarter was about making
              teams faster together: shared workspaces, a sync engine rebuilt from the ground up,
              and the audit trail many of you have been asking for since the beta. Self-hosting?
              Skip ahead to the <TextLink href="#upgrading">upgrade steps</TextLink>.
            </p>
          </header>

          <h2 id="highlights">Highlights</h2>
          <p>
            Version 4.0 is the biggest release since launch. Most of the work happened under the
            hood, but a handful of changes will show up in your day-to-day straight away.
          </p>
          <ul>
            <li>
              <strong>Shared workspaces.</strong> Invite your whole team into one workspace, with
              per-project roles instead of a single admin switch.
            </li>
            <li>
              <strong>A new sync engine.</strong> Changes now reach other devices in under 200ms on
              a typical connection, and offline edits merge without conflicts.
            </li>
            <li>
              <strong>Audit log.</strong> Every permission change, export and deletion is recorded
              and searchable for 12 months on the Team plan.
            </li>
            <li>
              <strong>Keyboard-first navigation.</strong> Press <code>⌘K</code> anywhere to jump to a
              project, a teammate or a setting.
            </li>
          </ul>

          <h2 id="performance">Performance</h2>
          <p>
            The old sync engine polled for changes every few seconds. The new one keeps a single
            connection open and streams only what changed, so large projects open roughly three
            times faster and the desktop app uses about half the memory it used to.
          </p>

          <figure className={styles.pullQuote}>
            <blockquote>
              <p>
                “We moved forty people onto shared workspaces in an afternoon. The sync is so fast
                that nobody noticed the switch — which is exactly what we wanted.”
              </p>
            </blockquote>
            <figcaption>Priya Raman, Head of Operations at Northwind</figcaption>
          </figure>

          <h2 id="upgrading">Upgrading to 4.0</h2>
          <p>
            Cloud workspaces were upgraded automatically. If you self-host, the migration takes a
            few minutes and can be rolled back until you remove the old data directory.
          </p>
          <ol>
            <li>
              Back up your data with <code>acme backup --out ./backup</code>.
            </li>
            <li>
              Install the new CLI: <code>npm install -g @acme/cli@4</code>.
            </li>
            <li>
              Preview the migration with <code>acme migrate --dry-run</code> and check the report
              for warnings.
            </li>
            <li>
              Run <code>acme migrate</code>, then restart the server.
            </li>
          </ol>
          <p>
            Running into trouble? Every step is safe to repeat, so you can restore the backup and
            start again from step one.
          </p>

          <hr />

          <h2 id="thanks">Thanks</h2>
          <p>
            Thank you to everyone who filed bugs, joined the beta and sat through early builds
            with us. Most of what shipped this quarter started as one of your messages. Keep them
            coming — we read every one.
          </p>
        </Prose>
      </ContentLayout>
    </main>
  );
}
