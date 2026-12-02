"use client";

import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 py-8 text-center font-mono text-xs text-zinc-500">
      © 2026 {profile.name} · Built with Next.js, Tailwind CSS &amp; Framer Motion
    </footer>
  );
}
