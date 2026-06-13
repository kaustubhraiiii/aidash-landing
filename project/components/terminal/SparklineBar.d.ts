/**
 * Terminal-style bar chart from █ characters — the brand's signature data-viz.
 */
export interface SparklineBarRow {
  /** Left label, e.g. "06-10". */
  label: string;
  /** Numeric magnitude — bar length and ramp color derive from this. */
  value: number;
  /** Right-hand display value, e.g. "$12.40". */
  display: string;
}

export interface SparklineBarProps {
  rows?: SparklineBarRow[];
  /** Bar length of the largest value, in █ characters. Default 34. */
  maxChars?: number;
  /** Color ramp: "green" (CLI, default) or "purple" (aidash-ui dashboard). */
  ramp?: 'green' | 'purple';
  style?: React.CSSProperties;
}
