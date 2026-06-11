import { SiteHeader } from "@/components/sections/site-header";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Products } from "@/components/sections/products";
import { Hours } from "@/components/sections/hours";
import { Gallery } from "@/components/sections/gallery";
import { Faq } from "@/components/sections/faq";
import { FindUs } from "@/components/sections/find-us";
import { SiteFooter } from "@/components/sections/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <About />
        <Products />
        <Hours />
        <Gallery />
        <Faq />
        <FindUs />
      </main>
      <SiteFooter />
    </>
  );
}
