"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import MobileNav from "@/components/MobileNav";
import { Button } from "@/components/ui/Button";
import { company } from "@/lib/company";

const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/mvp", label: "MVP" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = isHome && !scrolled;

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        overHero
          ? "border-b border-transparent bg-transparent"
          : "border-b border-border bg-surface/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9"
            priority
          />
          <span
            className={`font-display text-base font-semibold tracking-tight ${
              overHero ? "text-on-ink" : "text-foreground"
            }`}
          >
            {company.shortName}
            <span
              className={`hidden font-normal sm:inline ${
                overHero ? "text-on-ink-muted" : "text-muted-foreground"
              }`}
            >
              {" "}
              Technologies
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                overHero
                  ? "text-on-ink-muted hover:text-on-ink"
                  : "text-muted-foreground hover:text-accent"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Button href={company.primaryCta.href} className="ml-3">
            {company.primaryCta.label}
          </Button>
        </nav>

        <MobileNav dark={overHero} />
      </div>
    </header>
  );
}
