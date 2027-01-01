"use client";

import { useEffect, useRef, useState } from "react";
import {
  Copy,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Twitter,
  type LucideIcon,
} from "lucide-react";
import { PERSONAL_PROFILE, PROFILE_LINK_LIST } from "@/data/profile";
import { WHATSAPP_URL } from "@/lib/contact";

const profileIcons = {
  linkedin: Linkedin,
  github: Github,
  x: Twitter,
  portfolio: Globe,
} satisfies Record<(typeof PROFILE_LINK_LIST)[number]["id"], LucideIcon>;

const DIRECT_CONTACTS = [
  {
    label: "Email",
    value: PERSONAL_PROFILE.email,
    href: `mailto:${PERSONAL_PROFILE.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: PERSONAL_PROFILE.phone.display,
    href: `tel:${PERSONAL_PROFILE.phone.e164}`,
    icon: Phone,
  },
] as const;

export default function ContactInformation() {
  const [feedback, setFeedback] = useState("");
  const [copyFailed, setCopyFailed] = useState(false);
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(
    () => () => clearTimeout(feedbackTimer.current),
    [],
  );

  async function copyValue(label: string, value: string) {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable.");
      }
      await navigator.clipboard.writeText(value);
      setFeedback(`${label} copied to clipboard.`);
      setCopyFailed(false);
      clearTimeout(feedbackTimer.current);
      feedbackTimer.current = setTimeout(() => setFeedback(""), 2500);
    } catch {
      setFeedback(`Could not copy ${label}. Select and copy it instead.`);
      setCopyFailed(true);
    }
  }

  return (
    <section aria-labelledby="lets-connect-heading">
      <h3
        id="lets-connect-heading"
        className="mb-3 font-syne text-2xl font-bold text-[var(--text)]"
      >
        Let&apos;s Connect
      </h3>
      <p className="mb-6 text-sm leading-6 text-[var(--text2)]">
        Reach out directly or find my professional profiles around the web.
      </p>

      <ul className="grid min-w-0 grid-cols-1 gap-3 min-[480px]:grid-cols-2">
        {DIRECT_CONTACTS.map((contact) => {
          const Icon = contact.icon;
          return (
            <li key={contact.label} className="min-w-0">
              <div className="flex min-h-[76px] min-w-0 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-3">
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--surface2)] text-[var(--accent2)]"
                >
                  <Icon size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text3)]">
                    {contact.label}
                  </p>
                  <a
                    href={contact.href}
                    aria-label={`${contact.label}: ${contact.value}`}
                    className="mt-1 block truncate text-sm font-semibold text-[var(--text)] underline decoration-[var(--border2)] underline-offset-4 hover:text-[var(--accent2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    {contact.value}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(contact.label.toLowerCase(), contact.value)}
                  aria-label={`Copy ${contact.label.toLowerCase()}`}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[var(--border)] text-[var(--text2)] hover:border-[var(--accent)] hover:text-[var(--accent2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <Copy size={16} aria-hidden="true" />
                </button>
              </div>
            </li>
          );
        })}
        {PROFILE_LINK_LIST.map((profile) => {
          const Icon = profileIcons[profile.id];
          return (
            <li key={profile.id} className="min-w-0">
              <a
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${profile.label} in a new tab`}
                className="group flex min-h-[76px] min-w-0 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-3 hover:border-[var(--border2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--surface2)] text-[var(--accent2)]"
                >
                  <Icon size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text3)]">
                    {profile.label}
                  </span>
                  <span className="mt-1 block truncate text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent2)]">
                    {profile.handle}
                  </span>
                </span>
                <ExternalLink
                  size={15}
                  aria-hidden="true"
                  className="shrink-0 text-[var(--text3)]"
                />
              </a>
            </li>
          );
        })}
        <li className="min-w-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message Rajesh on WhatsApp in a new tab"
            className="group flex min-h-[76px] min-w-0 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-3 hover:border-[var(--border2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--surface2)] text-[var(--green)]"
            >
              <MessageCircle size={18} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text3)]">
                WhatsApp
              </span>
              <span className="mt-1 block truncate text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent2)]">
                Message Rajesh
              </span>
            </span>
            <ExternalLink
              size={15}
              aria-hidden="true"
              className="shrink-0 text-[var(--text3)]"
            />
          </a>
        </li>
        <li className="min-w-0">
          <div className="flex min-h-[76px] min-w-0 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-3">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--surface2)] text-[var(--accent2)]"
            >
              <MapPin size={18} />
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text3)]">
                Location
              </span>
              <span className="mt-1 block truncate text-sm font-semibold text-[var(--text)]">
                {PERSONAL_PROFILE.location}
              </span>
            </span>
          </div>
        </li>
      </ul>
      <p
        className="mt-3 min-h-5 text-xs text-[var(--text3)]"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {feedback && (
          <span className={copyFailed ? "text-[var(--orange)]" : "text-[var(--green)]"}>
            {feedback}
          </span>
        )}
      </p>
    </section>
  );
}
