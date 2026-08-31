import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bhavesh Nankani — Full-Stack Software Engineer",
  description:
    "Software Engineering graduate from the University of Greenwich. I build full-stack web apps — fintech tools, AI-powered storefronts, and systems-level projects end to end.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg text-text font-sans antialiased">{children}</body>
    </html>
  );
}
