"use client";

import clsx from "clsx";
import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { companySizes, leadForm } from "@/content/contact";
import { leadErrors, leadSchema, type Lead, type LeadErrors } from "@/lib/lead-schema";
import { buttonClass } from "./ui/button";

type Props = {
  source: Lead["lead_source"];
  /** One column, for the chat. */
  compact?: boolean;
  onSuccess?: () => void;
};

export function LeadForm({ source, compact, onSuccess }: Props) {
  const pathname = usePathname();
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const success = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<LeadErrors>({});
  const [failure, setFailure] = useState<string | null>(null);

  useEffect(() => {
    if (state === "sent") success.current?.focus();
  }, [state]);

  const showErrors = (next: LeadErrors) => {
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;

    const data = new FormData(event.currentTarget);
    const parsed = leadSchema.safeParse({
      ...Object.fromEntries(data),
      consent: data.has("consent"),
      lead_source: source,
      path: pathname,
    });
    setFailure(null);
    if (!parsed.success) return showErrors(leadErrors(parsed.error));

    setErrors({});
    setState("sending");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = await response.json().catch(() => null);
      if (response.ok && body?.ok === true) {
        setState("sent");
        onSuccess?.();
        return;
      }
      setState("idle");
      setFailure(body?.error ?? leadForm.error);
      if (body?.fields) showErrors(body.fields);
    } catch {
      setState("idle");
      setFailure(leadForm.error);
    }
  }

  if (state === "sent") {
    return (
      <div ref={success} role="status" tabIndex={-1} className="flex gap-3 outline-none">
        <CircleCheck className="text-secondary-text mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-medium">{leadForm.successTitle}</p>
          <p className="text-muted-foreground mt-1 text-sm leading-6">{leadForm.success}</p>
        </div>
      </div>
    );
  }

  const field = (name: keyof Lead) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
    className: control,
  });
  const wrap = (name: keyof Lead) => ({ id: `${id}-${name}`, error: errors[name] });

  return (
    <form
      ref={form}
      noValidate
      onSubmit={submit}
      className={clsx("grid gap-4", !compact && "sm:grid-cols-2 sm:gap-5")}
    >
      <Field label="First name" optional {...wrap("firstname")}>
        <input {...field("firstname")} autoComplete="given-name" maxLength={100} />
      </Field>
      <Field label="Last name" optional {...wrap("lastname")}>
        <input {...field("lastname")} autoComplete="family-name" maxLength={100} />
      </Field>
      <Field label="Email" wide {...wrap("email")}>
        <input {...field("email")} type="email" required autoComplete="email" maxLength={254} />
      </Field>
      <Field label="Company" optional {...wrap("company")}>
        <input {...field("company")} autoComplete="organization" maxLength={200} />
      </Field>
      <Field label="Company size" optional {...wrap("company_size")}>
        <select {...field("company_size")} defaultValue="">
          <option value="">Choose a size</option>
          {companySizes.map((size) => (
            <option key={size.value} value={size.value}>
              {size.label}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Phone" optional wide {...wrap("phone")}>
        <input {...field("phone")} type="tel" autoComplete="tel" maxLength={40} />
      </Field>
      <Field label="Message" optional wide {...wrap("message")}>
        <textarea {...field("message")} rows={compact ? 3 : 5} maxLength={2000} />
      </Field>

      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Leave this empty</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="col-span-full">
        <div className="flex gap-3">
          <input
            {...field("consent")}
            type="checkbox"
            required
            className="accent-primary mt-0.5 size-5 shrink-0"
          />
          <label htmlFor={`${id}-consent`} className="text-sm leading-6">
            {leadForm.consent}{" "}
            <Link href="/privacy-policy" target="_blank" className="underline underline-offset-4">
              {leadForm.consentLink}
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
            .
          </label>
        </div>
        <FieldError id={`${id}-consent`} error={errors.consent} />
      </div>

      <div className="col-span-full flex flex-col items-start gap-3">
        {failure ? (
          <p role="alert" className="text-destructive text-sm leading-6">
            {failure}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={state === "sending"}
          className={buttonClass("primary", compact ? "w-full" : "w-full sm:w-auto")}
        >
          {state === "sending" ? leadForm.submitting : leadForm.submit}
        </button>
      </div>
    </form>
  );
}

const control =
  "min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-base sm:text-sm aria-invalid:border-destructive";

function Field({
  id,
  label,
  error,
  optional,
  wide,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={clsx("flex min-w-0 flex-col gap-1.5", wide && "col-span-full")}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}{" "}
        <span className="text-muted-foreground font-normal">
          {optional ? "(optional)" : "(required)"}
        </span>
      </label>
      {children}
      <FieldError id={id} error={error} />
    </div>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  return error ? (
    <p id={`${id}-error`} className="text-destructive mt-1 text-sm leading-5">
      {error}
    </p>
  ) : null;
}
