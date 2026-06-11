import Image from "next/image";
import { Clock } from "lucide-react";

import { hours } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { OpenStatus } from "@/components/open-status";
import { BrandStripe } from "@/components/brand-stripe";

export function Hours() {
  return (
    <section id="hours" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-blue">
            Open early, open late
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            We&apos;re here when you need us
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Open every day — early mornings through late nights.
          </p>
          <div className="mt-6">
            <OpenStatus />
          </div>

          <div className="relative mt-8 hidden max-w-sm overflow-hidden rounded-2xl border border-border shadow-lg sm:block">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/store/inside-3.png"
                alt="The fresh coffee and cappuccino bar inside the store"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <BrandStripe />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl ring-1 ring-black/5">
            <div className="flex items-center gap-3 border-b border-border bg-muted/40 px-6 py-5">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                <Clock className="size-5" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Store Hours
                </h3>
                <p className="text-sm text-muted-foreground">Saskatoon, SK</p>
              </div>
            </div>
            <ul className="divide-y divide-border">
              {hours.map((row) => (
                <li
                  key={row.label}
                  className="flex items-center justify-between gap-4 px-6 py-5"
                >
                  <span className="font-medium text-foreground">{row.label}</span>
                  <span className="text-right font-semibold text-foreground tabular-nums">
                    {row.open}
                    <span className="px-1.5 text-muted-foreground">–</span>
                    {row.close}
                  </span>
                </li>
              ))}
            </ul>
            <BrandStripe />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
