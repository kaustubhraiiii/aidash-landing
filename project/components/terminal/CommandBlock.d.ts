/**
 * Dark code block for CLI commands — green command, white args, muted flags, hover copy button.
 */
export interface CommandBlockProps {
  /** The full command, e.g. "aidash cost --month --by-agent". */
  command?: string;
  /** Optional muted "# comment" line above the command. */
  comment?: string;
  style?: React.CSSProperties;
}
