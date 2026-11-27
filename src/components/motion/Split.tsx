import type { ElementType, ReactNode } from "react";

/** Authored lines, each in its own mask (works for any script). */
export function Lines({
  lines,
  as: Tag = "span",
  className,
  lineClassName,
  accentLast = false,
  id,
}: {
  id?: string;
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  lineClassName?: (i: number) => string | undefined;
  accentLast?: boolean;
}) {
  return (
    <Tag id={id} className={className} data-reveal="lines">
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span className={["line-inner", accentLast && i === lines.length - 1 ? "accent text-amber" : "", lineClassName?.(i) ?? ""].join(" ")}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

const LATIN = /[A-Za-z0-9@#&+./:_-]/;
const ARABIC = /[؀-ۿ]/;

/**
 * Split a sentence into word masks without breaking bidi: in Arabic text,
 * consecutive Latin words ("Google Developer Groups") stay in one isolated chunk,
 * otherwise inline-blocks would reverse their order.
 */
export function chunkWords(text: string) {
  const tokens = text.split(/\s+/).filter(Boolean);
  const chunks: { text: string; latin: boolean }[] = [];
  for (const tok of tokens) {
    const latin = LATIN.test(tok) && !ARABIC.test(tok);
    const prev = chunks[chunks.length - 1];
    if (prev && prev.latin && latin) prev.text += ` ${tok}`;
    else chunks.push({ text: tok, latin });
  }
  return chunks;
}

export function Words({ text, className, as: Tag = "span" }: { text: string; className?: string; as?: ElementType }) {
  const chunks = chunkWords(text);
  return (
    <Tag className={className} data-reveal="words">
      {chunks.map((c, i) => (
        <span key={i}>
          <span className="word-mask">
            <span className="word-inner" dir={c.latin ? "ltr" : undefined}>
              {c.text}
            </span>
          </span>
          {i < chunks.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
