/**
 * Pill-shaped button. Primary = brand green; install-command CTAs set mono.
 * @startingPoint section="Components" subtitle="Pill CTA — green primary, outlined secondary" viewport="700x220"
 */
export interface ButtonProps {
  /** Visual style. Default 'primary' (brand green fill). */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** Height: sm 32 / md 44 / lg 52. Default 'md'. */
  size?: 'sm' | 'md' | 'lg';
  /** JetBrains Mono label — use for install commands and anything data-like. */
  mono?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
