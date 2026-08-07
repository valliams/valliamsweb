import type { ReactNode } from "react";
import { Container } from "./Container";

type Props = {
  label?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  dark?: boolean;
};

/** Shared page intro for About / Contact / inner pages */
export function PageHero({
  label,
  title,
  description,
  children,
  dark = false,
}: Props) {
  return (
    <section
      className={
        dark
          ? "hero-atmosphere border-b border-white/10 py-16 md:py-20"
          : "border-b border-border bg-surface py-16 md:py-20"
      }
    >
      <Container size="narrow">
        {label && (
          <p
            className={`mb-3 text-xs font-medium tracking-widest uppercase ${
              dark ? "text-accent" : "text-accent"
            }`}
          >
            {label}
          </p>
        )}
        <h1
          className={`font-display text-4xl font-semibold tracking-tight sm:text-5xl ${
            dark ? "text-on-ink" : "text-foreground"
          }`}
        >
          {title}
        </h1>
        {description && (
          <p
            className={`mt-5 max-w-2xl text-lg leading-relaxed ${
              dark ? "text-on-ink-muted" : "text-muted-foreground"
            }`}
          >
            {description}
          </p>
        )}
        {children}
      </Container>
    </section>
  );
}
