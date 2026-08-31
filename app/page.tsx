"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import Sidebar from "@/components/Sidebar";
import {
  Intro,
  About,
  Projects,
  Skills,
  Experience,
  Education,
  Contact,
} from "@/components/Sections";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg text-text">
      <TopBar onMenu={() => setMenuOpen(true)} />
      <div className="flex max-w-shell">
        <Sidebar mobileOpen={menuOpen} onClose={() => setMenuOpen(false)} />
        <main className="min-w-0 flex-1 px-5 pb-[40vh] pt-10 sm:px-8">
          <Intro />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Education />
          <Contact />
        </main>
      </div>
    </div>
  );
}
