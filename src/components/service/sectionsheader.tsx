"use client";

import React from "react";
import { SectionHeaderProps } from "./service";

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
}) => (
  <div className="mb-10 grid gap-4 border-b border-[var(--border)] pb-7 md:grid-cols-12 md:items-end">
    <div className="md:col-span-8">
      <p className="section-kicker">What I build</p>
      <h2 className="section-title">{title}</h2>
    </div>
    <p className="max-w-md text-sm leading-6 text-[var(--text2)] md:col-span-4 md:text-right">
      {subtitle}
    </p>
  </div>
);
export default SectionHeader;