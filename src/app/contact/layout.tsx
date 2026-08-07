import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Free consultation with Valliams Technologies. Response within 24 hours. Custom software, MVPs, AI, and staff augmentation — Chennai, India.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
