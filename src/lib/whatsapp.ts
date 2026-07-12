/** Build a ready-to-use wa.me deep link. Client-safe (no config/env imports). */
export function buildWhatsappLink(number: string, message: string): string {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
