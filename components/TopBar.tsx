"use client";

import { useEffect, useState } from "react";
import Clock from "./Clock";
import SearchModal from "./SearchModal";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/data";

export default function TopBar({ onMenu }: { onMenu: () => void }) {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-border bg-bg px-4 py-3.5 sm:px-7">
      {/* Left: menu (mobile) + logo */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenu}
          aria-label="Open menu"
          className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted lg:hidden"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M2 4h12M2 8h12M2 12h12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <div className="grid h-[34px] w-[34px] place-items-center rounded-lg bg-accent text-sm font-extrabold text-white">
          BN
        </div>
      </div>

      {/* Right: meta + links + search + resume */}
      <div className="flex items-center gap-3 text-xs text-muted sm:gap-4">
        <div className="hidden sm:block">
          <Clock />
        </div>
        <a
          href={"https://github.com/bhaveshnank"}
          target="_blank"
          rel="noreferrer"
          className="hidden text-muted hover:text-white sm:inline"
        >
          GitHub
        </a>
        <a
          href={"https://www.linkedin.com/in/bhavesh-nankani/"}
          target="_blank"
          rel="noreferrer"
          className="hidden text-muted hover:text-white sm:inline"
        >
          LinkedIn
        </a>
        <span className="hidden items-center gap-1.5 rounded-full bg-green/[0.12] px-3 py-[5px] font-semibold text-green lg:flex">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-green" />
          Open to Work
        </span>
        <button
          onClick={() => setSearchOpen(true)}
          className="hidden w-[220px] items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-[13px] text-muted transition-colors hover:border-accent md:flex lg:w-[300px]"
        >
          <span>Search...</span>
          <span className="ml-auto rounded border border-border px-1.5 py-px text-[11px] text-faint">
            ⌘K
          </span>
        </button>
        <button
          onClick={() => setSearchOpen(true)}
          aria-label="Search"
          className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted md:hidden"
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
            <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M11 11l3.5 3.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
