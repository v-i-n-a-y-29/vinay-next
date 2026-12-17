"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { socials } from "@/lib/data";

export function ContactSection() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("Sending…");
    try {
      await emailjs.send(
        "service_voico04",
        "template_9i4140o",
        {
          from_name: data.get("name"),
          from_email: data.get("email"),
          to_name: "Vinay",
          to_email: socials.email,
          message: data.get("message"),
        },
        "MCKosZvlFBvvR5jSL"
      );
      form.reset();
      setStatus("Message sent. Thank you!");
    } catch {
      setStatus("Unable to send right now. Please email me directly.");
    }
  }

  return (
    <motion.section
      id="contact"
      aria-labelledby="cta-title"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex scroll-mt-20 flex-col gap-4 rounded-[14px] border border-border bg-surface p-6 sm:p-7"
    >
      <p className="text-label text-subtle">06 / Hiring or collaborating?</p>
      <h2 id="cta-title" className="text-h2 text-text">
        Looking for a developer who ships clean, scalable systems?
      </h2>
      <p className="text-body text-muted">
        I reply within a day. My email, GitHub, and a quick message form are
        right here.
      </p>

      <div className="flex flex-wrap gap-2">
        <a
          href={`mailto:${socials.email}`}
          className="inline-flex shrink-0 items-center gap-[7px] rounded-[9px] bg-text py-[9px] pr-[15px] pl-[13px] text-small-strong whitespace-nowrap text-bg transition-opacity duration-200 hover:opacity-90 active:scale-[0.97]"
        >
          <Mail size={14} />
          Email me
        </a>
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-[7px] rounded-[9px] bg-brand py-[9px] pr-[15px] pl-[13px] text-small-strong whitespace-nowrap text-on-brand transition-[filter,transform,box-shadow] duration-200 hover:brightness-110 hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--brand)_22%,transparent)] active:scale-[0.97]"
        >
          <Linkedin size={14} />
          LinkedIn
        </a>
        <a
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-[7px] rounded-[9px] border border-border py-[9px] pr-[15px] pl-[13px] text-small-strong whitespace-nowrap text-text transition-colors duration-200 hover:border-line hover:bg-surface-2 active:scale-[0.97]"
        >
          <Github size={14} />
          GitHub
        </a>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-2 flex flex-col gap-3 border-t border-border pt-5"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-small text-muted">
            Name
            <input
              name="name"
              required
              placeholder="Your name"
              className="rounded-[9px] border border-border bg-bg px-3 py-2 text-small text-text placeholder:text-subtle focus:border-brand focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-small text-muted">
            Email
            <input
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="rounded-[9px] border border-border bg-bg px-3 py-2 text-small text-text placeholder:text-subtle focus:border-brand focus:outline-none"
            />
          </label>
        </div>
        <label className="flex flex-col gap-1.5 text-small text-muted">
          Message
          <textarea
            name="message"
            required
            rows={3}
            placeholder="Tell me what you're working on…"
            className="rounded-[9px] border border-border bg-bg px-3 py-2 text-small text-text placeholder:text-subtle focus:border-brand focus:outline-none"
          />
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={status === "Sending…"}
            className="inline-flex shrink-0 items-center gap-[7px] rounded-[9px] bg-brand py-[9px] pr-[15px] pl-[13px] text-small-strong text-on-brand transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.97] disabled:opacity-60"
          >
            <Send size={14} />
            {status === "Sending…" ? "Sending…" : "Send message"}
          </button>
          {status && (
            <p role="status" className="text-small text-muted">
              {status}
            </p>
          )}
        </div>
      </form>
    </motion.section>
  );
}
