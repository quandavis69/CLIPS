import type { ReactNode } from "react";
import Link from "next/link";

function linkPattern(): RegExp {
  return /\[([^\]]+)\]\(([^)]+)\)/g;
}

/**
 * Renders plain text that may contain Markdown-style [label](href) links
 * as React nodes, so copy data can stay as plain strings while still
 * producing real internal links.
 */
export function renderWithLinks(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  const pattern = linkPattern();

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const [, label, href] = match;
    parts.push(
      <Link key={key++} href={href} className="text-green-400 hover:text-green-300 underline">
        {label}
      </Link>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

/**
 * Strips the [label](href) syntax down to just the label, for use in
 * plain-text contexts like JSON-LD where markdown links aren't valid.
 */
export function stripLinks(text: string): string {
  return text.replace(linkPattern(), "$1");
}
