/**
 * Monospace cost table — Date / Agent / Input / Output / Cache / Cost.
 */
export interface CostTableRow {
  date: string;
  agent: string;
  /** Token counts as preformatted strings, e.g. "1.2M". */
  input: string;
  output: string;
  cache: string;
  /** Preformatted cost, e.g. "$8.41" — rendered in brand green. */
  cost: string;
}

export interface CostTableProps {
  rows?: CostTableRow[];
  /** Append a computed TOTAL row. Default true. */
  showTotal?: boolean;
  style?: React.CSSProperties;
}
