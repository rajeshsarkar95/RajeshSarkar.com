import React from "react";
import Link from "next/link";
import { ArrowRight } from "@untitledui/icons/ArrowRight";
import { ServiceCardProps } from "./service";
import { ServiceIcon } from "./serviceicon";
import { ServiceTag } from "./servicetag";

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
    const { title, description, icon, tags, accentColor, accentBg } = service;

    return (
        <Link
            href={service.href}
            aria-label={`Learn about ${title}`}
            className={`
        group relative block rounded-2xl border p-6 cursor-pointer
        bg-[var(--surface)] backdrop-blur-sm transition-all duration-300 ease-out
        border-[var(--border)] hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-xl hover:shadow-black/10
        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]
      `}
            style={{ animationDelay: `${index * 60}ms` }}
        >
          <article className="flex h-full flex-col gap-5">
            <div
                className={`
          absolute inset-x-0 top-0 h-px transition-opacity duration-300
          opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100
        `}
                style={{
                    background: `linear-gradient(90deg, transparent, currentColor, transparent)`,
                }}
                aria-hidden="true"
            />
            <span className="absolute top-5 right-5 font-mono text-xs font-semibold text-[var(--text3)] select-none">
                {String(index + 1).padStart(2, "0")}
            </span>
            <div
                className={`
          w-12 h-12 rounded-xl flex items-center justify-center
          border transition-colors duration-300
          ${accentBg}
        `}
            >
                <ServiceIcon name={icon} className={`w-6 h-6 ${accentColor}`} />
            </div>
            <div className="flex flex-col gap-2 flex-1">
                <h3 className="pr-6 text-[17px] font-bold leading-snug tracking-tight text-[var(--text)]">
                    {title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text2)]">
                    {description}
                </p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
                {tags.map((tag) => (
                    <ServiceTag
                        key={tag}
                        label={tag}
                        accentColor={accentColor}
                        accentBg={accentBg}
                    />
                ))}
            </div>
            <div
                className={`
          absolute bottom-5 right-5 transition-all duration-300
          opacity-0 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100
          ${accentColor}
        `}
                aria-hidden="true"
            >
                  <ArrowRight aria-hidden="true" size={16} />
            </div>
          </article>
        </Link>
    );
};

export default ServiceCard;