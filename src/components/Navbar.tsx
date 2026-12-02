import { Terminal } from "lucide-react";
import { profile } from "@/data/profile";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
      <div className="layout-container flex items-center justify-between py-4">
        <a href="#" className="flex items-center gap-2 font-mono text-sm font-semibold">
          <Terminal className="h-4 w-4 text-indigo-400" />
          <span>{profile.brand}</span>
        </a>
        <nav className="flex items-center gap-6 text-sm text-zinc-400">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-zinc-100">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
