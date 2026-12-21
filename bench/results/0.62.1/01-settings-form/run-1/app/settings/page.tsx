"use client";

import { useRef, useState, type FormEvent } from "react";
import { Alert, Button, Card, FormGroup, Input, Label, Switch } from "manhart-ui";

interface Settings {
  name: string;
  email: string;
  newsletter: boolean;
}

type FieldErrors = Partial<Record<"name" | "email", string>>;

type Status = "idle" | "saving" | "saved" | "failed" | "invalid";

const INITIAL_SETTINGS: Settings = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  newsletter: true,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email }: Settings): FieldErrors {
  const errors: FieldErrors = {};
  if (!name.trim()) errors.name = "Enter your display name.";
  const trimmedEmail = email.trim();
  if (!trimmedEmail) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(trimmedEmail)) errors.email = "Enter an email address like name@example.com.";
  return errors;
}

// No backend yet: wait about a second, then succeed unless the name is "fail".
function saveSettings(settings: Settings): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (settings.name.trim().toLowerCase() === "fail") reject(new Error("Save failed"));
      else resolve();
    }, 1000);
  });
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(INITIAL_SETTINGS);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitted, setSubmitted] = useState(false);
  const savingRef = useRef(false);

  const saving = status === "saving";

  function update(patch: Partial<Settings>) {
    const next = { ...settings, ...patch };
    setSettings(next);
    // After a failed submit, re-check as the user types so fixed fields clear.
    if (submitted) setErrors(validate(next));
    if (status !== "idle") setStatus("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingRef.current) return;

    setSubmitted(true);
    const nextErrors = validate(settings);
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.email) {
      setStatus("invalid");
      document.getElementById(nextErrors.name ? "name" : "email")?.focus();
      return;
    }

    savingRef.current = true;
    setStatus("saving");
    try {
      await saveSettings({ ...settings, name: settings.name.trim(), email: settings.email.trim() });
      setStatus("saved");
    } catch {
      setStatus("failed");
    } finally {
      savingRef.current = false;
    }
  }

  return (
    <main style={{ maxWidth: "var(--container-sm)", margin: "0 auto", padding: "var(--space-6) var(--space-4)" }}>
      <h1
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "var(--h2-size)",
          fontWeight: "var(--h2-weight)",
          lineHeight: "var(--h2-line-height)",
          marginBottom: "var(--space-5)",
        }}
      >
        Account settings
      </h1>
      <Card>
        <form noValidate onSubmit={handleSubmit} aria-busy={saving}>
          {status === "saved" && (
            <Alert tone="success" style={{ marginBottom: "var(--space-4)" }}>
              Settings saved.
            </Alert>
          )}
          {status === "failed" && (
            <Alert tone="error" title="Couldn't save" style={{ marginBottom: "var(--space-4)" }}>
              Your changes weren't saved. Try again.
            </Alert>
          )}
          {status === "invalid" && (
            <Alert tone="error" style={{ marginBottom: "var(--space-4)" }}>
              Fix the highlighted fields, then save again.
            </Alert>
          )}

          <FormGroup error={errors.name}>
            <Label htmlFor="name" required>
              Display name
            </Label>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              value={settings.name}
              disabled={saving}
              onChange={(e) => update({ name: e.target.value })}
            />
          </FormGroup>

          <FormGroup error={errors.email}>
            <Label htmlFor="email" required>
              Email address
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={settings.email}
              disabled={saving}
              onChange={(e) => update({ email: e.target.value })}
            />
          </FormGroup>

          <FormGroup>
            <Switch
              name="newsletter"
              label="Send me the weekly newsletter"
              checked={settings.newsletter}
              disabled={saving}
              onChange={(e) => update({ newsletter: e.target.checked })}
            />
          </FormGroup>

          <Button type="submit" variant="primary" loading={saving}>
            Save changes
          </Button>
        </form>
      </Card>
    </main>
  );
}
