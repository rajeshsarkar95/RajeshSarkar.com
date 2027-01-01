"use client";

import { isValidElement, useState, type ReactNode } from "react";
import { Check } from "@untitledui/icons/Check";
import { Copy01 } from "@untitledui/icons/Copy01";

function textContent(node: ReactNode): string {
  if (node === null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) return node.map(textContent).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return textContent(node.props.children);
  }
  return "";
}

function languageName(node: ReactNode): string {
  if (Array.isArray(node)) {
    for (const child of node) {
      const language = languageName(child);
      if (language !== "Code") return language;
    }
  }
  if (isValidElement<{ className?: string; children?: ReactNode }>(node)) {
    const match = node.props.className?.match(/(?:^|\s)language-([\w+#.-]+)/);
    if (match) return match[1].toUpperCase();
    return languageName(node.props.children);
  }
  return "Code";
}

export default function CodeBlock({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const code = textContent(children).replace(/\n$/, "");
  const language = languageName(children);

  async function copyCode() {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard access is unavailable.");
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="article-code-block">
      <div className="article-code-toolbar">
        <span className="text-xs text-[var(--text3)]" aria-live="polite">
          {status === "copied"
            ? "Code copied"
            : status === "failed"
              ? "Could not copy. Select the code to copy it."
              : language}
        </span>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-[var(--border2)] px-3 text-xs font-semibold text-[var(--text2)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          aria-label={status === "copied" ? "Code copied" : "Copy code"}
        >
          {status === "copied" ? (
            <Check size={14} aria-hidden="true" />
          ) : (
            <Copy01 size={14} aria-hidden="true" />
          )}
          {status === "copied" ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>{children}</pre>
    </div>
  );
}
