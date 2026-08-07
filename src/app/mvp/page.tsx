"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { company } from "@/lib/company";
import {
  mvpPackages,
  type MvpPackageId,
} from "@/lib/mvp-packages";

export default function MVPPage() {
  const [selected, setSelected] = useState<MvpPackageId>("business");
  const pkg = mvpPackages.find((p) => p.id === selected) ?? mvpPackages[1];

  return (
    <>
      <PageHero
        title="MVP packages"
        description={`Launch a focused product in ${company.mvpTimeline}. Clear packages, transparent pricing.`}
      />

      <Section muted id="packages">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="MVP packages"
        >
          {mvpPackages.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={selected === p.id}
              onClick={() => setSelected(p.id)}
              className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                selected === p.id
                  ? "bg-accent text-white"
                  : "border border-border bg-surface text-muted-foreground hover:text-foreground"
              }`}
            >
              {p.name}
              {p.highlighted ? " · Popular" : ""}
            </button>
          ))}
        </div>

        <div className="mt-10 border border-border bg-surface p-6 sm:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                {pkg.name}
              </h2>
              <p className="mt-1 text-muted-foreground">{pkg.description}</p>
            </div>
            <div className="mt-4 sm:mt-0 sm:text-right">
              <p className="font-display text-3xl font-semibold text-foreground">
                {pkg.price}
              </p>
              <p className="text-sm text-muted-foreground">{pkg.duration}</p>
            </div>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Included
              </h3>
              <ul className="mt-4 space-y-2">
                {pkg.features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Typical process
              </h3>
              <ol className="mt-4 space-y-2">
                {pkg.process.map((step, i) => (
                  <li key={step} className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {i + 1}.
                    </span>{" "}
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-10">
            <Button href="/contact">Discuss this package</Button>
          </div>
        </div>
      </Section>

      <Section size="narrow">
        <h2 className="font-display text-xl font-semibold text-foreground">
          Not sure which fit?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Book a free consultation. We&apos;ll recommend a package based on your
          goals and timeline.
        </p>
        <div className="mt-6">
          <Button href="/contact" variant="secondary">
            {company.primaryCta.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
