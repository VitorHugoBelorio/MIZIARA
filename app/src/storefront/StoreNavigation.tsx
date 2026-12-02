import { useLayoutEffect, useRef, useState } from "react";
import { navigation } from "./catalog";
import "./store-navigation.css";

function placePill(indicator: HTMLSpanElement, link: HTMLAnchorElement | null, glide: boolean) {
  if (!link?.offsetWidth) {
    delete indicator.dataset.visible;
    return;
  }

  const instantPosition = !glide || indicator.dataset.visible !== "true";
  if (instantPosition) indicator.style.transitionProperty = "opacity";
  indicator.style.setProperty("--pill-left", `${link.offsetLeft}px`);
  indicator.style.setProperty("--pill-width", `${link.getBoundingClientRect().width}px`);
  indicator.dataset.visible = "true";
  if (instantPosition) {
    // Commit the new geometry so only the opacity animates on first reveal or resize.
    void indicator.offsetWidth;
    indicator.style.removeProperty("transition-property");
  }
}

export function StoreNavigation({ currentPath }: { currentPath: string }) {
  const track = useRef<HTMLElement>(null);
  const activePill = useRef<HTMLSpanElement>(null);
  const previewPill = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState<string>();
  const [focused, setFocused] = useState<string>();
  const preview = hovered ?? focused;

  useLayoutEffect(() => {
    const nav = track.current;
    const active = activePill.current;
    if (nav && active) placePill(active, nav.querySelector('a[aria-current="page"]'), true);
  }, [currentPath]);

  useLayoutEffect(() => {
    const nav = track.current;
    const hover = previewPill.current;
    if (nav && hover) placePill(hover, nav.querySelector("a[data-preview]"), true);
  }, [preview, currentPath]);

  useLayoutEffect(() => {
    const nav = track.current;
    const active = activePill.current;
    const hover = previewPill.current;
    if (!nav || !active || !hover) return;

    const observer = new ResizeObserver(() => {
      placePill(active, nav.querySelector('a[aria-current="page"]'), false);
      placePill(hover, nav.querySelector("a[data-preview]"), false);
    });
    observer.observe(nav);
    nav.querySelectorAll("a").forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      ref={track}
      className="desktop-nav"
      aria-label="Navegação principal"
      onPointerLeave={() => setHovered(undefined)}
      onPointerCancel={() => setHovered(undefined)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(undefined);
      }}
    >
      <span ref={previewPill} className="nav-pill nav-pill--preview" aria-hidden="true" />
      <span ref={activePill} className="nav-pill nav-pill--active" aria-hidden="true" />
      {navigation.map(({ label, href }) => (
        <a
          className="store-nav-link"
          key={href}
          href={href}
          aria-current={currentPath === href ? "page" : undefined}
          data-preview={preview === href && currentPath !== href ? "" : undefined}
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(href); }}
          onFocus={(event) => setFocused(event.currentTarget.matches(":focus-visible") ? href : undefined)}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
