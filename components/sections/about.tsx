import Image from "next/image";
import { Heart, MapPin, Store } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { BrandStripe } from "@/components/brand-stripe";

const badges = [
  { icon: Heart, label: "Family-owned" },
  { icon: Store, label: "Locally run" },
  { icon: MapPin, label: "On Central Ave" },
];

export function About() {
  return (
    <section id="about" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-brand-yellow/10 blur-2xl" />
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl ring-1 ring-black/5 dark:ring-white/10">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/store/sign.png"
                  alt="The colourful 5 Minutes Convenience Store sign"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <BrandStripe />
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-blue">
            Our story
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            A family-owned local shop
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              We&apos;re a locally owned, family-run store on Central Ave — built to
              give the neighbourhood a friendly, reliable place to grab the
              essentials, fast.
            </p>
            <p>
              We know our regulars by name and keep the coffee fresh. Shop with
              us and you&apos;re supporting a local family, not a chain.
            </p>
          </div>

          <ul className="mt-7 flex flex-wrap gap-2.5">
            {badges.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground shadow-sm"
              >
                <Icon className="size-4 text-brand-red" />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
