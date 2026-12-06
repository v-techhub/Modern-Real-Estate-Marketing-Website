"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenConsultation: () => void;
}

const NAV_LINKS = [
  { href: "/properties", label: "Properties", isNew: false },
  { href: "/investments", label: "Investments", isNew: true },
  { href: "/services", label: "Services", isNew: false },
  { href: "/partners", label: "Partners", isNew: false },
  { href: "/about", label: "Who we are", isNew: false },
];

export function Navbar({ onOpenConsultation }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-[#F0F0F0]">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 lg:px-10">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="flex flex-col leading-[0.92] tracking-[0.04em] text-[#141414]"
          aria-label="Horizon Estate Home"
        >
          <span className="text-[10px] font-bold uppercase">Horizon</span>
          <span className="text-[10px] font-bold uppercase">Estate</span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#52525B]"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/properties"
                ? pathname.startsWith("/properties")
                : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 transition-colors ${
                  isActive ? "text-[#141414] font-semibold" : "hover:text-[#141414]"
                }`}
              >
                {item.label}
                {item.isNew ? (
                  <span className="rounded-[3px] bg-[#141414] px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white">
                    new
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Right Action */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/properties"
            className="btn-press inline-flex items-center gap-2 rounded-[4px] border border-[#E5E5E5] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#141414] hover:border-[#141414]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#52525B]" />
            Find a property
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-black/10 text-[#141414]"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="md:hidden border-t border-black/[0.06] bg-white px-6 py-4 space-y-3">
          <div className="flex flex-col gap-3 text-sm font-medium text-[#27272A]">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2"
              >
                {item.label}
                {item.isNew ? (
                  <span className="rounded bg-[#141414] px-1.5 py-0.5 text-[10px] text-white">
                    new
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
          <div className="pt-2 border-t border-black/[0.06] flex gap-2">
            <Link
              href="/properties"
              onClick={() => setMobileOpen(false)}
              className="flex-1 rounded-[4px] border border-black/15 py-2 text-center text-xs font-medium text-[#141414]"
            >
              Find a property
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConsultation();
              }}
              className="flex-1 rounded-[4px] bg-[#141414] py-2 text-xs font-medium text-white"
            >
              Get consultation
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
