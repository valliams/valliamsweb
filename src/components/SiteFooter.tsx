import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/company";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/mvp", label: "MVP packages" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink text-on-ink">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/logo.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8"
              />
              <span className="font-display font-semibold">{company.name}</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-on-ink-muted">
              {company.tagline}
            </p>
          </div>

          <div>
            <h2 className="mb-3 font-display text-sm font-semibold">
              Navigate
            </h2>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-on-ink-muted hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 font-display text-sm font-semibold">
              Contact
            </h2>
            <ul className="space-y-2 text-sm text-on-ink-muted">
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
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-on-ink-muted">
          &copy; {company.founded} {company.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
