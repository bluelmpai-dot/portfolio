import { Fragment } from "react";

/**
 * English and Burmese. Both versions of every text render into the page and CSS shows the one
 * matching <html data-lang> (set before first paint in the layout), so pages stay static and
 * Burmese readers never see an English flash. Client-side helpers live in lib/locale.ts.
 */
export type Locale = "en" | "my";

export type Localized = { en: string; my: string };

/** One text in both languages; the inactive one is hidden by CSS. */
export function T({ en, my }: Localized) {
  return (
    <Fragment>
      <span data-l="en">{en}</span>
      <span data-l="my" lang="my">
        {my}
      </span>
    </Fragment>
  );
}
