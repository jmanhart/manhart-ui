"use client";

import { Button, CloseIcon, CopyIcon, LockIcon, SearchIcon, Tooltip, toast } from "manhart-ui";

async function copyLink() {
  try {
    await navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied");
  } catch {
    toast.error("Couldn't copy the link");
  }
}

export default function EditorPage() {
  return (
    <main
      style={{
        maxWidth: "var(--container-md)",
        margin: "0 auto",
        padding: "var(--space-6) var(--space-4)",
      }}
    >
      <div
        role="group"
        aria-label="Document actions"
        style={{ display: "flex", gap: "var(--space-1)", marginBottom: "var(--space-4)" }}
      >
        <Tooltip content="Copy a link to this page" placement="bottom">
          <Button type="button" variant="tertiary" size="small" aria-label="Copy link" onClick={copyLink}>
            <CopyIcon />
          </Button>
        </Tooltip>
        <Tooltip content="Search the document" placement="bottom">
          <Button
            type="button"
            variant="tertiary"
            size="small"
            aria-label="Search"
            onClick={() => console.log("search")}
          >
            <SearchIcon />
          </Button>
        </Tooltip>
        {/* A disabled button gets no pointer or focus events, so the tooltip sits on a focusable wrapper. */}
        <Tooltip content="Locking isn't available for this document" placement="bottom">
          <span tabIndex={0} style={{ display: "inline-flex" }}>
            <Button type="button" variant="tertiary" size="small" aria-label="Lock document" disabled>
              <LockIcon />
            </Button>
          </span>
        </Tooltip>
        <Tooltip content="Close the document" placement="bottom">
          <Button
            type="button"
            variant="tertiary"
            size="small"
            aria-label="Close"
            onClick={() => console.log("close")}
          >
            <CloseIcon />
          </Button>
        </Tooltip>
      </div>

      <h1
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "var(--h1-size)",
          fontWeight: "var(--h1-weight)",
          marginBottom: "var(--space-4)",
        }}
      >
        Untitled document
      </h1>
      <p style={{ fontSize: "var(--p-size)", color: "var(--text-secondary)" }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis
        dapibus. Vestibulum id ligula porta felis euismod semper, sed posuere consectetur est at lobortis.
      </p>
    </main>
  );
}
