import { faqs } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Faq() {
  return (
    <section id="faq" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-blue">
            Good to know
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Quick answers before you stop by. Still curious? Give us a call.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-2xl border border-border bg-card p-2 shadow-sm ring-1 ring-black/[0.04] sm:p-4">
            <Accordion className="w-full">
              {faqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger className="px-2 text-base font-semibold sm:px-3">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-2 text-base leading-relaxed text-muted-foreground sm:px-3">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
