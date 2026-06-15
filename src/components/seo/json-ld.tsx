/**
 * Renders a JSON-LD <script> for structured data. Server component — the JSON is
 * injected at render time, so it's in the initial HTML for crawlers.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
