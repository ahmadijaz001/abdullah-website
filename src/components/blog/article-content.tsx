import type { ContentBlock } from "@/data/blog";

/** Renders structured article blocks with consistent prose styling. */
export function ArticleContent({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="max-w-2xl text-[17px] leading-relaxed text-ink/80">
      {blocks.map((block, i) => {
        if ("h2" in block) {
          return (
            <h2
              key={i}
              className="mt-10 font-display text-2xl font-semibold text-ink"
            >
              {block.h2}
            </h2>
          );
        }
        if ("ul" in block) {
          return (
            <ul key={i} className="mt-4 list-disc space-y-2 pl-6 marker:text-gold">
              {block.ul.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="mt-4">
            {block.p}
          </p>
        );
      })}
    </div>
  );
}
