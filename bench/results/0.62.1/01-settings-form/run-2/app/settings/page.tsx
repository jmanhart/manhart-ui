"use client";

import { useRef, useState, type FormEvent } from "react";
import { Alert, Button, Card, ContentLayout, FormGroup, Input, Label, Switch } from "manhart-ui";

interface Settings {
  name: string;
  email: string;
  newsletter: boolean;
}

type FieldErrors = Partial<Record<"name" | "email", string>>;

type Status = "idle" | "saving" | "saved" | "failed" | "invalid";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email }: Settings): FieldErrors {
  const errors: FieldErrors = {};
  if (!name.trim()) errors.name = "Enter your display name.";
  const trimmedEmail = email.trim();
  if (!trimmedEmail) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(trimmedEmail)) errors.email = "Enter an email address like name@example.com.";
  return errors;
}

/** Stand-in for the real API: resolves after ~1s, rejects when the name is "fail". */
function saveSettings(settings: Settings): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (settings.name.trim() === "fail") reject(new Error("Save failed"));
      else resolve();
    }, 1000);
  });
}

export default function SettingsPage() {
  const [values, setValues] = useState<Settings>({
    name: "Ada Lovelace",
    email: "ada@example.com",
    newsletter: true,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const savingRef = useRef(false);

  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    // After the first submit, re-check as the user types so errors clear once fixed.
    if (submitted) setErrors(validate(next));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingRef.current) return;

    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    if (found.name || found.email) {
      setStatus("invalid");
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
    <main style={{ padding: "var(--space-8) var(--space-5)" }}>
      <ContentLayout variant="prose" maxWidth="narrow">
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
          <form noValidate onSubmit={handleSubmit}>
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
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </FormGroup>

            <FormGroup>
              <Switch
                name="newsletter"
                label="Send me the weekly newsletter"
                checked={values.newsletter}
                onChange={(e) => update("newsletter", e.target.checked)}
              />
            </FormGroup>

            <Button type="submit" variant="primary" loading={status === "saving"}>
              Save changes
            </Button>
          </form>
        </Card>
      </ContentLayout>
    </main>
  );
}
