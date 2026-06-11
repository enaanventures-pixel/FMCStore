import { MapPin, Phone, Navigation, Clock } from "lucide-react";

import { site } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { DeliveryButtons } from "@/components/delivery-buttons";
import { BrandStripe } from "@/components/brand-stripe";

export function FindUs() {
  return (
    <section id="find-us" className="relative bg-muted/40 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">
            Come visit
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Find us on Central Ave
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Parking right out front. Drop in, or order delivery.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Map */}
          <Reveal className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl ring-1 ring-black/5">
            <div className="aspect-[4/3] w-full sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px]">
              <iframe
                title={`Map to ${site.name}`}
                src={site.mapsEmbed}
                className="size-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>

          {/* Details */}
          <Reveal delay={100} className="flex flex-col gap-4">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm ring-1 ring-black/[0.04]">
              <div className="flex items-start gap-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red ring-1 ring-brand-red/15">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-semibold text-foreground">
                    Address
                  </h3>
                  <p className="mt-1 text-muted-foreground">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </p>
                  <a
                    href={site.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 transition-colors hover:underline"
                  >
                    <Navigation className="size-4" />
                    Get directions
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm ring-1 ring-black/[0.04]">
              <div className="flex items-start gap-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue ring-1 ring-brand-blue/15">
                  <Phone className="size-5" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-semibold text-foreground">
                    Call the store
                  </h3>
                  <a
                    href={site.phoneHref}
                    className="mt-1 inline-block text-lg font-semibold text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                  >
                    {site.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm ring-1 ring-black/[0.04]">
              <div className="flex items-start gap-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-yellow/15 text-brand-orange ring-1 ring-brand-yellow/20">
                  <Clock className="size-5" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-semibold text-foreground">
                    Hours
                  </h3>
                  <p className="mt-1 text-muted-foreground">
                    Mon–Fri: 7:00 AM – 11:00 PM
                    <br />
                    Sat–Sun: 8:00 AM – 11:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm ring-1 ring-black/[0.04]">
              <h3 className="font-heading text-base font-semibold text-foreground">
                Order delivery
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Get your favourites brought right to your door.
              </p>
              <DeliveryButtons className="mt-4" />
            </div>

            <BrandStripe className="mt-1 rounded-full" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
