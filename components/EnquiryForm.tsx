"use client";

import { useId, useState, type FormEvent } from "react";
import { site, waLink } from "@/lib/data";

type Props = { intent?: "demo" | "enquiry" | "corporate"; compact?: boolean };

const copy = {
  demo: { cta: "Reserve my seat on WhatsApp", lead: "I'd like to book a free demo class." },
  enquiry: { cta: "Send enquiry on WhatsApp", lead: "I have an enquiry about the VLSI course." },
  corporate: { cta: "Start a conversation", lead: "We'd like to discuss a design / verification engagement." },
};

const PHONE_PATTERN = "(\\+?91)? ?[6-9][0-9]{9}";

export default function EnquiryForm({ intent = "enquiry", compact = false }: Props) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [sent, setSent] = useState(false);
  const [wa, setWa] = useState("");
  const [phone, setPhone] = useState("");
  const [sameAsWa, setSameAsWa] = useState(false);
  const c = copy[intent];

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const lines = [
      `Hi MasterVLSI, ${c.lead}`,
      `Name: ${get("name")}`,
      `WhatsApp: ${get("whatsapp")}`,
      `Phone: ${sameAsWa ? get("whatsapp") : get("phone")}`,
      `Email: ${get("email")}`,
      get("org") && `Company: ${get("org")}`,
      get("status") && `Current status: ${get("status")}`,
      get("message") && `Message: ${get("message")}`,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const nameField = (
    <div className="field">
      <label htmlFor={id("name")}>Your name</label>
      <input id={id("name")} name="name" required autoComplete="name" placeholder="Full name" />
    </div>
  );

  const secondField =
    intent === "corporate" ? (
      <div className="field">
        <label htmlFor={id("org")}>Company</label>
        <input id={id("org")} name="org" autoComplete="organization" placeholder="Company name" />
      </div>
    ) : (
      <div className="field">
        <label htmlFor={id("status")}>Current status</label>
        <select id={id("status")} name="status" defaultValue="Completed graduation">
          <option>Pursuing graduation</option>
          <option>Completed graduation</option>
          <option>Career gap</option>
          <option>Working professional</option>
        </select>
      </div>
    );

  const waField = (
    <div className="field">
      <label htmlFor={id("whatsapp")}>WhatsApp number</label>
      <input
        id={id("whatsapp")} name="whatsapp" type="tel" required inputMode="tel" autoComplete="tel"
        placeholder="10-digit mobile number" pattern={PHONE_PATTERN}
        title="Enter a 10-digit Indian mobile number"
        value={wa}
        onChange={(e) => setWa(e.target.value)}
      />
    </div>
  );

  const phoneField = (
    <div className="field">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id("phone")}>Phone number</label>
        <label className="!flex items-center gap-1.5 !text-[0.78rem] !font-normal !text-slate cursor-pointer">
          <input
            type="checkbox" className="!w-3.5 !h-3.5 !p-0 !min-h-0"
            checked={sameAsWa}
            onChange={(e) => setSameAsWa(e.target.checked)}
          />
          Same as WhatsApp
        </label>
      </div>
      <input
        id={id("phone")} name="phone" type="tel" required inputMode="tel"
        placeholder="10-digit mobile number" pattern={PHONE_PATTERN}
        title="Enter a 10-digit Indian mobile number"
        value={sameAsWa ? wa : phone}
        onChange={(e) => setPhone(e.target.value)}
        readOnly={sameAsWa}
      />
    </div>
  );

  const emailField = (
    <div className="field">
      <label htmlFor={id("email")}>Email ID</label>
      <input id={id("email")} name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
    </div>
  );

  const status = (
    <p className="mono text-[0.72rem] text-[#5f6570]" role="status">
      {sent
        ? "WhatsApp opened in a new tab — press send there to reach our team."
        : `Opens WhatsApp with your details pre-filled. Or call ${site.phone}.`}
    </p>
  );

  if (compact) {
    return (
      <form onSubmit={onSubmit} className="rounded-2xl bg-white text-[#1b2124] p-4 md:p-5 grid gap-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {nameField}
          {secondField}
          {emailField}
          {waField}
          {phoneField}
          <div className="flex items-end">
            <button type="submit" className="btn btn-primary w-full">{c.cta} →</button>
          </div>
        </div>
        {status}
      </form>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border border-edge rounded-2xl bg-white text-[#1b2124] shadow-[0_12px_32px_rgba(27,33,36,0.08)] grid gap-5 p-6 md:p-8"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        {nameField}
        {secondField}
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        {waField}
        {phoneField}
      </div>
      {emailField}
      <div className="field">
        <label htmlFor={id("message")}>Anything we should know? (optional)</label>
        <textarea id={id("message")} name="message" rows={3} placeholder="Your background, questions, preferred timing…" />
      </div>
      <button type="submit" className="btn btn-primary w-full">
        {c.cta} →
      </button>
      {status}
    </form>
  );
}
