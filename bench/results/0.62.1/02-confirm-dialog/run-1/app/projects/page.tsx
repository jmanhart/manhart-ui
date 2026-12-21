"use client";

import { useEffect, useRef, useState } from "react";
import { Button, ContentLayout, List, ListRow, Modal } from "manhart-ui";
import styles from "./projects.module.css";

interface Project {
  id: string;
  name: string;
  /** ISO date (YYYY-MM-DD). */
  updatedAt: string;
}

const INITIAL_PROJECTS: Project[] = [
  { id: "atlas", name: "Atlas", updatedAt: "2026-12-18" },
  { id: "borealis", name: "Borealis", updatedAt: "2026-12-11" },
  { id: "cinder", name: "Cinder", updatedAt: "2026-11-27" },
  { id: "driftwood", name: "Driftwood", updatedAt: "2026-10-03" },
  { id: "ember", name: "Ember", updatedAt: "2026-08-15" },
];

const deleteButtonId = (projectId: string) => `delete-project-${projectId}`;

// Fixed locale and zone so server and client render the same string.
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

export default function ProjectsPage() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [pending, setPending] = useState<Project | null>(null);
  const [status, setStatus] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  // After a delete the opener is gone, so the Modal can't return focus to it.
  const focusAfterDelete = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const target = focusAfterDelete.current;
    if (target === undefined) return;
    focusAfterDelete.current = undefined;
    (target == null ? headingRef.current : document.getElementById(deleteButtonId(target)))?.focus();
  }, [projects]);

  function closeDialog() {
    setPending(null);
  }

  function confirmDelete() {
    if (!pending) return;
    const index = projects.findIndex((p) => p.id === pending.id);
    const remaining = projects.filter((p) => p.id !== pending.id);
    focusAfterDelete.current = (remaining[index] ?? remaining[index - 1])?.id ?? null;
    setProjects(remaining);
    setStatus(`Deleted “${pending.name}”.`);
    setPending(null);
  }

  return (
    <main className={styles.page}>
      <ContentLayout variant="prose" maxWidth="medium">
        <h1 ref={headingRef} tabIndex={-1} className={styles.heading}>
          Projects
        </h1>

        <List aria-label="Projects">
          {projects.map((project) => (
            <ListRow
              key={project.id}
              variant="detailed"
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
        {projects.length === 0 && <p className={styles.empty}>No projects.</p>}

        <p role="status" className={styles.status}>
          {status}
        </p>
      </ContentLayout>

      <Modal
        open={pending != null}
        onClose={closeDialog}
        title={pending && `Delete “${pending.name}”?`}
        size="sm"
        footer={
          <>
            <Button type="button" variant="secondary" data-autofocus onClick={closeDialog}>
              Cancel
            </Button>
            <Button
              type="button"
              variant="accent"
              className={styles.destructive}
              onClick={confirmDelete}
            >
              Delete
            </Button>
          </>
        }
      >
        <p>
          “{pending?.name}” will be permanently deleted. This can’t be undone.
        </p>
      </Modal>
    </main>
  );
}
