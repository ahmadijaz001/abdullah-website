"use client";

import * as React from "react";
import Link from "next/link";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { KhatamMark } from "@/components/brand/khatam";
import { pricingPolicy } from "@/config/pricing";

/**
 * Exit-intent free-trial popup.
 * Shows once per session (in-memory state — intentionally no localStorage, per
 * spec, so previews behave). Triggers when the cursor leaves the top of the
 * viewport on desktop, or after a long dwell + scroll on touch devices.
 * Suppressed for users who prefer reduced motion-free interruptions is kind UX.
 */
export function ExitIntentPopup() {
  const [open, setOpen] = React.useState(false);
  const shown = React.useRef(false);

  React.useEffect(() => {
    // Respect users who don't want surprise interruptions.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const trigger = () => {
      if (shown.current) return;
      shown.current = true;
      setOpen(true);
    };

    const onMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) trigger();
    };

    // Desktop: classic exit intent.
    document.addEventListener("mouseout", onMouseOut);

    // Touch / fallback: after 35s of engagement, offer the trial once.
    const timer = window.setTimeout(trigger, 35000);

    return () => {
      document.removeEventListener("mouseout", onMouseOut);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="overflow-hidden p-0">
        <div className="bg-emerald-gradient px-6 pb-5 pt-7 text-center text-ivory">
          <KhatamMark className="mx-auto h-8 w-8" color="#E8CE7A" />
          <DialogTitle className="mt-3 text-ivory">
            Before you go — your {pricingPolicy.freeTrialClasses} classes are free
          </DialogTitle>
        </div>
        <div className="px-6 pb-7 pt-5 text-center">
          <DialogDescription className="mx-auto max-w-sm text-[15px] text-muted-foreground">
            Try Alnahda Academy with {pricingPolicy.freeTrialClasses} free one-on-one trial
            classes — no card required. Meet a certified teacher and see the difference
            for yourself.
          </DialogDescription>
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Button asChild variant="gold" size="lg" onClick={() => setOpen(false)}>
              <Link href="/free-trial">Claim My Free Trial</Link>
            </Button>
            <Button variant="ghost" size="lg" onClick={() => setOpen(false)}>
              Maybe later
            </Button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{pricingPolicy.guarantee}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
