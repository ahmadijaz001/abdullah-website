import { ShieldCheck, BadgeCheck, Lock, HeartHandshake } from "lucide-react";
import { cn } from "@/lib/utils";

const badges = [
  { icon: BadgeCheck, label: "Certified Teachers" },
  { icon: HeartHandshake, label: "3 Free Trial Classes" },
  { icon: ShieldCheck, label: "Risk-Free Trial" },
  { icon: Lock, label: "Safe & Secure" },
];

export function TrustBadges({
  className,
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-6 gap-y-3",
        className
      )}
    >
      {badges.map((b) => (
        <li
          key={b.label}
          className={cn(
            "inline-flex items-center gap-2 text-sm font-medium",
            variant === "dark" ? "text-ivory/85" : "text-ink/75"
          )}
        >
          <b.icon className="h-4.5 w-4.5 text-gold" />
          {b.label}
        </li>
      ))}
    </ul>
  );
}
