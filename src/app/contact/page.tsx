"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { company } from "@/lib/company";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          projectType: "",
          message: "",
        });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const fieldClass =
    "mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

  return (
    <>
      <PageHero
        dark
        label="Free consultation"
        title="Contact"
        description={`Tell us about your product or idea. We reply ${company.responseSla.toLowerCase()}.`}
      />

      <Section surface className="pt-12 md:pt-16">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="space-y-8 lg:col-span-2">
            <div>
              <h2 className="font-display text-sm font-semibold text-foreground">
                Email
              </h2>
              <a
                href={`mailto:${company.contact.email}`}
                className="mt-1 block text-muted-foreground hover:text-accent"
              >
                {company.contact.email}
              </a>
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold text-foreground">
                Phone
              </h2>
              <a
                href={`tel:${company.contact.phone.replace(/\s/g, "")}`}
                className="mt-1 block text-muted-foreground hover:text-accent"
              >
                {company.contact.phoneDisplay}
              </a>
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold text-foreground">
                LinkedIn
              </h2>
              <a
                href={company.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-muted-foreground hover:text-accent"
              >
                valliams-corporation
              </a>
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold text-foreground">
                Office
              </h2>
              <p className="mt-1 text-muted-foreground">
                {company.location.full}
              </p>
            </div>
            <div>
              <h2 className="font-display mb-3 text-sm font-semibold text-foreground">
                What happens next
              </h2>
              <ol className="space-y-3 text-sm text-muted-foreground">
                {company.process.map((step) => (
                  <li key={step.step}>
                    <span className="font-medium text-foreground">
                      {step.step}. {step.title}
                    </span>
                    {" — "}
                    {step.detail}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="border border-border bg-background p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-foreground"
                  >
                    Full name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-foreground"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="text-sm font-medium text-foreground"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={fieldClass}
                    placeholder="+91 …"
                  />
                </div>
                <div>
                  <label
                    htmlFor="project-type"
                    className="text-sm font-medium text-foreground"
                  >
                    Project type
                  </label>
                  <select
                    name="projectType"
                    id="project-type"
                    value={formData.projectType}
                    onChange={handleChange}
                    className={fieldClass}
                  >
                    <option value="">Select a track</option>
                    <option value="custom-software">Custom software</option>
                    <option value="mvp">MVP package</option>
                    <option value="web-development">Web development</option>
                    <option value="mobile-app">Mobile app</option>
                    <option value="staff-augmentation">
                      Staff augmentation
                    </option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-foreground"
                >
                  Project description *
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className={`${fieldClass} resize-none`}
                  placeholder="Goals, timeline, and any requirements…"
                />
              </div>

              {submitStatus === "success" && (
                <p className="mt-4 text-sm text-accent" role="status">
                  Message sent. We&apos;ll get back to you within 24 hours.
                </p>
              )}
              {submitStatus === "error" && (
                <p className="mt-4 text-sm text-red-600" role="alert">
                  Could not send. Try again or email {company.contact.email}.
                </p>
              )}

              <div className="mt-6">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Sending…" : "Send message"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </Section>
    </>
  );
}
