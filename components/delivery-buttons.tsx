import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

function UberEatsLink({ className }: { className?: string }) {
  return (
    <a
      href={site.delivery.uberEats}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order from 5 Minutes Convenience Store on Uber Eats"
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#06C167] px-6 text-base font-semibold text-black shadow-sm transition-all duration-200 hover:bg-[#05a857] hover:shadow-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#06C167]/40",
        className
      )}
    >
      <span>Order on</span>
      <span className="font-bold">
        Uber<span className="text-black">Eats</span>
      </span>
    </a>
  );
}

function SkipLink({ className }: { className?: string }) {
  return (
    <a
      href={site.delivery.skipTheDishes}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order from 5 Minutes Convenience Store on SkipTheDishes"
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#FF8000] px-6 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#e87200] hover:shadow-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#FF8000]/40",
        className
      )}
    >
      <span>Order on</span>
      <span className="font-bold">SkipTheDishes</span>
    </a>
  );
}

export function DeliveryButtons({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:flex-wrap", className)}>
      <UberEatsLink />
      <SkipLink />
    </div>
  );
}

export { UberEatsLink, SkipLink };
