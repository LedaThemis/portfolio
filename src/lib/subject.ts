// Imported by both src/lib/photos.ts and astro.config.mjs, so this file must
// stay free of astro:content: the config is loaded by Node before Astro's
// content layer exists. Two copies of altFor would let the sitemap's captions
// drift away from the alt text on the pages.

export const SUBJECT = "Adil Al Qaba";

export function altFor(p: {
  title: string;
  subject_in_frame?: boolean;
}) {
  if (p.title.includes(SUBJECT)) return p.title;
  if (p.subject_in_frame === false) return p.title;
  return `${p.title} — ${SUBJECT} pictured`;
}

// W3C i18n guidance: set dir wherever you set lang for a right-to-left
// language. It matters most on strings that mix Arabic runs with dashes,
// because a neutral dash takes the container's direction and reorders them.
export const dirFor = (lang: string) => (lang === "ar" ? "rtl" : undefined);
