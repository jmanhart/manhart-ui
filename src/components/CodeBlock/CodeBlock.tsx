import type { HTMLAttributes, ReactNode } from "react";
import { CopyButton } from "../CopyField/CopyField";
import "./code-block.css";

export interface CodeBlockProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  /** The source. Copied by the copy button, and shown when there are no `children`. */
  code: string;
  /** Language label in the header (`tsx`, `css`, `bash`); also set as `data-language`. */
  language?: string;
  /** A file name or caption in the header. */
  title?: ReactNode;
  /** Show the copy button. Defaults to true. */
  copy?: boolean;
  /** Wrap long lines instead of scrolling sideways. Defaults to true, like manhart.io. */
  wrap?: boolean;
  /** Highlighted tokens (Prism, Shiki…) to show instead of plain `code`. Colour them with the `--code-*` tokens. */
  children?: ReactNode;
}

/**
 * CodeBlock — a themed block of code with a copy button. The kit does no
 * highlighting itself (zero deps): pass plain `code`, or pass highlighted
 * tokens as `children` and colour them with the `--code-*` tokens
 * (`prismCodeTheme` does that for prism-react-renderer).
 */
export function CodeBlock({
  code,
  language,
  title,
  copy = true,
  wrap = true,
  children,
  className = "",
  ...rest
}: CodeBlockProps) {
  const header = title != null || language != null;
  const copyButton = copy && (
    <CopyButton value={code} aria-label="Copy code" className="mui-code-block__copy" />
  );
  const classes = ["mui-code-block", wrap && "mui-code-block--wrap", className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-language={language} {...rest}>
      {header ? (
        <div className="mui-code-block__header">
          {title != null && <span className="mui-code-block__title">{title}</span>}
          {language != null && <span className="mui-code-block__language">{language}</span>}
          {copyButton}
        </div>
      ) : (
        copyButton && <div className="mui-code-block__float">{copyButton}</div>
      )}
      {/* Focusable so a block that scrolls can be scrolled from the keyboard. */}
      <pre className="mui-code-block__pre" tabIndex={0}>
        <code>{children ?? code}</code>
      </pre>
    </div>
  );
}

/**
 * A prism-react-renderer theme whose colours are the `--code-*` tokens, so
 * highlighted code follows the active theme with no JS. Plain object: the kit
 * doesn't depend on Prism.
 */
export const prismCodeTheme = {
  plain: { color: "var(--code-fg)", backgroundColor: "transparent" },
  styles: [
    { types: ["comment", "prolog", "cdata", "doctype"], style: { color: "var(--code-comment)", fontStyle: "italic" as const } },
    { types: ["punctuation", "operator"], style: { color: "var(--code-punctuation)" } },
    { types: ["keyword", "boolean", "builtin", "important", "atrule", "selector", "tag"], style: { color: "var(--code-keyword)" } },
    { types: ["string", "char", "attr-value", "regex", "url"], style: { color: "var(--code-string)" } },
    { types: ["template-string", "template-punctuation"], style: { color: "var(--code-string-expression)" } },
    { types: ["number", "constant", "symbol", "property"], style: { color: "var(--code-constant)" } },
    { types: ["function", "class-name", "function-variable", "maybe-class-name"], style: { color: "var(--code-function)" } },
    { types: ["attr-name", "parameter", "variable"], style: { color: "var(--code-parameter)" } },
    { types: ["inserted"], style: { color: "var(--code-inserted)" } },
    { types: ["deleted"], style: { color: "var(--code-deleted)" } },
    { types: ["changed"], style: { color: "var(--code-changed)" } },
    { types: ["bold"], style: { fontWeight: "bold" as const } },
    { types: ["italic"], style: { fontStyle: "italic" as const } },
  ],
};
