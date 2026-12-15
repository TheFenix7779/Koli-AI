import { PLANS, nis } from "@/lib/pricing"

type Labels = { business: string; plan: string; monthly: string; calls: string; setup: string }

/** The public price list: one fixed monthly price per business type, with a call ceiling and a one-off setup fee. */
export function PricingTable({ lang, labels }: { lang: "he" | "en"; labels: Labels }) {
  return (
    <div className="overflow-x-auto rounded-cards border border-line">
      <table className="w-full min-w-[34rem] border-collapse text-start text-body-sm">
        <thead>
          <tr className="bg-surface text-ink-2">
            <th scope="col" className="px-4 py-3 text-start font-medium">{labels.plan}</th>
            <th scope="col" className="px-4 py-3 text-start font-medium">{labels.business}</th>
            <th scope="col" className="px-4 py-3 text-start font-medium">{labels.monthly}</th>
            <th scope="col" className="px-4 py-3 text-start font-medium">{labels.calls}</th>
            <th scope="col" className="px-4 py-3 text-start font-medium">{labels.setup}</th>
          </tr>
        </thead>
        <tbody>
          {PLANS.map((p) => (
            <tr key={p.id} className="border-t border-line">
              <th scope="row" className="px-4 py-3 text-start font-medium text-ink">{p.name}</th>
              <td className="px-4 py-3 text-muted">{p[lang]}</td>
              <td className="px-4 py-3 font-medium text-ink">{nis(p.monthly)}</td>
              <td className="px-4 py-3 text-muted">{p.calls}</td>
              <td className="px-4 py-3 text-muted">{nis(p.setup)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
