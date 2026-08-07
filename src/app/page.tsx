import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { company } from "@/lib/company";

export default function Home() {
  return (
    <>
      {/* 1. Full-bleed dark hero — brand first */}
      <section className="hero-atmosphere relative -mt-16 min-h-[100svh] overflow-hidden pt-16">
        <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
          <p className="animate-fade-up font-display text-4xl font-semibold tracking-tight text-on-ink sm:text-5xl md:text-6xl">
            {company.shortName}
          </p>
          <div className="animate-bar-in mt-4 h-1 w-16 bg-accent" />
          <h1 className="animate-fade-up-delay font-display mt-8 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-on-ink sm:text-4xl md:text-5xl">
            {company.headline}
          </h1>
          <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-on-ink-muted">
            {company.subheadline}
          </p>
          <div className="animate-fade-up-delay-2 mt-10 flex flex-wrap gap-3">
            <Button href={company.primaryCta.href}>
              {company.primaryCta.label}
            </Button>
            <Button href={company.secondaryCta.href} variant="onDark">
              {company.secondaryCta.label}
            </Button>
          </div>
          <p className="animate-fade-up-delay-2 mt-10 text-sm text-on-ink-muted">
            {company.location.city}, {company.location.country} · Founded{" "}
            {company.founded}
          </p>
        </div>
      </section>

      {/* 2. Dual pillars */}
      <Section surface>
        <p className="text-xs font-medium tracking-widest text-accent uppercase">
          What we sell
        </p>
        <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Two ways to ship
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Product engineering when you need a lasting system. Productized MVPs
          when you need a pilot now.
        </p>
        <div className="mt-12 grid gap-0 border border-border md:grid-cols-2">
          {company.dualPillars.map((pillar, i) => (
            <div
              key={pillar.title}
              className={`bg-background p-8 md:p-10 ${
                i === 0 ? "border-b border-border md:border-r md:border-b-0" : ""
              }`}
            >
              <h3 className="font-display text-2xl font-semibold text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {pillar.detail}
              </p>
              <Link
                href={pillar.href}
                className="mt-6 inline-block text-sm font-medium text-accent hover:text-accent-hover"
              >
                {pillar.cta} →
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* 3. How we ship */}
      <Section muted>
        <p className="text-xs font-medium tracking-widest text-accent uppercase">
          Process
        </p>
        <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          How we ship
        </h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {company.process.map((item) => (
            <li key={item.step}>
              <span className="font-display text-3xl font-semibold text-accent">
                {item.step.padStart(2, "0")}
              </span>
              <h3 className="font-display mt-3 text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 4. Selected work — anonymized */}
      <Section surface>
        <p className="text-xs font-medium tracking-widest text-accent uppercase">
          Selected work
        </p>
        <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Engagements like yours
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Anonymized examples of how we scope and ship. Details reflect project
          shapes we take on — replace with your case notes anytime in company
          content.
        </p>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {company.engagements.map((e) => (
            <li
              key={e.focus}
              className="border border-border bg-background p-6"
            >
              <p className="text-xs font-medium tracking-wide text-accent uppercase">
                {e.industry}
              </p>
              <h3 className="font-display mt-3 text-xl font-semibold text-foreground">
                {e.focus}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {e.approach}
              </p>
              <p className="mt-5 text-sm font-medium text-foreground">
                {e.timeline}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 5. Why Valliams */}
      <Section muted>
        <p className="text-xs font-medium tracking-widest text-accent uppercase">
          Why us
        </p>
        <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Why teams pick Valliams
        </h2>
        <ul className="mt-10 space-y-5">
          {company.whyUs.map((reason) => (
            <li key={reason} className="flex gap-4">
              <span className="mt-2 h-2 w-2 shrink-0 bg-accent" />
              <span className="font-display text-lg font-medium text-foreground">
                {reason}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-12 grid gap-6 border-t border-border pt-10 sm:grid-cols-3">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              MVP delivery
            </p>
            <p className="font-display mt-1 text-xl font-semibold text-foreground">
              {company.mvpTimeline}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Response
            </p>
            <p className="font-display mt-1 text-xl font-semibold text-foreground">
              {company.responseSla}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Stack</p>
            <p className="mt-1 text-sm text-foreground">
              {company.techStack.slice(0, 5).join(" · ")}
            </p>
          </div>
        </div>
      </Section>

      {/* 6. CTA */}
      <Section size="narrow">
        <div className="border border-border bg-ink px-6 py-12 sm:px-10">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-on-ink sm:text-4xl">
            Let&apos;s build something that ships
          </h2>
          <p className="mt-4 max-w-xl text-on-ink-muted">
            Free consultation. We reply {company.responseSla.toLowerCase()}. Tell
            us where you are — idea, pilot, or build.
          </p>
          <div className="mt-6 flex flex-col gap-2 text-sm sm:flex-row sm:gap-8">
            <a
              href={`mailto:${company.contact.email}`}
              className="text-on-ink-muted hover:text-accent"
            >
              {company.contact.email}
            </a>
            <a
              href={`tel:${company.contact.phone.replace(/\s/g, "")}`}
              className="text-on-ink-muted hover:text-accent"
            >
              {company.contact.phoneDisplay}
            </a>
          </div>
          <div className="mt-8">
            <Button href={company.primaryCta.href}>
              {company.primaryCta.label}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
