const ITEMS = [
  "Answers in 1.2 seconds",
  "24/7",
  "Any language",
  "Google Calendar",
  "WhatsApp Business",
  "Emergency detection",
  "Full conversation memory",
  "Google Sheets",
  "Team alerts",
]

export function Ticker({ items = ITEMS }: { items?: string[] }) {
  const row = [...items, ...items]
  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y border-line bg-canvas-alt py-4
      [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
    >
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap" style={{ direction: "ltr" }}>
        {row.map((t, i) => (
          <span key={i} className="mono-label flex items-center gap-10 text-muted">
            <span dir="ltr">{t}</span>
            <span className="size-1 rounded-full bg-iris-gleam" />
          </span>
        ))}
      </div>
    </div>
  )
}
