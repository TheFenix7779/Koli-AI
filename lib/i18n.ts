/**
 * Hebrew paths that have an English version under /en. The language switch only
 * links to a page's English twin when it is listed here; every other page falls
 * back to the English homepage rather than a 404.
 */
export const EN_AVAILABLE: ReadonlySet<string> = new Set(["/"])

const trim = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p)

export function toEnglish(path: string): string {
  const p = trim(path)
  if (!EN_AVAILABLE.has(p)) return "/en"
  return p === "/" ? "/en" : `/en${p}`
}

export function toHebrew(path: string): string {
  const p = trim(path)
  if (p === "/en") return "/"
  return p.startsWith("/en/") ? p.slice(3) : "/"
}

export const isEnglishPath = (path: string) => path === "/en" || path.startsWith("/en/")
