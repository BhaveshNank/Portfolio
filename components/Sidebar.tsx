"use client";

import { AnimatePresence, motion } from "framer-motion";
import { SECTIONS } from "@/lib/data";
import { useActiveSection } from "@/hooks/useActiveSection";

const IDS = SECTIONS.map((s) => s.id);

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const active = useActiveSection(IDS);

  return (
    <nav className="flex flex-col gap-0.5">
      {SECTIONS.map((s) => {
        const isActive = active === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={onNavigate}
            className="relative rounded-md px-3.5 py-2.5 text-sm transition-colors"
            style={{
              background: isActive ? "#1C2128" : "transparent",
              color: isActive ? "#FFFFFF" : "#8B949E",
              borderLeft: `2px solid ${isActive ? "#6366F1" : "transparent"}`,
            }}
          >
            {isActive && (
              <motion.span
                layoutId="sidebar-active"
                className="absolute inset-0 -z-10 rounded-md"
                style={{ background: "#1C2128" }}
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            {s.label}
          </a>
        );
      })}
    </nav>
  );
}

export default function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {/* Desktop */}
      <aside className="sticky top-[61px] hidden h-[calc(100vh-61px)] w-[220px] flex-shrink-0 self-start overflow-y-auto px-4 py-10 lg:block">
        <NavLinks />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />
            <motion.aside
              className="fixed left-0 top-0 z-50 h-full w-[260px] border-r border-border bg-bg px-4 py-6 lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.22 }}
            >
              <div className="mb-6 flex items-center justify-between px-2">
                <div className="grid h-[34px] w-[34px] place-items-center rounded-lg bg-accent text-sm font-extrabold text-white">
                  BN
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close menu"
                  className="text-muted hover:text-white"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path
                      d="M4 4l10 10M14 4L4 14"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
              <NavLinks onNavigate={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
