import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "About",
  description: company.description,
};

export default function About() {
  return (
    <>
      <PageHero
        dark
        label={`${company.location.city} · Founded ${company.founded}`}
        title={`About ${company.shortName}`}
        description={company.about.lede}
      />

      <Section size="narrow" surface>
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Our story
        </h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          {company.about.story}
        </p>
      </Section>

      <Section muted size="narrow">
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Mission
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {company.mission}
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Vision
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {company.vision}
            </p>
          </div>
        </div>
      </Section>

      <Section surface>
        <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
          How we work with you
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {company.about.values.map((v) => (
            <li key={v.title} className="border-t-2 border-accent pt-5">
              <h3 className="font-display text-lg font-semibold text-foreground">
                {v.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {v.detail}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section muted>
        <p className="text-xs font-medium tracking-widest text-accent uppercase">
          Process
        </p>
        <h2 className="font-display mt-3 text-2xl font-semibold text-foreground">
          From first message to launch
        </h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {company.process.map((item) => (
            <li key={item.step}>
              <span className="font-display text-2xl font-semibold text-accent">
                {item.step.padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-2xl text-sm text-muted-foreground">
          {company.about.credibility}
        </p>
      </Section>

      <Section size="narrow">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Talk to us
        </h2>
        <ul className="mt-6 space-y-2 text-muted-foreground">
          <li>
            <a
              href={`mailto:${company.contact.email}`}
              className="hover:text-accent"
            >
              {company.contact.email}
            </a>
          </li>
          <li>
            <a
              href={`tel:${company.contact.phone.replace(/\s/g, "")}`}
              className="hover:text-accent"
            >
              {company.contact.phoneDisplay}
            </a>
          </li>
          <li>
            <a
              href={company.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              LinkedIn
            </a>
          </li>
          <li>{company.location.full}</li>
        </ul>
        <div className="mt-8">
          <Button href="/contact">{company.primaryCta.label}</Button>
        </div>
      </Section>
    </>
  );
}
