// Dynamically builds the WhatsApp handoff URL only at user interaction time
// so no raw contact digits are embedded in static HTML or rendered DOM.
const ENCODED_DEST = [97, 89, 95, 96, 89, 94, 88, 94, 96, 97, 97, 91];
const OFFSET = 40;

export function buildWhatsAppUrl(message: string): string {
  const dest = ENCODED_DEST.map((n) => String.fromCharCode(n - OFFSET)).join('');
  return `https://wa.me/${dest}?text=${encodeURIComponent(message)}`;
}

export function openWhatsAppChat(message: string): void {
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}
