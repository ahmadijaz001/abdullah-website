import Image from "next/image";
import { MapPin } from "lucide-react";
import type { Teacher } from "@/data/teachers";
import { Badge } from "@/components/ui/badge";

export function TeacherCard({ teacher }: { teacher: Teacher }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={teacher.image}
          alt={`Portrait of ${teacher.name}`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-4">
          <h3 className="font-display text-lg font-semibold text-ivory">{teacher.name}</h3>
          <p className="text-xs text-ivory/80">{teacher.title}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-gold" /> {teacher.country} ·{" "}
          {teacher.experienceYears}+ yrs
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {teacher.specialties.slice(0, 3).map((s) => (
            <Badge key={s} variant="outline" className="text-[11px]">
              {s}
            </Badge>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Speaks: {teacher.languages.join(", ")}
        </p>
      </div>
    </article>
  );
}
