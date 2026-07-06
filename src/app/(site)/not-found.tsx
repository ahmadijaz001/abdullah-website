import Link from "next/link";
import { Button } from "@/components/ui/button";
import { KhatamMark } from "@/components/brand/khatam";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container flex flex-col items-center text-center">
        <KhatamMark className="h-10 w-10 text-gold" />
        <p className="mt-6 font-display text-6xl font-bold text-emerald">404</p>
        <h1 className="mt-2 font-display text-display-md text-ink">Page not found</h1>
        <p className="mt-3 max-w-md text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get you
          back on track.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="gold" size="lg">
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/courses">Browse courses</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
