import type { L } from "@/content/copy";

/**
 * Renders both languages; CSS keyed on html[data-lang] shows one.
 * Both strings ship in the HTML, so the switch is instant and needs no re-render.
 */
export function T({ k }: { k: L }) {
  return (
    <>
      <span lang="bn" data-l="bn">
        {k.bn}
      </span>
      <span lang="en" data-l="en">
        {k.en}
      </span>
    </>
  );
}
