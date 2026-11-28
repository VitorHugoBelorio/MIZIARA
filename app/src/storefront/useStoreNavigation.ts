import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { homeUrl, navigation } from "./catalog";

const storePaths = new Set([homeUrl, ...navigation.map(({ href }) => href)]);
const viewKey = (url: URL) => url.pathname + url.search;

export function useStoreNavigation(closePanel: () => void) {
  const [url, setUrl] = useState(() => new URL(location.href));
  const closePanelRef = useRef(closePanel);
  useEffect(() => { closePanelRef.current = closePanel; }, [closePanel]);

  useEffect(() => {
    let currentView = viewKey(new URL(location.href));
    let activeTransition: ViewTransition | undefined;
    let pendingNavigation = 0;

    function changePage(next: URL, push: boolean) {
      const nextView = viewKey(next);
      const navigationId = ++pendingNavigation;
      activeTransition?.skipTransition();
      closePanelRef.current();

      const update = () => {
        if (navigationId !== pendingNavigation) return;
        if (push) history.pushState(null, "", next);
        currentView = nextView;
        flushSync(() => setUrl(next));
        const main = document.getElementById("conteudo");
        if (push) {
          const anchor = next.hash && document.getElementById(next.hash.slice(1));
          if (anchor) anchor.scrollIntoView({ behavior: "instant" });
          else window.scrollTo({ top: 0, behavior: "instant" });
          main?.focus({ preventScroll: true });
        }
      };

      if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        activeTransition = document.startViewTransition(update);
      } else {
        update();
      }
    }

    function followLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const next = new URL(link.href);
      const path = next.pathname.replace(/\/$/, "") || "/";
      if (next.origin !== location.origin || (!storePaths.has(path) && !storePaths.has(path + "/"))) return;
      const current = new URL(location.href);
      if (viewKey(next) === viewKey(current)) {
        if (next.hash) return;
        event.preventDefault();
        if (current.hash) history.replaceState(history.state, "", next);
        closePanelRef.current();
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
      event.preventDefault();
      changePage(next, true);
    }

    function restorePage() {
      const next = new URL(location.href);
      if (viewKey(next) !== currentView) changePage(next, false);
    }

    document.addEventListener("click", followLink);
    window.addEventListener("popstate", restorePage);
    return () => {
      document.removeEventListener("click", followLink);
      window.removeEventListener("popstate", restorePage);
      activeTransition?.skipTransition();
    };
  }, []);

  return url;
}
