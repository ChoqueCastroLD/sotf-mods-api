import type { ReactNode } from 'react';

/** Code or log text in a box that scrolls: focusable, so the keyboard can scroll it too. */
export function CodeBlock({ className, children }: { className: string; children: ReactNode }) {
  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region has to be reachable by keyboard
    <pre tabIndex={0} className={className}>
      {children}
    </pre>
  );
}
