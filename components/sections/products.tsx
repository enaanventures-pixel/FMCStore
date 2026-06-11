import Image from "next/image";
import {
  Banknote,
  Candy,
  Coffee,
  Croissant,
  CupSoda,
  IceCreamCone,
  type LucideIcon,
} from "lucide-react";

import { productGroups } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { Card, CardContent } from "@/components/ui/card";

const icons: LucideIcon[] = [
  Candy,
  CupSoda,
  Coffee,
  Croissant,
  IceCreamCone,
  Banknote,
];

export function Products() {
  return (
    <section id="products" className="relative bg-muted/40 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">
            What we carry
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            A little bit of everything
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            From your morning coffee to a late-night craving — we&apos;ve got it.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {productGroups.map((group, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={group.title} delay={(i % 3) * 90}>
                <Card className="group h-full cursor-default gap-0 rounded-2xl border-border/60 bg-card py-0 ring-1 ring-black/[0.04] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/[0.06] dark:ring-white/10">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={group.image}
                      alt={group.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 inline-flex size-10 items-center justify-center rounded-xl bg-white/90 text-foreground shadow-md backdrop-blur dark:bg-neutral-900/80">
                      <Icon className="size-5 text-brand-blue" />
                    </span>
                  </div>
                  <CardContent className="flex flex-1 flex-col gap-3 p-5">
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-foreground">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {group.description}
                      </p>
                    </div>
                    <ul className="mt-auto flex flex-wrap gap-2 pt-1">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
