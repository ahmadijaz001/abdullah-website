import * as React from "react";
import { cn } from "@/lib/utils";
import { KhatamMark } from "@/components/brand/khatam";

/** Standard section wrapper with consistent vertical rhythm + container. */
export function Section({
  className,
  containerClassName,
  children,
  id,
}: {
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={cn("section", className)}>
      <div className={cn("container", containerClassName)}>{children}</div>
    </section>
  );
}

/** Eyebrow + heading + optional lead paragraph, centered or left aligned. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  className,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className={cn("eyebrow mb-3", align === "center" && "justify-center")}>
          {eyebrow}
        </p>
      )}
      <Heading className="text-display-md text-ink">{title}</Heading>
      {lead && (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
          {lead}
        </p>
      )}
      {align === "center" && (
        <div className="mt-6 flex justify-center">
          <KhatamMark className="h-5 w-5 opacity-70" />
        </div>
      )}
    </div>
  );
}
