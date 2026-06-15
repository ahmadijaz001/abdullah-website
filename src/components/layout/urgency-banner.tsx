import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Subtle, configurable urgency banner.
 * OWNER: edit or disable below. Keep it honest and tasteful — premium, not pushy.
 */
export const urgencyBanner = {
  enabled: true,
  text: "Limited free-trial slots this month — reserve yours today.",
  ctaLabel: "Book free trial",
  ctaHref: "/free-trial",
};

export function UrgencyBanner() {
  if (!urgencyBanner.enabled) return null;
  return (
    <div className="bg-emerald-deep text-ivory">
      <div className="container flex items-center justify-center gap-2 py-2 text-center text-xs sm:text-sm">
        <span className="hidden h-1.5 w-1.5 rounded-full bg-gold sm:inline-block" />
        <span className="text-ivory/90">{urgencyBanner.text}</span>
        <Link
          href={urgencyBanner.ctaHref}
          className="inline-flex items-center gap-1 font-semibold text-gold underline-offset-4 hover:underline"
        >
          {urgencyBanner.ctaLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
