/**
 * 0–100 efficiency score: large mono number + thin progress bar, threshold-colored.
 */
export interface ScoreMeterProps {
  /** 0–100. Color: red < 50, yellow 50–75, green > 75. */
  score?: number;
  /** Optional muted mono caption below the bar, e.g. "session 9f3a-22c1". */
  label?: string;
  /** Number size: sm 28 / md 44 / lg 64. Default 'md'. */
  size?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}
