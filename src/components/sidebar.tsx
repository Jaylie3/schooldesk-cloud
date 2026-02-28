"use client";

import Link from "next/link";
import { Home, List, Box, Key, Settings } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

export default function Sidebar() {
  const nav = [
    { href: "/", label: "Dashboard", icon: Home },
    { href: "/tickets", label: "Tickets", icon: List },
    { href: "/assets", label: "Assets", icon: Box },
    { href: "/licenses", label: "Licenses", icon: Key },
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="h-screen w-72 shrink-0 bg-[var(--sd-navy-900)] text-white px-4 py-6 flex flex-col">
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-md bg-[var(--sd-teal-500)] flex items-center justify-center font-bold text-[var(--sd-primary-foreground)]">SD</div>
          <div>
            <div className="text-lg font-semibold">SchoolDesk</div>
            <div className="text-xs text-[var(--muted-foreground)]">KZN DOE</div>
          </div>
        </div>
      </div>

      <nav className="flex-1">
        <ul className="space-y-1">
          {nav.map((n) => {
            const Icon = n.icon;
            return (
              <li key={n.label}>
                <Link
                  href={n.href}
                  className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-[var(--sd-navy-700)] transition-colors"
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm">{n.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-6">
        <ThemeToggle />
      </div>
    </aside>
  );
}
