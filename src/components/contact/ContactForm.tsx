"use client";

import { useState, type FormEvent } from "react";
import { ContactIcon } from "@/components/ui/ContactChannels";
import type { Dictionary } from "@/i18n/types";

type FormCopy = Dictionary["pages"]["contact"]["form"];
type Fields = { name: string; email: string; need: string; context: string; deadline: string };

const empty: Fields = { name: "", email: "", need: "", context: "", deadline: "" };

function messageBody(fields: Fields, labels: FormCopy) {
  return [
    `${labels.name} : ${fields.name}`,
    `${labels.email} : ${fields.email}`,
    "",
    labels.need,
    fields.need,
    "",
    labels.context,
    fields.context || "—",
    "",
    labels.deadline,
    fields.deadline || "—",
  ].join("\n");
}

export function ContactForm({
  copy,
  email,
  whatsappBase,
}: {
  copy: FormCopy;
  email: string;
  whatsappBase: string;
}) {
  const [fields, setFields] = useState<Fields>(empty);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setError("");
    setStatus("");
  }

  function ready() {
    if (!fields.name.trim() || !fields.email.trim() || !fields.need.trim()) {
      setError(copy.missing);
      setStatus("");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      setError(copy.invalidEmail);
      setStatus("");
      return false;
    }
    setError("");
    return true;
  }

  function sendMail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready()) return;
    const subject = `KAHFI SN — ${fields.name.trim()}`;
    const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(messageBody(fields, copy))}`;
    window.location.href = href;
    setStatus(copy.openedMail);
  }

  function sendWhatsapp() {
    if (!ready()) return;
    const href = `${whatsappBase}?text=${encodeURIComponent(messageBody(fields, copy))}`;
    window.open(href, "_blank", "noopener,noreferrer");
    setStatus(copy.openedWhatsapp);
  }

  return (
    <form className="overflow-hidden border border-ink bg-white" onSubmit={sendMail} noValidate>
      <div className="grid gap-8 p-6 md:p-10">
        <div className="grid gap-8 md:grid-cols-2">
          <Field
            index="01"
            label={copy.name}
            value={fields.name}
            placeholder={copy.namePlaceholder}
            autoComplete="name"
            onChange={(value) => update("name", value)}
          />
          <Field
            index="02"
            label={copy.email}
            type="email"
            value={fields.email}
            placeholder={copy.emailPlaceholder}
            autoComplete="email"
            onChange={(value) => update("email", value)}
          />
        </div>
        <Area
          index="03"
          label={copy.need}
          value={fields.need}
          placeholder={copy.needPlaceholder}
          rows={5}
          onChange={(value) => update("need", value)}
        />
        <div className="grid gap-8 md:grid-cols-2">
          <Area
            index="04"
            label={copy.context}
            value={fields.context}
            placeholder={copy.contextPlaceholder}
            rows={3}
            onChange={(value) => update("context", value)}
          />
          <Field
            index="05"
            label={copy.deadline}
            value={fields.deadline}
            placeholder={copy.deadlinePlaceholder}
            large={false}
            onChange={(value) => update("deadline", value)}
          />
        </div>
        {error ? (
          <p className="text-sm text-teal" role="alert">
            {error}
          </p>
        ) : null}
      </div>
      <div className="bg-ink px-6 py-6 text-paper md:px-10 md:py-8">
        <p className="max-w-xl text-pretty text-sm text-paper-muted">{copy.note}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-green px-4 text-sm font-medium text-ink transition-colors hover:bg-teal hover:text-paper"
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-paper">
              <ContactIcon kind="email" className="size-3.5" />
            </span>
            {copy.sendMail}
          </button>
          <button
            type="button"
            onClick={sendWhatsapp}
            className="inline-flex h-11 items-center justify-center gap-2 border border-paper px-4 text-sm font-medium text-paper transition-colors hover:border-green hover:text-green"
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-paper">
              <ContactIcon kind="whatsapp" className="size-3.5" />
            </span>
            {copy.sendWhatsapp}
          </button>
        </div>
        <p className="mt-4 min-h-5 text-sm text-green" role="status">
          {status}
        </p>
      </div>
    </form>
  );
}

function Field({
  index,
  label,
  value,
  placeholder,
  onChange,
  type = "text",
  autoComplete,
  large = true,
}: {
  index: string;
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  large?: boolean;
}) {
  const id = `contact-${index}`;
  return (
    <label htmlFor={id} className="block">
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
        {index} · {label}
      </span>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className={
          large
            ? "mt-3 w-full border-b border-line bg-transparent pb-3 font-display text-2xl font-semibold tracking-tight text-ink outline-none placeholder:text-muted/55 focus:border-green"
            : "mt-3 w-full border-b border-line bg-transparent pb-3 text-lg text-ink outline-none placeholder:text-muted/55 focus:border-green"
        }
      />
    </label>
  );
}

function Area({
  index,
  label,
  value,
  placeholder,
  rows,
  onChange,
}: {
  index: string;
  label: string;
  value: string;
  placeholder: string;
  rows: number;
  onChange: (value: string) => void;
}) {
  const id = `contact-${index}`;
  return (
    <label htmlFor={id} className="block">
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
        {index} · {label}
      </span>
      <textarea
        id={id}
        name={id}
        value={value}
        rows={rows}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-3 w-full resize-y border-b border-line bg-transparent pb-3 text-lg text-ink outline-none placeholder:text-muted/55 focus:border-green"
      />
    </label>
  );
}
