"use client";

import { useState } from "react";
import { EMAIL } from "@/lib/data";

const fieldCls =
  "w-full rounded-lg border border-border bg-bg px-4 py-3 text-[14px] text-text-strong placeholder:text-faint transition-colors focus:border-accent focus:outline-none";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      name ? `Portfolio enquiry from ${name}` : "Portfolio enquiry"
    );
    const body = encodeURIComponent(
      `${message}\n\n— ${name}${email ? ` (${email})` : ""}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-3 rounded-[12px] border border-border bg-surface2 p-5 sm:p-6"
    >
      <input
        className={fieldCls}
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="email"
        className={fieldCls}
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <textarea
        className={`${fieldCls} min-h-[130px] resize-y`}
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />
      <button
        type="submit"
        className="mt-1 rounded-lg bg-accent px-6 py-[13px] text-sm font-bold text-white transition-colors hover:bg-accent-hover"
      >
        Send Message
      </button>
    </form>
  );
}
