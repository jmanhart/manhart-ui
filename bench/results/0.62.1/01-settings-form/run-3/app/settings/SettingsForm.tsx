"use client";

import { useRef, useState, type FormEvent } from "react";
import { Alert, Button, FormGroup, Input, Label, Switch } from "manhart-ui";

interface Settings {
  name: string;
  email: string;
  newsletter: boolean;
}

type FieldErrors = Partial<Record<"name" | "email", string>>;
type Status = "idle" | "saving" | "saved" | "failed";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email }: Settings): FieldErrors {
  const errors: FieldErrors = {};
  if (!name.trim()) errors.name = "Enter your display name.";
  if (!email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = "Enter an email address like name@example.com.";
  return errors;
}

/** Stand-in for the real API: resolves after ~1s, rejects when the name is "fail". */
function saveSettings(settings: Settings): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (settings.name.trim().toLowerCase() === "fail") reject(new Error("Save failed"));
      else resolve();
    }, 1000);
  });
}

export function SettingsForm() {
  const [values, setValues] = useState<Settings>({
    name: "Ada Lovelace",
    email: "ada@example.com",
    newsletter: true,
  });
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const savingRef = useRef(false);

  // Errors only appear after the first submit, then track edits live.
  const errors = attempted ? validate(values) : {};
  const hasErrors = errors.name !== undefined || errors.email !== undefined;
  const saving = status === "saving";

  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    // A previous result no longer describes what's in the form.
    setStatus((prev) => (prev === "saving" ? prev : "idle"));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingRef.current) return;

    setAttempted(true);
    const found = validate(values);
    if (found.name || found.email) {
      setStatus("idle");
      document.getElementById(found.name ? "name" : "email")?.focus();
      return;
    }

    savingRef.current = true;
    setStatus("saving");
    try {
      await saveSettings(values);
      setStatus("saved");
    } catch {
      setStatus("failed");
    } finally {
      savingRef.current = false;
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} aria-busy={saving}>
      {hasErrors && (
        <Alert tone="error" style={{ marginBottom: "var(--space-4)" }}>
          Fix the highlighted fields, then save again.
        </Alert>
      )}
      {status === "saved" && (
        <Alert tone="success" style={{ marginBottom: "var(--space-4)" }}>
          Settings saved.
        </Alert>
      )}
      {status === "failed" && (
        <Alert tone="error" title="Couldn't save" style={{ marginBottom: "var(--space-4)" }}>
          Your settings weren't saved. Try again.
        </Alert>
      )}

      <fieldset disabled={saving} style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }}>
        <FormGroup error={errors.name}>
          <Label htmlFor="name" required>
            Display name
          </Label>
          <Input
            id="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </FormGroup>

        <FormGroup error={errors.email}>
          <Label htmlFor="email" required>
            Email address
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </FormGroup>

        <FormGroup>
          <Switch
            label="Weekly newsletter"
            checked={values.newsletter}
            onChange={(e) => update("newsletter", e.target.checked)}
          />
        </FormGroup>
      </fieldset>

      <Button type="submit" loading={saving}>
        Save changes
      </Button>
    </form>
  );
}
