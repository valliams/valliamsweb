import type { ReactNode } from "react";
import { Container } from "./Container";

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
  muted?: boolean;
  surface?: boolean;
  size?: "default" | "narrow" | "wide";
};

export function Section({
  children,
  className = "",
  id,
  muted = false,
  surface = false,
  size = "default",
}: Props) {
  const bg = surface
    ? "bg-surface"
    : muted
      ? "bg-muted"
      : "bg-background";

  return (
    <section id={id} className={`py-16 md:py-24 ${bg} ${className}`}>
      <Container size={size}>{children}</Container>
    </section>
  );
}
