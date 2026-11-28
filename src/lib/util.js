export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Only allow http(s), mailto, in-page and root-relative links from the database. */
export const safeUrl = (u) => (typeof u === "string" && /^(https?:\/\/|mailto:|#|\/)/i.test(u) ? u : "#");

export const isCodeLink = (u) => /github\.com|gitlab\.com|bitbucket\.org/i.test(u || "");

export const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
