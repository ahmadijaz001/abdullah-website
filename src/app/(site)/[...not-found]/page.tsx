import { notFound } from "next/navigation";

/**
 * Catch-all for unmatched URLs so the 404 page renders inside the site layout
 * (header + footer). Real routes always win over this catch-all.
 */
export default function CatchAllNotFound() {
  notFound();
}
