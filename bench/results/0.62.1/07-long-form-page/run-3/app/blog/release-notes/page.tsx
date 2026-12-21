import type { Metadata } from "next";
import { ContentLayout, Prose, TextLink } from "manhart-ui";
import styles from "./article.module.css";

export const metadata: Metadata = {
  title: "What we shipped this quarter",
  description: "Saved views, faster search, bulk editing and more — plus how to upgrade.",
};

export default function ReleaseNotesPage() {
  return (
    <main className={styles.page}>
      <ContentLayout variant="prose" maxWidth="standard">
        <Prose as="article" className={styles.article}>
          <h1>What we shipped this quarter</h1>
          <p className={styles.meta}>
            <time dateTime="2026-12-18">December 18, 2026</time> · 4 min read
          </p>

          <p className={styles.lede}>
            This quarter was about removing friction from the work you do every
            day. Search got faster, editing got wider, and the things you set up
            once now stay set up. Here is what changed, why we built it, and how
            to move your workspace onto the new release.
          </p>

          <h2>The highlights</h2>
          <p>
            Most of these started as requests in support threads and customer
            calls. Every one of them is live for all plans today.
          </p>
          <ul>
            <li>
              <strong>Saved views.</strong> Pin a filter, sort and column layout,
              then share it with your team in one click.
            </li>
            <li>
              <strong>Faster search.</strong> Results now return in under 100 ms
              for workspaces with up to a million records.
            </li>
            <li>
              <strong>Bulk editing.</strong> Select any number of rows and change
              owners, tags or status in a single pass.
            </li>
            <li>
              <strong>Audit log export.</strong> Stream every change to your own
              storage as newline-delimited JSON.
            </li>
          </ul>

          <h2>Under the hood</h2>
          <p>
            Search runs on a new index that updates as you type instead of on a
            schedule, so a record you saved a second ago is already findable. We
            also rewrote the sync layer: the CLI now batches writes, which cut
            the median <code>relay push</code> time by more than half.
          </p>
          <p>
            Configuration moved to a single typed file. If you still have a{" "}
            <code>.relayrc</code>, the upgrade below converts it to{" "}
            <code>relay.config.ts</code> for you.
          </p>

          <h2>What customers are saying</h2>
          <figure className={styles.pullQuote}>
            <blockquote>
              <p>
                Saved views replaced a spreadsheet we had been maintaining by hand
                for two years. The whole team opens the same page on Monday
                morning now.
              </p>
            </blockquote>
            <figcaption>— Priya Raman, Operations Lead at Northwind</figcaption>
          </figure>

          <h2>Upgrading</h2>
          <p>
            The upgrade is backwards compatible and takes about five minutes. Run
            it from the root of your project.
          </p>
          <ol>
            <li>
              Update the CLI with <code>npm install -g relay@3.4</code>.
            </li>
            <li>
              Preview the changes with <code>relay upgrade --dry-run</code> and
              review the generated diff.
            </li>
            <li>
              Apply them with <code>relay upgrade</code>. Your old config is kept
              as <code>.relayrc.bak</code>.
            </li>
            <li>
              Deploy as usual. Saved views and bulk editing appear for everyone
              as soon as the new version is live.
            </li>
          </ol>
          <p>
            Running into trouble? The{" "}
            <TextLink href="https://github.com/relay/relay/releases" rel="noopener">
              full changelog on GitHub
            </TextLink>{" "}
            lists every fix, including the ones too small to mention here.
          </p>

          <hr />

          <h2>Thanks</h2>
          <p>
            To everyone who filed an issue, sat through a prototype call or told
            us plainly what was broken: this release is yours as much as ours.
            Keep it coming — we read every message.
          </p>
        </Prose>
      </ContentLayout>
    </main>
  );
}
