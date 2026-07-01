import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quick MVP",
  description:
    "Launch your MVP in weeks with Valliams Technologies. Affordable starter, startup, and enterprise packages.",
};

export default function MVPLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
