/**
 * macOS-style terminal window chrome — the container for all product data views.
 * @startingPoint section="Components" subtitle="Terminal chrome with traffic lights" viewport="700x360"
 */
export interface TerminalWindowProps {
  /** Window title, mono, e.g. "aidash — cost". */
  title?: string;
  /** Terminal content — typically CostTable, SparklineBar, ScoreMeter rows. */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
