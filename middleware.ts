import { NextResponse, type NextRequest } from "next/server"
import { homeMarkdown, isKnownPath, notFoundMarkdown, prefersMarkdown } from "@/lib/markdown"

const MD_HEADERS = {
  "Content-Type": "text/markdown; charset=utf-8",
  Vary: "Accept",
  "X-Content-Type-Options": "nosniff",
}

// Content negotiation for agents (acceptmarkdown.com): Accept: text/markdown
// gets the homepage as Markdown, and unknown paths get a Markdown 404. Every
// other request is served as before, with Vary: Accept so caches keep the
// two representations apart.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (prefersMarkdown(req.headers.get("accept")) && (req.method === "GET" || req.method === "HEAD")) {
    if (pathname === "/") {
      return new NextResponse(req.method === "HEAD" ? null : homeMarkdown(), { status: 200, headers: MD_HEADERS })
    }
    if (!isKnownPath(pathname)) {
      return new NextResponse(req.method === "HEAD" ? null : notFoundMarkdown(pathname), {
        status: 404,
        headers: MD_HEADERS,
      })
    }
  }
  const res = NextResponse.next()
  res.headers.append("Vary", "Accept")
  return res
}

export const config = {
  // Pages only: skip Next internals, API routes and anything with a file extension
  // (static assets, sitemap.xml, robots.txt, llms.txt is handled as a known path).
  matcher: ["/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).*)"],
}
