"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { label: "Home", href: "/#top", activePath: "/" },
  { label: "About", href: "/about", activePath: "/about" },
  { label: "Skills", href: "/skills", activePath: "/skills" },
  { label: "Projects", href: "/projects", activePath: "/projects" },
  { label: "Contact", href: "/contact", activePath: "/contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10"
      >
        <Link
          href="/#top"
          className="font-heading text-lg font-bold tracking-tight"
          onClick={() => setMenuOpen(false)}
        >
          JRL<span className="text-[var(--gold-dark)]">.</span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={item.activePath === pathname ? "page" : undefined}
              className={`text-sm font-medium transition-colors hover:text-[var(--gold-light)] ${
                item.activePath === pathname ? "text-[var(--gold-light)]" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <button
          type="button"
          className="rounded-full p-2 md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="mx-6 rounded-2xl border border-black/10 bg-[var(--light-bg)] p-4 text-[var(--dark-text)] shadow-xl md:hidden"
        >
          <div className="flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.activePath === pathname ? "page" : undefined}
                className="rounded-lg px-4 py-3 text-sm font-medium hover:bg-black/5"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
