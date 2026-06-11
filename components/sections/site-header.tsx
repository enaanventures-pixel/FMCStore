"use client";

import * as React from "react";
import Image from "next/image";
import { Menu } from "lucide-react";

import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#products", label: "Products" },
  { href: "#hours", label: "Hours" },
  { href: "#gallery", label: "Our Store" },
  { href: "#faq", label: "FAQ" },
  { href: "#find-us", label: "Find Us" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border px-3 py-2.5 transition-all duration-300 sm:px-4",
          scrolled
            ? "border-border/80 bg-white/85 shadow-lg shadow-black/[0.04] backdrop-blur-md dark:bg-neutral-900/80"
            : "border-transparent bg-white/55 backdrop-blur-sm dark:bg-neutral-900/45"
        )}
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
          <Image
            src="/store/logo.png"
            alt={`${site.name} logo`}
            width={44}
            height={44}
            className="h-9 w-auto sm:h-10"
            loading="eager"
          />
          <span className="hidden text-sm font-semibold leading-tight text-foreground sm:block">
            5 Minutes
            <span className="block text-xs font-medium text-muted-foreground">
              Convenience Store
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Button
            render={<a href="#find-us" />}
            nativeButton={false}
            className="hidden bg-primary text-primary-foreground hover:bg-primary/90 sm:inline-flex"
            size="lg"
          >
            Order &amp; Visit
          </Button>

          <Sheet>
            <SheetTrigger
              render={
                <Button variant="outline" size="icon-lg" className="lg:hidden" aria-label="Open menu" />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 gap-0">
              <SheetHeader className="border-b">
                <SheetTitle className="flex items-center gap-2">
                  <Image
                    src="/store/logo.png"
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-auto"
                  />
                  5 Minutes
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col p-2">
                {navLinks.map((link) => (
                  <SheetClose
                    key={link.href}
                    render={<a href={link.href} />}
                    className="rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    {link.label}
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto border-t p-4">
                <SheetClose
                  render={<a href="#find-us" />}
                  className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Order &amp; Visit
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
