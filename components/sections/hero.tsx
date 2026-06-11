import Image from "next/image";
import { Clock, MapPin } from "lucide-react";

import { site } from "@/lib/site";
import { BrandStripe } from "@/components/brand-stripe";
import { DeliveryButtons } from "@/components/delivery-buttons";
import { OpenStatus } from "@/components/open-status";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      {/* Soft brand-colored ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/70 via-white to-white dark:from-blue-950/30 dark:via-background dark:to-background" />
        <div className="absolute -left-24 -top-24 size-72 rounded-full bg-brand-yellow/20 blur-3xl" />
        <div className="absolute right-[-6rem] top-10 size-80 rounded-full bg-brand-blue/15 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-1/3 size-72 rounded-full bg-brand-red/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-10">
        {/* Copy */}
        <div className="animate-fade-up text-center lg:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-3.5 py-1.5 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur dark:bg-white/10">
            <MapPin className="size-4 text-brand-red" />
            Central Ave · Saskatoon, SK
          </div>

          <h1 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Everything you need,
            <br className="hidden sm:block" />{" "}
            <span className="text-gradient-brand">in 5 minutes.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground lg:mx-0">
            Snacks, cold drinks, fresh coffee and daily essentials — open early,
            open late, every day.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <OpenStatus />
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-3.5 py-1.5 text-sm font-medium text-foreground shadow-sm backdrop-blur dark:bg-white/10">
              <Clock className="size-4 text-brand-blue" />
              Open until 11 PM
            </span>
          </div>

          <DeliveryButtons className="mt-7 justify-center lg:justify-start" />

          <div className="mt-4 flex justify-center lg:justify-start">
            <a
              href="#find-us"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 transition-colors hover:underline"
            >
              <MapPin className="size-4" />
              Get directions to the store
            </a>
          </div>
        </div>

        {/* Storefront photo */}
        <div className="animate-fade-in [animation-delay:150ms]">
          <div className="relative">
            <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-brand-blue/5 blur-2xl" />
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-black/10 ring-1 ring-black/5 dark:ring-white/10">
              <BrandStripe className="rounded-none" />
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/store/storefront.png"
                  alt="The 5 Minutes Convenience Store storefront on Central Ave in Saskatoon"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  preload
                />
              </div>
            </div>

            {/* Floating logo badge */}
            <div className="absolute -bottom-6 -left-4 hidden animate-float rounded-2xl border border-border bg-card p-3 shadow-xl sm:block">
              <Image
                src="/store/logo.png"
                alt={`${site.name} logo`}
                width={72}
                height={72}
                className="h-16 w-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
