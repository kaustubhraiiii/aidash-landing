/**
 * Small mono pill for agent names (Claude Code, Gemini CLI, Codex) and ratings.
 */
export interface BadgeProps {
  /** 'agent' (neutral) | rating tints 'good' / 'ok' / 'poor' | 'terminal' (purple, TUI contexts only). Default 'agent'. */
  variant?: 'agent' | 'good' | 'ok' | 'poor' | 'terminal';
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
