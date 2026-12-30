"use client";

import ContactSection from "@/components/sections/ContactSection";

export default function ContactPageContent() {
  return (
    <>
      <header className="c-container pb-8 pt-28 sm:pt-32">
        <p className="section-kicker">Contact</p>
        <h1 className="section-title">Contact Rajesh Sarkar</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text2)]">
          Have a project or a question about full stack development? Send a
          message or connect through the contact details below.
        </p>
      </header>
      <ContactSection />
    </>
  );
}
