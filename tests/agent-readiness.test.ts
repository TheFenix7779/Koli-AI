import { describe, expect, it } from "vitest"
import { readdirSync, statSync } from "node:fs"
import path from "node:path"
import { NextRequest } from "next/server"
import { middleware } from "../middleware"
import { homeMarkdown, isKnownPath, notFoundMarkdown, prefersMarkdown } from "@/lib/markdown"
import { organizationSchema } from "@/lib/organization"
import { GET as llms } from "@/app/llms.txt/route"

const req = (p: string, accept?: string, method = "GET") =>
  new NextRequest(`https://koli-ai.com${p}`, { method, headers: accept ? { accept } : {} })

describe("prefersMarkdown", () => {
  it("accepts explicit markdown requests", () => {
    expect(prefersMarkdown("text/markdown")).toBe(true)
    expect(prefersMarkdown("text/markdown, text/html;q=0.5")).toBe(true)
  })
  it("keeps browsers and html clients on HTML", () => {
    expect(prefersMarkdown(null)).toBe(false)
    expect(prefersMarkdown("text/html")).toBe(false)
    expect(prefersMarkdown("text/html,application/xhtml+xml,*/*;q=0.8")).toBe(false)
    expect(prefersMarkdown("text/markdown;q=0.5, text/html")).toBe(false)
    expect(prefersMarkdown("text/markdown;q=0")).toBe(false)
  })
})

describe("middleware", () => {
  it("serves the homepage as Markdown with Vary: Accept", async () => {
    const res = middleware(req("/", "text/markdown"))
    expect(res.status).toBe(200)
    expect(res.headers.get("content-type")).toMatch(/^text\/markdown/)
    expect(res.headers.get("vary")).toMatch(/accept/i)
    expect(await res.text()).toMatch(/^# /)
  })
  it("serves HTML (pass-through) with Vary: Accept for text/html", () => {
    const res = middleware(req("/", "text/html"))
    expect(res.headers.get("x-middleware-next")).toBe("1")
    expect(res.headers.get("vary")).toMatch(/accept/i)
  })
  it("returns a Markdown 404 with a link to llms.txt and the sitemap", async () => {
    const res = middleware(req("/__nope", "text/markdown"))
    expect(res.status).toBe(404)
    expect(res.headers.get("content-type")).toMatch(/^text\/markdown/)
    const body = await res.text()
    expect(body.length).toBeGreaterThan(20)
    expect(body).toContain("/llms.txt")
    expect(body).toContain("/sitemap.xml")
  })
  it("does not touch known pages or non-markdown 404s", () => {
    expect(middleware(req("/about", "text/markdown")).headers.get("x-middleware-next")).toBe("1")
    expect(middleware(req("/__nope", "text/html")).headers.get("x-middleware-next")).toBe("1")
  })
  it("sends no body for HEAD", async () => {
    expect(await middleware(req("/", "text/markdown", "HEAD")).text()).toBe("")
  })
})

describe("markdown content", () => {
  it("home markdown is non-trivial and the 404 neutralises odd paths", () => {
    expect(homeMarkdown().length).toBeGreaterThan(500)
    expect(notFoundMarkdown("/a`<script>")).not.toMatch(/[`<>]script/)
  })
  it("KNOWN_PATHS covers every page in app/", () => {
    const routes: string[] = []
    const walk = (dir: string, rel: string) => {
      for (const name of readdirSync(dir)) {
        const full = path.join(dir, name)
        if (statSync(full).isDirectory()) {
          if (name === "api" || name.startsWith("[")) continue
          walk(full, name.startsWith("(") ? rel : `${rel}/${name}`)
        } else if (/^(page|route)\.tsx?$/.test(name)) routes.push(rel || "/")
      }
    }
    walk(path.resolve(__dirname, "../app"), "")
    expect(routes).toContain("/en")
    for (const r of routes) expect(isKnownPath(r), r).toBe(true)
  })
})

describe("organization schema", () => {
  it("has contact details and a PostalAddress", () => {
    const o = organizationSchema("x")
    expect(o.address["@type"]).toBe("PostalAddress")
    expect(o.address.addressCountry).toBe("IL")
    expect(o.telephone).toBeTruthy()
    expect(o.contactPoint[0].contactType).toBeTruthy()
  })
})

describe("llms.txt", () => {
  it("has a when-to-use section", async () => {
    const body = await llms().text()
    expect(body).toMatch(/^## מתי להשתמש/m)
    expect(body).toContain("wa.me/972555648222")
  })
})

import { EN_AVAILABLE, isEnglishPath, toEnglish, toHebrew } from "@/lib/i18n"
import { readFileSync } from "node:fs"

describe("language switch", () => {
  it("maps between the Hebrew and English homepages and falls back to /en", () => {
    expect(toEnglish("/")).toBe("/en")
    expect(toEnglish("/pricing")).toBe("/en/pricing")
    expect(toEnglish("/tools")).toBe("/en")
    expect(toHebrew("/en")).toBe("/")
    expect(toHebrew("/en/pricing")).toBe("/pricing")
    expect(isEnglishPath("/en")).toBe(true)
    expect(isEnglishPath("/enterprise")).toBe(false)
  })
  it("English components contain no Hebrew except the recorded-call transcript labels", () => {
    const dir = path.resolve(__dirname, "../components/en")
    for (const f of readdirSync(dir)) {
      const src = readFileSync(path.join(dir, f), "utf8").replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
      const hebrew = (src.match(/.*[֐-׿].*/g) ?? []).filter(
        (l) => !/label: "עברית"|greet:/.test(l),
      )
      expect(hebrew, f).toEqual([])
    }
  })
})

describe("English site", () => {
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((n) => {
      const p = path.join(dir, n)
      return statSync(p).isDirectory() ? walk(p) : [p]
    })

  it("every /en page is listed in EN_AVAILABLE and known to the Markdown 404", () => {
    const root = path.resolve(__dirname, "../app/en")
    const pages = walk(root)
      .filter((f) => f.endsWith("page.tsx"))
      .map((f) => path.relative(root, path.dirname(f)).split(path.sep).join("/"))
      .filter((p) => p && !p.includes("["))
    for (const p of pages) {
      expect(EN_AVAILABLE.has(`/${p}`), p).toBe(true)
      expect(isKnownPath(`/en/${p}`), p).toBe(true)
    }
  })

  it("English pages and data contain no Hebrew", () => {
    const files = [
      ...walk(path.resolve(__dirname, "../app/en")),
      path.resolve(__dirname, "../lib/guides-en.ts"),
      path.resolve(__dirname, "../lib/industries-en.ts"),
      path.resolve(__dirname, "../lib/home-faq-en.ts"),
      path.resolve(__dirname, "../lib/blog-en.ts"),
    ].filter((f) => /\.(tsx?|ts)$/.test(f))
    for (const f of files) {
      const src = readFileSync(f, "utf8").replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
      const hebrew = (src.match(/.*[֐-׿].*/g) ?? []).filter((l) => !/label: "עברית"|greet:/.test(l))
      expect(hebrew, f).toEqual([])
    }
  })
})
