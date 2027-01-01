import type { ReactNode } from "react";

export function ProjectCardMotion({ children }: { children: ReactNode }) {
  return (
    <div className="h-full transition-transform duration-300 motion-reduce:transform-none hover:-translate-y-1">
      {children}
    </div>
  );
}

export function ProjectImageMotion({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 transition-transform duration-500 motion-reduce:transform-none group-hover:scale-[1.025]">
      {children}
    </div>
  );
}
