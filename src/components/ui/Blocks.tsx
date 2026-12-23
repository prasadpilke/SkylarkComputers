export function Heading({ label, title, intro, as: Tag = "h2" }: { label?: string; title: React.ReactNode; intro?: React.ReactNode; as?: "h1" | "h2" }) {
  return (
    <div className="max-w-2xl">
      {label && <p className="label mb-3">{label}</p>}
      <Tag className={Tag === "h1" ? "h-hero" : "h-section"}>{title}</Tag>
      {intro && <p className="mt-4 leading-7">{intro}</p>}
    </div>
  );
}

/** A real table from md up; each row stacks into a labelled list on phones. */
export function Table({ caption, head, rows }: { caption: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <table className="w-full border-collapse border-y border-line text-[15px] max-md:block md:text-[16px]">
      <caption className="sr-only">{caption}</caption>
      <thead className="max-md:sr-only">
        <tr className="border-b border-line">{head.map((h, i) => <th key={i} scope="col" className="label px-3 py-3 text-left font-medium">{h || <span className="sr-only">Item</span>}</th>)}</tr>
      </thead>
      <tbody className="divide-y divide-line max-md:block">
        {rows.map((row, i) => (
          <tr key={i} className="max-md:block max-md:py-4">
            {row.map((cell, j) =>
              j === 0 ? (
                <th key={j} scope="row" className="px-3 py-4 text-left align-top font-semibold text-ink max-md:block max-md:px-0 max-md:py-1 max-md:text-base">{cell}</th>
              ) : (
                <td key={j} className="px-3 py-4 align-top max-md:grid max-md:grid-cols-[7.5rem_minmax(0,1fr)] max-md:gap-3 max-md:px-0 max-md:py-1">
                  <span aria-hidden className="text-muted md:hidden">{head[j]}</span>
                  <span className="min-w-0">{cell}</span>
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
