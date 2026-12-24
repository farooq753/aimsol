"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { navItems } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesHover, setServicesHover] = useState(false);
  const [servicesPinned, setServicesPinned] = useState(false);
  const servicesOpen = servicesHover || servicesPinned;
  const menuId = useId();
  const servicesId = useId();

  function closeMenus() {
    setOpen(false);
    setServicesHover(false);
    setServicesPinned(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") closeMenus();
    }
    function onPointer(event: PointerEvent) {
      const target = event.target as HTMLElement | null;
      if (!target?.closest("header")) closeMenus();
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight" onClick={closeMenus}>
          AIM Solution
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) =>
            "children" in item ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setServicesHover(true)}
                onMouseLeave={() => setServicesHover(false)}
              >
                <button
                  type="button"
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium hover:text-electric ${
                    pathname.startsWith("/services") ? "text-electric" : "text-white"
                  }`}
                  aria-expanded={servicesOpen}
                  aria-controls={servicesId}
                  onClick={() => setServicesPinned((value) => !value)}
                >
                  {item.label}
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </button>
                {servicesOpen ? (
                  <div
                    id={servicesId}
                    className="absolute left-0 top-full min-w-64 rounded-2xl border border-white/10 bg-navy p-2 shadow-xl"
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-xl px-3 py-2 text-sm text-white/90 hover:bg-white/10 hover:text-electric"
                        onClick={closeMenus}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-2 text-sm font-medium hover:text-electric ${
                  pathname === item.href ? "text-electric" : "text-white"
                }`}
                onClick={closeMenus}
              >
                {item.label}
              </Link>
            ),
          )}
          <Link
            href="/request-a-quote"
            className="ml-2 inline-flex min-h-11 items-center rounded-full bg-corporate px-4 text-sm font-semibold hover:bg-electric hover:text-navy"
            onClick={closeMenus}
          >
            Request a Quote
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      {open ? (
        <div id={menuId} className="border-t border-white/10 bg-navy px-5 py-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) =>
              "children" in item ? (
                <div key={item.href} className="rounded-2xl bg-white/5 p-2">
                  <p className="px-3 py-2 text-sm font-semibold text-electric">{item.label}</p>
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded-xl px-3 py-2 text-sm text-white/90 hover:bg-white/10"
                      onClick={closeMenus}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-3 text-base hover:bg-white/10"
                  onClick={closeMenus}
                >
                  {item.label}
                </Link>
              ),
            )}
            <Link
              href="/request-a-quote"
              className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-corporate px-4 font-semibold"
              onClick={closeMenus}
            >
              Request a Quote
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
