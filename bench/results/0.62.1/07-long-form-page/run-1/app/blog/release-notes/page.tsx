import type { Metadata } from "next";
import { ContentLayout, Prose, TextLink } from "manhart-ui";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "What we shipped this quarter",
  description: "Release notes for Q4 2026: sortable tables, long-form prose, new form controls and an easier setup.",
};

export default function ReleaseNotesPage() {
  return (
    <main className={styles.page}>
      <ContentLayout variant="prose" maxWidth="standard">
        <Prose as="article" className={styles.article}>
          <header>
            <h1>What we shipped this quarter</h1>
            <p className={styles.meta}>
              <time dateTime="2026-12-20">December 20, 2026</time> · Release notes
            </p>
          </header>

          <p className={styles.lede}>
            This quarter was about the pages you live in every day: the tables you scan, the
            forms you fill in and the long articles you read. Nothing here needs a rewrite, and
            most of it lands the moment you update.
          </p>

          <h2>Highlights</h2>
          <p>
            Here is what changed, roughly in the order you are likely to notice it. Every item
            ships behind the same props you already use, so existing screens keep working.
          </p>
          <ul>
            <li>
              <strong>Sortable data tables.</strong> Mark a column <code>sortable</code> and pass{" "}
              <code>sort</code> / <code>onSortChange</code>; row selection and loading rows come
              with it.
            </li>
            <li>
              <strong>Long-form prose.</strong> Wrap an article in <code>Prose</code> and plain
              lists, quotes and rules pick up the site&apos;s typography, like this page does.
            </li>
            <li>
              <strong>Indeterminate progress.</strong> Leave out <code>value</code> and the bar
              animates until you know how far along you are.
            </li>
            <li>
              <strong>A combobox you can type into.</strong> Filter long lists as you type, then
              pick with the arrow keys and Enter.
            </li>
            <li>
              <strong>Accessibility fixes</strong> across search, lists, icons and buttons, so
              screen readers announce what you see.
            </li>
          </ul>

          <h2>Upgrading</h2>
          <p>
            Most teams finish in under ten minutes. If you skipped last quarter&apos;s release, do
            the steps in order; each one is safe to deploy on its own.
          </p>
          <ol>
            <li>
              Update the package with <code>pnpm add github:jmanhart/manhart-ui</code>.
            </li>
            <li>
              Import both <code>manhart-ui/tokens.css</code> and{" "}
              <code>manhart-ui/components.css</code> once, at the app root.
            </li>
            <li>
              Optionally add <code>manhart-ui/base.css</code> after the tokens to get the body
              background, colour and font for free.
            </li>
            <li>
              Replace any hand-written <code>&lt;table&gt;</code> with <code>DataTable</code> and
              move your sorting into <code>onSortChange</code>.
            </li>
            <li>Deploy, then check one table and one form in each theme.</li>
          </ol>

          <h2>What customers are saying</h2>
          <p>
            We shipped the table work early to a handful of teams who had been sorting data by
            hand. One of them summed it up better than we could:
          </p>
          <figure className={styles.pullQuote}>
            <blockquote>
              <p>
                We deleted four hundred lines of table code the week this came out, and our
                reports finally look like the rest of the product.
              </p>
            </blockquote>
            <figcaption>— Priya Natarajan, Head of Operations at Northwind</figcaption>
          </figure>

          <h2>What&apos;s next</h2>
          <p>
            Next quarter we are turning to navigation: faster drawers, a richer table of contents
            and more bullet styles for prose. Every example from this post, and the rest of the
            components, are on the{" "}
            <TextLink href="https://ui.manhart.io" target="_blank" rel="noopener">
              live docs site
            </TextLink>
            .
          </p>

          <hr />

          <h2>Thanks</h2>
          <p>
            Thank you to everyone who filed an issue, sent a fix or told us where things felt
            rough. Most of this quarter started as one of your messages, so keep them coming.
          </p>
        </Prose>
      </ContentLayout>
    </main>
  );
}
