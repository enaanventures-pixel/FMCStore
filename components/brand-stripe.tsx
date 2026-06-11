import { cn } from "@/lib/utils";

/** The signature 5 Minutes tri-color stripe (yellow / blue / red). */
export function BrandStripe({
  className,
  orientation = "horizontal",
}: {
  className?: string;
  orientation?: "horizontal" | "vertical";
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        orientation === "horizontal" ? "brand-stripe h-1.5 w-full" : "brand-stripe-v w-1.5 h-full",
        className
      )}
    />
  );
}
