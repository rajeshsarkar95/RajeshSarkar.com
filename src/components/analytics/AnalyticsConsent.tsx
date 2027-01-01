"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

type ConsentChoice = "pending" | "accepted" | "rejected";

const CONSENT_STORAGE_KEY = "rajeshsarkar.analytics-consent.v1";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (
      command: "consent",
      action: "update",
      settings: Record<string, string>,
    ) => void;
  }
}

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState<ConsentChoice>("pending");
  const [ready, setReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      const savedChoice = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (savedChoice === "accepted" || savedChoice === "rejected") {
        setChoice(savedChoice);
      } else {
        setIsOpen(true);
      }
    } catch {
      setStorageError(true);
      setIsOpen(true);
    }
    setReady(true);

    const openChoices = () => setIsOpen(true);
    window.addEventListener("analytics-consent-open", openChoices);
    return () =>
      window.removeEventListener("analytics-consent-open", openChoices);
  }, []);

  function saveChoice(nextChoice: Exclude<ConsentChoice, "pending">) {
    window.gtag?.("consent", "update", {
      analytics_storage: nextChoice === "accepted" ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    setChoice(nextChoice);

    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, nextChoice);
      setStorageError(false);
      setIsOpen(false);
    } catch {
      setStorageError(true);
      setIsOpen(true);
    }
  }

  const loadTagManager = ready && choice === "accepted";

  return (
    <>
      {loadTagManager && (
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w.gtag=function(){w[l].push(arguments);};w.gtag('consent','default',{'analytics_storage':'granted','ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied'});w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-P3RBSP6C');`}
        </Script>
      )}
      {ready && isOpen && (
        <section
          aria-labelledby="analytics-consent-title"
          className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-2xl rounded-xl border border-[var(--border2)] bg-[var(--bg2)] p-4 shadow-[0_12px_40px_rgba(0,0,0,.22)] sm:inset-x-6 sm:bottom-6 sm:p-5"
          role="region"
        >
          <h2
            id="analytics-consent-title"
            className="font-syne text-base font-bold text-[var(--text)]"
          >
            Choose your privacy settings
          </h2>
          <p className="mt-2 text-sm leading-6 text-[var(--text2)]">
            Google Tag Manager loads only if you accept analytics. Advertising
            and personalization storage stay denied by default. Configure every
            tag in the GTM container to respect consent.
          </p>
          {storageError && (
            <p className="mt-2 text-sm text-[var(--orange)]" role="status">
              Your choice could not be saved. It applies for this visit only.
            </p>
          )}
          <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            {storageError && (
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--border2)] px-4 text-sm font-semibold text-[var(--text2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Continue for this visit
              </button>
            )}
            <button
              type="button"
              onClick={() => saveChoice("rejected")}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--border2)] px-4 text-sm font-semibold text-[var(--text2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Reject optional analytics
            </button>
            <button
              type="button"
              onClick={() => saveChoice("accepted")}
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--text)] px-4 text-sm font-semibold text-[var(--bg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Accept analytics
            </button>
          </div>
        </section>
      )}
    </>
  );
}
