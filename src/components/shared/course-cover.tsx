import type { LucideIcon } from "lucide-react";
import {
  BookOpenText,
  BookOpen,
  AudioLines,
  Brain,
  Languages,
  ScrollText,
  Type,
  MessagesSquare,
  Baby,
  GraduationCap,
  HandHeart,
  BookMarked,
  Compass,
  Sunrise,
  MoonStar,
  Award,
  Medal,
  Users,
} from "lucide-react";
import { Khatam } from "@/components/brand/khatam";
import { cn } from "@/lib/utils";

/**
 * Branded course cover — used instead of stock photography so every course has a
 * relevant, unmistakably Islamic, perfectly aligned cover that never 404s and
 * costs almost nothing to render (helps the performance budget).
 *
 * Each course maps to a concise Arabic keyword + a topic-relevant icon. Owners
 * who later want real photography can swap this component for next/image.
 */
const coverMap: Record<string, { icon: LucideIcon; arabic: string }> = {
  "noorani-qaida": { icon: BookOpenText, arabic: "القَاعِدَة" },
  "quran-reading-nazra": { icon: BookOpen, arabic: "النَّظِرَة" },
  "quran-tajweed": { icon: AudioLines, arabic: "التَّجْوِيد" },
  "quran-memorization-hifz": { icon: Brain, arabic: "الحِفْظ" },
  "quran-translation": { icon: Languages, arabic: "التَّرْجَمَة" },
  tafseer: { icon: ScrollText, arabic: "التَّفْسِير" },
  "arabic-language": { icon: Type, arabic: "العَرَبِيَّة" },
  "spoken-arabic": { icon: MessagesSquare, arabic: "المُحَادَثَة" },
  "islamic-studies-kids": { icon: Baby, arabic: "لِلأَطْفَال" },
  "islamic-studies-adults": { icon: GraduationCap, arabic: "العُلُوم" },
  "salah-and-dua": { icon: HandHeart, arabic: "الصَّلَاة" },
  "hadith-studies": { icon: BookMarked, arabic: "الحَدِيث" },
  seerah: { icon: Compass, arabic: "السِّيرَة" },
  "revert-muslim-course": { icon: Sunrise, arabic: "الإِسْلَام" },
  "ramadan-special": { icon: MoonStar, arabic: "رَمَضَان" },
  "ijazah-program": { icon: Award, arabic: "الإِجَازَة" },
  "advanced-tajweed-certification": { icon: Medal, arabic: "الإِتْقَان" },
  "family-quran-program": { icon: Users, arabic: "العَائِلَة" },
};

export function CourseCover({
  slug,
  name,
  category,
  large = false,
  className,
}: {
  slug: string;
  name: string;
  category?: string;
  large?: boolean;
  className?: string;
}) {
  const meta = coverMap[slug] ?? { icon: BookOpen, arabic: "القُرْآن" };
  const Icon = meta.icon;

  return (
    <div
      role="img"
      aria-label={`${name} course cover`}
      className={cn(
        "relative isolate flex h-full w-full items-center justify-center overflow-hidden bg-emerald-gradient",
        className
      )}
    >
      <Khatam opacity={0.16} scale={large ? 104 : 72} animated={large} />

      {/* Decorative oversized icon watermark */}
      <Icon
        className={cn(
          "absolute -bottom-4 -right-3 text-gold/15",
          large ? "h-44 w-44" : "h-28 w-28"
        )}
        strokeWidth={1}
        aria-hidden="true"
      />

      {/* Top-corner icon + category */}
      <div className="absolute left-4 top-4 flex items-center gap-2 text-gold/85">
        <Icon className={large ? "h-6 w-6" : "h-5 w-5"} aria-hidden="true" />
        {category && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
            {category}
          </span>
        )}
      </div>

      {/* Centre: Arabic keyword + English name */}
      <div className="relative px-4 text-center">
        <p
          dir="rtl"
          lang="ar"
          className={cn(
            "font-arabic leading-[1.5] text-gold drop-shadow-sm",
            large ? "text-6xl" : "text-4xl"
          )}
        >
          {meta.arabic}
        </p>
        <p
          className={cn(
            "mt-2 font-display font-medium uppercase tracking-[0.14em] text-ivory/85",
            large ? "text-base" : "text-[11px]"
          )}
        >
          {name}
        </p>
      </div>

      {/* Bottom gold hairline frame */}
      <div className="hairline-gold absolute inset-x-0 bottom-0" />
    </div>
  );
}
