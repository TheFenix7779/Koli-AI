"use client"

import { usePathname } from "next/navigation"
import { isEnglishPath, toEnglish, toHebrew } from "@/lib/i18n"

/**
 * Small language link for the header. Plain <a>, not <Link>: the Hebrew and
 * English sites have separate root layouts, so this is a full page load.
 */
export function LangSwitch({ className = "" }: { className?: string }) {
  const pathname = usePathname() ?? "/"
  const en = isEnglishPath(pathname)
  return (
    <a
      href={en ? toHebrew(pathname) : toEnglish(pathname)}
      lang={en ? "he" : "en"}
      hrefLang={en ? "he" : "en"}
      className={`flex min-h-12 items-center rounded-lg px-3 text-body-sm text-muted transition-colors duration-200 hover:bg-surface-2 hover:text-ink ${className}`}
    >
      {en ? "עברית" : "English"}
    </a>
  )
}
