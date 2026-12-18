"use client";

import React from "react";
import { ServicesGridProps } from "./service";
import { SERVICES_DATA } from "./services";
import { ServiceCard } from "./servicecard";
import { SectionHeader } from "./sectionsheader";

export const ServicesGrid: React.FC<ServicesGridProps> = ({
    services = SERVICES_DATA,
    title = "End-to-End Digital Services",
    subtitle =
    "From idea to deployment and beyond — we handle every layer of the stack so your team can focus on what matters.",
}) => {
    return (
        <section
            className="relative overflow-hidden border-y border-[var(--border)] bg-[var(--bg2)]/35 py-14 sm:py-20 lg:py-28"
            aria-labelledby="services-heading"
        >
            <div
                className="absolute inset-0 pointer-events-none"
                aria-hidden="true"
                style={{
                    backgroundImage:
                        "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                    maskImage: "radial-gradient(ellipse 72% 58% at 50% 20%, black, transparent)",
                }}
            />
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] sm:w-[700px] sm:h-[400px] rounded-full bg-blue-600/[0.08] blur-[100px] sm:blur-[140px] pointer-events-none"
                aria-hidden="true"
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title={title} subtitle={subtitle} />

                <div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5"
                    role="list"
                    aria-label="Our services"
                >
                    {services.map((service, index) => (
                        <div key={service.id} role="listitem">
                            <ServiceCard service={service} index={index} />
                        </div>
                    ))}
                </div>
                <div className="mt-12 border-t border-[var(--border)] px-4 pt-8 text-center sm:mt-16 sm:px-0">
                    <p className="text-sm text-[var(--text2)]">
                        Need something not listed above?{" "}
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-1 font-semibold text-[var(--text)] underline decoration-[var(--border2)] underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
                        >
                            Let&apos;s talk about your project
                        </a>
                    </p>
                </div>
            </div>
        </section>
    );
};
export default ServicesGrid;