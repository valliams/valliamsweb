import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software, web and mobile apps, MVP packages, and tech talent from Valliams Technologies.",
};

export default function Services() {
  return (
    <>
      <PageHero
        title="Services"
        description="End-to-end product work for startups and growing businesses — from first release to ongoing support."
      />

      <Section muted>
        <ul className="grid gap-12 sm:grid-cols-2">
          {company.services.map((service) => (
            <li key={service.title}>
              <h2 className="font-display text-lg font-semibold text-foreground">
                {service.title}
              </h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {service.detail}
              </p>
              <ul className="mt-4 space-y-1.5">
                {service.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section size="narrow">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Need a clear estimate?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Free consultation. We reply {company.responseSla.toLowerCase()}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/contact">{company.primaryCta.label}</Button>
          <Button href="/mvp" variant="secondary">
            Explore MVP packages
          </Button>
        </div>
      </Section>
    </>
  );
}
