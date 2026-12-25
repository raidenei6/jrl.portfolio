"use client";

import { useState, type FormEvent } from "react";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations";

type ContactField = keyof ContactFormValues;
type ContactErrors = Partial<Record<ContactField, string>>;
type SubmissionStatus = {
  type: "success" | "error";
  message: string;
} | null;

const fields: Array<{
  name: ContactField;
  label: string;
  type: "text" | "email" | "textarea";
  autoComplete?: string;
}> = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  {
    name: "email",
    label: "Your email address",
    type: "email",
    autoComplete: "email",
  },
  { name: "subject", label: "Subject", type: "text" },
  { name: "message", label: "Message", type: "textarea" },
];

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const result = contactSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    });

    if (!result.success) {
      const nextErrors: ContactErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (
          field === "name" ||
          field === "email" ||
          field === "subject" ||
          field === "message"
        ) {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...result.data,
          website: formData.get("website"),
        }),
      });
      const responseBody: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof responseBody === "object" &&
          responseBody !== null &&
          "error" in responseBody &&
          typeof responseBody.error === "string"
            ? responseBody.error
            : "Your message could not be sent. Please email me directly.";
        setStatus({ type: "error", message });
        return;
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Gmail accepted your message for sending.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "The contact service could not be reached. Please email me directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <form className="space-y-5" noValidate onSubmit={handleSubmit}>
        <div
          aria-hidden="true"
          className="absolute -left-[10000px] h-px w-px overflow-hidden"
        >
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        {fields.map((field) => {
          const error = errors[field.name];
          const fieldId = `contact-${field.name}`;
          const errorId = `${fieldId}-error`;
          const sharedProps = {
            id: fieldId,
            name: field.name,
            required: true,
            "aria-required": true,
            "aria-invalid": Boolean(error),
            "aria-describedby": error ? errorId : undefined,
            autoComplete: field.autoComplete,
            className:
              "mt-2 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[var(--dark-text)] outline-none transition focus:border-[var(--gold-dark)]",
          };

          return (
            <div key={field.name}>
              <label
                htmlFor={fieldId}
                className="text-sm font-medium text-black/80"
              >
                {field.label}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  {...sharedProps}
                  rows={6}
                  maxLength={5000}
                  onChange={() =>
                    setErrors((previous) => ({
                      ...previous,
                      [field.name]: undefined,
                    }))
                  }
                />
              ) : (
                <input
                  {...sharedProps}
                  type={field.type}
                  maxLength={field.name === "email" ? 254 : 150}
                  onChange={() =>
                    setErrors((previous) => ({
                      ...previous,
                      [field.name]: undefined,
                    }))
                  }
                />
              )}
              {error && (
                <p
                  id={errorId}
                  role="alert"
                  className="mt-2 text-sm text-red-700"
                >
                  {error}
                </p>
              )}
            </div>
          );
        })}
        <button
          type="submit"
          disabled={isSubmitting}
          className="polish-action rounded-full bg-[var(--gold-primary)] px-6 py-3 text-sm font-semibold text-[var(--dark-text)] transition-colors hover:bg-[var(--gold-light)] disabled:cursor-wait disabled:opacity-60"
        >
          {isSubmitting ? "Sending..." : "Send message"}
        </button>
        {status && (
          <p
            role={status.type === "success" ? "status" : "alert"}
            className={`text-sm leading-6 ${
              status.type === "success" ? "text-green-800" : "text-red-700"
            }`}
          >
            {status.message}
          </p>
        )}
      </form>
      <p className="mt-4 text-xs leading-5 text-black/55">
        Your message will be sent from my Gmail account. I’ll reply to the email
        address you provide. You can also email me directly at{" "}
        <a
          href="mailto:lopezjamesryan6@gmail.com"
          className="font-medium text-[var(--gold-dark)] underline underline-offset-2"
        >
          lopezjamesryan6@gmail.com
        </a>
        .
      </p>
    </div>
  );
}
