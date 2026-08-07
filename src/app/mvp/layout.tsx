import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MVP packages",
  description:
    "Launch an MVP in 2–6 weeks with Valliams Technologies. Clear packages for startups and growing businesses.",
};

export default function MVPLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
