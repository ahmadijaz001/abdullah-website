import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Course } from "@/data/courses";
import { plans, formatPrice } from "@/config/pricing";
import { Badge } from "@/components/ui/badge";
import { CourseCover } from "@/components/shared/course-cover";

export function CourseCard({ course }: { course: Course }) {
  const plan = plans.find((p) => p.id === course.pricePlanId);
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {course.image ? (
          <Image
            src={course.image}
            alt={course.imageAlt || `${course.name} course`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <CourseCover
            slug={course.slug}
            name={course.name}
            category={course.category}
            className="transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{course.level}</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
          <span>{course.duration}</span>
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold text-ink group-hover:text-emerald">
          {course.name}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
          {course.tagline}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3.5">
          {plan && (
            <span className="text-sm text-ink/80">
              <span className="text-xs text-muted-foreground">from </span>
              <span className="font-semibold text-emerald">
                {formatPrice(plan.prices.USD, "USD")}
              </span>
              <span className="text-xs text-muted-foreground">/mo</span>
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald">
            Learn more
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
