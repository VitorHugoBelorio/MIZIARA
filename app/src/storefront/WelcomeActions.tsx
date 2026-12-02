import type { ComponentPropsWithoutRef, CSSProperties } from "react";

export function ArrowRevealButton({ label, onClick }: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button className="button welcome-arrow" type="button" onClick={onClick}>
      <span className="welcome-arrow-label">{label}</span>
      <span className="welcome-arrow-icon" aria-hidden="true">
        <svg viewBox="0 0 120 55" fill="none" focusable="false">
          <path d="M4 30L115 27.5M92 4L115 27.5L92 51" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}

export function StaggeredTextLink({ label, href, onClick }: {
  label: string;
  href: string;
  onClick: ComponentPropsWithoutRef<"a">["onClick"];
}) {
  return (
    <a className="welcome-letter-link" href={href} aria-label={label} onClick={onClick}>
      <span className="welcome-letter-label" aria-hidden="true">
        {Array.from(label, (letter, index) => (
          <span
            className="welcome-letter"
            key={index}
            style={{ "--letter-delay": `${index * 22}ms` } as CSSProperties}
          >
            <span>{letter}</span>
            <span className="welcome-letter-incoming">{letter}</span>
          </span>
        ))}
      </span>
    </a>
  );
}
