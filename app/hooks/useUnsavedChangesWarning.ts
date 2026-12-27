"use client";

import { useEffect } from "react";

/**
 * While `active` is true, ask the browser to confirm before the visitor
 * closes the tab, reloads or leaves the site, so a half-filled form isn't
 * lost by accident. Turn it off before any deliberate redirect (such as a
 * payment provider's), or the visitor will be asked to confirm that too.
 */
export function useUnsavedChangesWarning(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      // Older browsers need returnValue set to show the prompt.
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [active]);
}
