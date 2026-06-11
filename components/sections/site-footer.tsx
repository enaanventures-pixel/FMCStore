import Image from "next/image";
import { MapPin, Phone } from "lucide-react";

import { site } from "@/lib/site";
import { BrandStripe } from "@/components/brand-stripe";

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#products", label: "Products" },
  { href: "#hours", label: "Hours" },
  { href: "#gallery", label: "Our Store" },
  { href: "#faq", label: "FAQ" },
  { href: "#find-us", label: "Find Us" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <BrandStripe />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#top" className="flex items-center gap-3" aria-label={`${site.name} home`}>
              <Image
                src="/store/logo.png"
                alt={`${site.name} logo`}
                width={48}
                height={48}
                className="h-11 w-auto"
              />
              <span className="text-base font-semibold leading-tight text-foreground">
                5 Minutes
                <span className="block text-sm font-medium text-muted-foreground">
                  Convenience Store
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A family-owned convenience store on Central Ave — snacks, drinks,
              fresh coffee and daily essentials, open every day.
            </p>
          </div>

          <nav className="flex flex-col gap-3" aria-label="Footer">
            <h3 className="text-sm font-semibold text-foreground">Explore</h3>
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-foreground">Visit us</h3>
            <a
              href={site.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-red" />
              <span>
                {site.address.line1}
                <br />
                {site.address.line2}
              </span>
            </a>
            <a
              href={site.phoneHref}
              className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Phone className="size-4 shrink-0 text-brand-blue" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            1100A Central Ave · Saskatoon, SK
          </p>
        </div>
      </div>
    </footer>
  );
}
