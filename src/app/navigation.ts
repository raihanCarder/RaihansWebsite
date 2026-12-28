import { useEffect } from "react";

const controls = "a[href],button:not(:disabled),input";
const items = (root: ParentNode, selector = controls) =>
  Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(
    (element) => element.getClientRects().length,
  );

function gridTarget(current: HTMLElement, grid: HTMLElement, key: string) {
  const folders = items(grid);
  const firstRow = folders[0].getBoundingClientRect().top;
  const columns = folders.filter(
    (folder) => folder.getBoundingClientRect().top === firstRow,
  ).length;
  const index = folders.indexOf(current);
  const column = index % columns;
  if (key === "ArrowLeft") return column ? folders[index - 1] : current;
  if (key === "ArrowRight") return column < columns - 1 ? folders[index + 1] : current;
  if (key === "ArrowUp") return folders[index - columns] ?? document.getElementById("back");
  if (index - column + columns >= folders.length) return document.getElementById("prompt");
  return folders[Math.min(index + columns, folders.length - 1)];
}

export function focusControl(element?: HTMLElement | null) {
  if (!element) return;
  element.focus({ preventScroll: true });
  element.scrollIntoView({ block: "nearest" });
}

export function useKeyboard(escape: () => void) {
  useEffect(() => {
    function pointer(event: PointerEvent) {
      // Scrolling can move a different control beneath a stationary pointer.
      if (event.type === "pointermove" && !event.movementX && !event.movementY) return;
      if (document.documentElement.hasAttribute("data-keyboard")) {
        document.documentElement.removeAttribute("data-keyboard");
      }
    }
    function navigate(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
      const key = event.key;
      if (
        key === "Tab" ||
        key.startsWith("Arrow") ||
        key === "Enter" ||
        key === "Escape" ||
        key === " "
      ) {
        document.documentElement.dataset.keyboard = "";
      }
      if (event.defaultPrevented || event.shiftKey) return;
      if (key === "Escape") {
        event.preventDefault();
        escape();
        return;
      }
      const current = document.activeElement as HTMLElement;
      if (["PageUp", "PageDown", "Home", "End"].includes(key)) {
        if (current instanceof HTMLInputElement) return;
        const panel = document.querySelector<HTMLElement>(".scroll-area");
        if (!panel || panel.scrollHeight <= panel.clientHeight) return;
        // Native page scrolling can skip lines behind the sticky gallery controls.
        const galleryControls = panel.querySelector<HTMLElement>(".hobby-controls");
        if (!galleryControls && panel.contains(current)) return;
        event.preventDefault();
        if (key === "Home" || key === "End") {
          panel.scrollTop = key === "Home" ? 0 : panel.scrollHeight;
        } else {
          const visibleHeight = panel.clientHeight - (galleryControls?.offsetHeight ?? 0);
          panel.scrollBy(0, visibleHeight * (key === "PageDown" ? 0.9 : -0.9));
        }
        return;
      }
      if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(key)) return;
      const horizontal = key === "ArrowLeft" || key === "ArrowRight";
      if (horizontal && current instanceof HTMLInputElement) return;
      const forward = key === "ArrowDown" || key === "ArrowRight";
      const grid = current.closest<HTMLElement>(".grid");
      event.preventDefault();
      if (grid) return focusControl(gridTarget(current, grid, key));
      const root = horizontal ? current.closest("[data-row]") : document;
      if (!root) return;
      const list = items(root, controls + ",h1:focus,.scroll-area:focus");
      const index = list.indexOf(current);
      const next = index < 0 ? (forward ? list[0] : list.at(-1)) : list[index + (forward ? 1 : -1)];
      focusControl(next);
    }
    document.addEventListener("keydown", navigate);
    document.addEventListener("pointerdown", pointer, true);
    document.addEventListener("pointermove", pointer, true);
    return () => {
      document.removeEventListener("keydown", navigate);
      document.removeEventListener("pointerdown", pointer, true);
      document.removeEventListener("pointermove", pointer, true);
    };
  }, [escape]);
}
