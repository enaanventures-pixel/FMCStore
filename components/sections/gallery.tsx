import Image from "next/image";

import { Reveal } from "@/components/reveal";

const photos = [
  {
    src: "/store/inside-1.png",
    alt: "Front counter with fountain drinks, coffee, bakery and deli at 5 Minutes Convenience Store",
    caption: "Fountain · Coffee · Bakery · Deli",
    className: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: "/store/inside-2.png",
    alt: "Well-stocked aisles with dairy, beverages, frozen foods and an ATM",
    caption: "Aisles stocked with your favourites",
    className: "",
  },
  {
    src: "/store/inside-3.png",
    alt: "Self-serve coffee, cappuccino and masala chai bar",
    caption: "Fresh coffee & chai, all day",
    className: "",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="relative bg-muted/40 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-orange">
            Take a look inside
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Bright, clean & fully stocked
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Tidy aisles, fresh coffee, and friendly faces.
          </p>
        </Reveal>

        <div className="mt-12 grid auto-rows-[200px] grid-cols-1 gap-4 sm:auto-rows-[230px] sm:grid-cols-3">
          {photos.map((photo, i) => (
            <Reveal
              key={photo.src}
              delay={i * 100}
              className={`group relative overflow-hidden rounded-2xl border border-border shadow-md ring-1 ring-black/5 ${photo.className}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-transparent" />
              <span className="absolute bottom-4 left-4 right-4 text-sm font-semibold text-white drop-shadow">
                {photo.caption}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
