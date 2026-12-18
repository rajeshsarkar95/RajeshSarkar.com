"use client";

import React from "react";
import { SectionHeaderProps } from "./service";

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
}) => (
  <div className="mb-14 grid gap-5 md:grid-cols-12 md:items-end">
    <div className="md:col-span-7">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">What I build</p>
      <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h2>
    </div>
    <p className="max-w-md text-sm leading-relaxed text-[var(--text2)] md:col-span-5 md:text-right">
      {subtitle}
    </p>
  </div>
);
export default SectionHeader;