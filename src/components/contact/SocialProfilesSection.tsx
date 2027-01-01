import { ExternalLink, Github, Linkedin, Twitter, type LucideIcon } from "lucide-react";
import { SOCIAL_PROFILES } from "@/data/profile";

const icons = {
  linkedin: Linkedin,
  github: Github,
  x: Twitter,
} satisfies Record<(typeof SOCIAL_PROFILES)[number]["id"], LucideIcon>;

export default function SocialProfilesSection() {
  return (
    <section
      aria-labelledby="social-profiles-heading"
      className="c-section bg-[var(--bg)]"
    >
      <div className="c-container">
        <div className="mb-8 max-w-2xl">
          <p className="section-kicker">Professional profiles</p>
          <h2
            id="social-profiles-heading"
            className="font-syne text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            Find Me Around the Web
          </h2>
          <p className="mt-3 text-sm leading-6 text-[var(--text2)]">
            Follow my work, explore projects, or connect through my verified
            professional profiles.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOCIAL_PROFILES.map((profile) => {
            const Icon = icons[profile.id];
            return (
              <li key={profile.id}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${profile.label} profile in a new tab`}
                  className="group flex h-full min-h-40 flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg2)] p-5 hover:border-[var(--border2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--accent2)]">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <ExternalLink
                      size={16}
                      aria-hidden="true"
                      className="text-[var(--text3)] group-hover:text-[var(--accent2)]"
                    />
                  </span>
                  <span className="mt-5 font-syne text-lg font-bold text-[var(--text)]">
                    {profile.label}
                  </span>
                  <span className="mt-1 text-sm leading-6 text-[var(--text2)]">
                    {profile.description}
                  </span>
                  <span className="mt-3 text-xs font-medium text-[var(--accent2)]">
                    {profile.handle}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
