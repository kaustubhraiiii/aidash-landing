import { cn } from "@/lib/utils";

export interface CostRow {
  date: string;
  agent: string;
  input: string;
  output: string;
  cache: string;
  cost: string;
}

export interface CostTableProps
  extends React.HTMLAttributes<HTMLTableElement> {
  rows?: CostRow[];
  showTotal?: boolean;
}

export function CostTable({
  rows = [],
  showTotal = true,
  className,
  ...props
}: CostTableProps) {
  const total = rows.reduce((sum, r) => {
    const n = parseFloat(String(r.cost).replace(/[^0-9.]/g, ""));
    return sum + (isNaN(n) ? 0 : n);
  }, 0);

  return (
    <table
      className={cn(
        "border-collapse w-full font-mono text-[13px] text-text-secondary",
        className
      )}
      {...props}
    >
      <thead>
        <tr className="border-b border-border-strong">
          <th className="px-[12px] py-[6px] whitespace-nowrap text-left text-text-muted font-medium text-[11px] tracking-[0.06em]">
            DATE
          </th>
          <th className="px-[12px] py-[6px] whitespace-nowrap text-left text-text-muted font-medium text-[11px] tracking-[0.06em]">
            AGENT
          </th>
          <th className="px-[12px] py-[6px] whitespace-nowrap text-right text-text-muted font-medium text-[11px] tracking-[0.06em]">
            INPUT
          </th>
          <th className="px-[12px] py-[6px] whitespace-nowrap text-right text-text-muted font-medium text-[11px] tracking-[0.06em]">
            OUTPUT
          </th>
          <th className="px-[12px] py-[6px] whitespace-nowrap text-right text-text-muted font-medium text-[11px] tracking-[0.06em]">
            CACHE
          </th>
          <th className="px-[12px] py-[6px] whitespace-nowrap text-right text-text-muted font-medium text-[11px] tracking-[0.06em]">
            COST
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr
            key={i}
            className={cn(
              "border-b border-border",
              i % 2 === 1 && "bg-bg-elevated"
            )}
          >
            <td className="px-[12px] py-[6px] whitespace-nowrap text-left">
              {r.date}
            </td>
            <td className="px-[12px] py-[6px] whitespace-nowrap text-left">
              {r.agent}
            </td>
            <td className="px-[12px] py-[6px] whitespace-nowrap text-right">
              {r.input}
            </td>
            <td className="px-[12px] py-[6px] whitespace-nowrap text-right">
              {r.output}
            </td>
            <td className="px-[12px] py-[6px] whitespace-nowrap text-right">
              {r.cache}
            </td>
            <td className="px-[12px] py-[6px] whitespace-nowrap text-right text-brand-light font-medium">
              {r.cost}
            </td>
          </tr>
        ))}
      </tbody>
      {showTotal && rows.length > 0 && (
        <tfoot>
          <tr>
            <td
              colSpan={5}
              className="px-[12px] py-[6px] whitespace-nowrap text-right text-text-muted text-[11px] tracking-[0.06em]"
            >
              TOTAL
            </td>
            <td className="px-[12px] py-[6px] whitespace-nowrap text-right text-brand-deep font-semibold">
              ${total.toFixed(2)}
            </td>
          </tr>
        </tfoot>
      )}
    </table>
  );
}
