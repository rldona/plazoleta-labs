"use client";

import type { ReactNode } from "react";

export function MobileNav({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <button type="button" className="menu-trigger" popoverTarget="menu-labs" aria-label={label}>
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
          <path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      <nav popover="auto" id="menu-labs" aria-label={label} onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) event.currentTarget.hidePopover();
      }}>
        {children}
      </nav>
    </>
  );
}
