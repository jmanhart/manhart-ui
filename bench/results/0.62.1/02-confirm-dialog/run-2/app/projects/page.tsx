"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Button, ContentLayout, List, ListRow, Modal, toast } from "manhart-ui";

interface Project {
  id: string;
  name: string;
  updatedAt: string; // ISO date
}

const INITIAL_PROJECTS: Project[] = [
  { id: "atlas", name: "Atlas", updatedAt: "2026-12-18" },
  { id: "beacon", name: "Beacon", updatedAt: "2026-12-02" },
  { id: "cartographer", name: "Cartographer", updatedAt: "2026-11-21" },
  { id: "driftwood", name: "Driftwood", updatedAt: "2026-10-09" },
  { id: "ember", name: "Ember", updatedAt: "2026-08-30" },
];

// Fixed locale + UTC so the server render and hydration agree.
const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

// Re-point the accent token at the kit's red so the confirm reads as destructive
// (hover/press shades derive from --accent, so they follow).
const destructiveStyle = {
  "--accent": "var(--red100)",
  "--accent-text": "#ffffff",
} as CSSProperties;

const DESCRIPTION_ID = "delete-project-description";
const HEADING_ID = "projects-heading";
const deleteButtonId = (projectId: string) => `delete-project-${projectId}`;

export default function ProjectsPage() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [pending, setPending] = useState<Project | null>(null);
  // Element id to focus after a delete removes the button that opened the dialog.
  const [focusTarget, setFocusTarget] = useState<string | null>(null);

  useEffect(() => {
    if (focusTarget === null) return;
    document.getElementById(focusTarget)?.focus();
    setFocusTarget(null);
  }, [focusTarget]);

  function confirmDelete() {
    if (!pending) return;
    const index = projects.findIndex((p) => p.id === pending.id);
    const remaining = projects.filter((p) => p.id !== pending.id);
    const next = remaining[index] ?? remaining[index - 1];
    setProjects(remaining);
    setPending(null);
    setFocusTarget(next ? deleteButtonId(next.id) : HEADING_ID);
    toast.success(`Deleted “${pending.name}”`);
  }

  return (
    <main style={{ padding: "var(--space-6) var(--space-4)" }}>
      <ContentLayout variant="prose" maxWidth="medium">
        <h1
          id={HEADING_ID}
          tabIndex={-1}
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "var(--h1-size)",
            fontWeight: "var(--h1-weight)",
            marginBottom: "var(--space-5)",
            outline: "none",
          }}
        >
          Projects
        </h1>

        {projects.length === 0 ? (
          <p style={{ color: "var(--text-secondary)" }}>No projects left.</p>
        ) : (
          <List aria-label="Projects">
            {projects.map((project) => (
              <ListRow
                key={project.id}
                title={project.name}
                description={
                  <>
                    Last updated{" "}
                    <time dateTime={project.updatedAt}>
                      {dateFormat.format(new Date(project.updatedAt))}
                    </time>
                  </>
                }
                end={
                  <Button
                    id={deleteButtonId(project.id)}
                    type="button"
                    variant="tertiary"
                    size="small"
                    aria-label={`Delete ${project.name}`}
                    aria-haspopup="dialog"
                    onClick={() => setPending(project)}
                  >
                    Delete
                  </Button>
                }
              />
            ))}
          </List>
        )}
      </ContentLayout>

      <Modal
        open={pending !== null}
        onClose={() => setPending(null)}
        title={pending ? `Delete “${pending.name}”?` : undefined}
        size="sm"
        role="alertdialog"
        aria-describedby={DESCRIPTION_ID}
        footer={
          <>
            <Button type="button" variant="secondary" data-autofocus onClick={() => setPending(null)}>
              Cancel
            </Button>
            <Button type="button" variant="accent" style={destructiveStyle} onClick={confirmDelete}>
              Delete
            </Button>
          </>
        }
      >
        <p id={DESCRIPTION_ID} style={{ margin: 0 }}>
          “{pending?.name}” and everything in it will be permanently deleted. This can’t be undone.
        </p>
      </Modal>
    </main>
  );
}
