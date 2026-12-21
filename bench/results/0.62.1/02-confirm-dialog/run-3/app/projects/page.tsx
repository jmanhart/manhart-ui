"use client";

import { useEffect, useRef, useState } from "react";
import { Button, List, ListRow, Modal } from "manhart-ui";
import styles from "./projects.module.css";

interface Project {
  id: string;
  name: string;
  /** ISO date (YYYY-MM-DD). */
  updated: string;
}

const INITIAL_PROJECTS: Project[] = [
  { id: "atlas", name: "Atlas", updated: "2026-12-14" },
  { id: "borealis", name: "Borealis", updated: "2026-11-30" },
  { id: "cinder", name: "Cinder", updated: "2026-11-02" },
  { id: "driftwood", name: "Driftwood", updated: "2026-09-18" },
  { id: "ember", name: "Ember", updated: "2026-07-05" },
];

// Fixed locale + UTC so the server and client render the same string.
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

const DESCRIPTION_ID = "delete-project-description";

export default function ProjectsPage() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [pending, setPending] = useState<Project | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const emptyRef = useRef<HTMLParagraphElement>(null);
  // After a delete the opener is gone, so the Modal can't hand focus back to it.
  // Holds the project whose Delete button gets focus instead (null = empty state).
  const focusAfterDelete = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const target = focusAfterDelete.current;
    if (target === undefined) return;
    focusAfterDelete.current = undefined;
    if (target === null) {
      emptyRef.current?.focus();
    } else {
      listRef.current
        ?.querySelector<HTMLButtonElement>(`[data-project-id="${target}"]`)
        ?.focus();
    }
  }, [projects]);

  function closeDialog() {
    setPending(null);
  }

  function confirmDelete() {
    if (!pending) return;
    const index = projects.findIndex((p) => p.id === pending.id);
    const neighbour = projects[index + 1] ?? projects[index - 1];
    focusAfterDelete.current = neighbour?.id ?? null;
    setProjects(projects.filter((p) => p.id !== pending.id));
    setPending(null);
  }

  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>Projects</h1>

      {projects.length === 0 ? (
        <p ref={emptyRef} tabIndex={-1} className={styles.empty}>
          No projects left.
        </p>
      ) : (
        <div ref={listRef}>
          <List>
            {projects.map((project) => (
              <ListRow
                key={project.id}
                variant="detailed"
                title={project.name}
                description={
                  <>
                    Updated{" "}
                    <time dateTime={project.updated}>
                      {dateFormat.format(new Date(project.updated))}
                    </time>
                  </>
                }
                end={
                  <Button
                    type="button"
                    variant="tertiary"
                    size="small"
                    aria-label={`Delete ${project.name}`}
                    aria-haspopup="dialog"
                    data-project-id={project.id}
                    onClick={() => setPending(project)}
                  >
                    Delete
                  </Button>
                }
              />
            ))}
          </List>
        </div>
      )}

      <Modal
        open={pending !== null}
        onClose={closeDialog}
        title={pending && `Delete “${pending.name}”?`}
        size="sm"
        aria-describedby={DESCRIPTION_ID}
        footer={
          <>
            <Button type="button" variant="secondary" data-autofocus onClick={closeDialog}>
              Cancel
            </Button>
            <Button type="button" className={styles.destructive} onClick={confirmDelete}>
              Delete
            </Button>
          </>
        }
      >
        <p id={DESCRIPTION_ID}>
          “{pending?.name}” will be permanently deleted. This can’t be undone.
        </p>
      </Modal>
    </main>
  );
}
