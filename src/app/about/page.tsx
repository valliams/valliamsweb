import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "About Us",
  description: company.description,
  openGraph: {
    title: `About ${company.name}`,
    description: company.description,
  },
};

export default function About() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-white via-green-50 to-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-red-500/5" />
        <div className="relative max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-800 text-sm font-medium mb-6">
              Founded in {company.founded} · {company.location.city},{" "}
              {company.location.country}
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
              About{" "}
              <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
                Valliams
              </span>
            </h1>
            <p className="max-w-3xl mx-auto text-xl md:text-2xl text-gray-600 leading-relaxed">
              {company.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Story + Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Who we{" "}
                <span className="text-green-600">are</span>
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                {company.name} is a software company founded in{" "}
                {company.founded} and based in {company.location.full}. We help
                founders and businesses turn ideas into real products — with
                modern technology, clear communication, and delivery you can
                rely on.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We work with{" "}
                <span className="font-semibold text-gray-800">
                  {company.audience}
                </span>
              </p>
              <div className="flex flex-wrap gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {company.founded}
                  </div>
                  <div className="text-gray-600">Founded</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {company.mvpTimeline}
                  </div>
                  <div className="text-gray-600">MVP delivery</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">24h</div>
                  <div className="text-gray-600">Response SLA</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">Free</div>
                  <div className="text-gray-600">Consultation</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white rounded-3xl p-10 border border-green-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Mission
              </h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {company.mission}
              </p>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Vision
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                {company.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What we deliver */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              What we{" "}
              <span className="text-green-600">deliver</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              End-to-end technology and talent services — from first prototype
              to production support
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {company.offers.map((offer) => (
              <div
                key={offer.title}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {offer.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{offer.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MVP highlight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-gray-900 to-black rounded-3xl p-10 md:p-14">
            <div className="max-w-3xl">
              <p className="text-green-400 font-semibold mb-3 tracking-wide">
                MVP, BUILT FOR SPEED
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
                Validate your idea in {company.mvpTimeline}
              </h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Our focused MVP packages are designed for founders who need to
                launch fast, keep budgets under control, and get real user
                feedback — without months of unnecessary scope.
              </p>
              <Link
                href="/mvp"
                className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors duration-200"
              >
                View MVP packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Technologies we{" "}
              <span className="text-green-600">build with</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A modern stack for products that are fast to ship and ready to
              scale
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {company.techStack.map((tech) => (
              <span
                key={tech}
                className="px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-800 font-semibold shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-8 max-w-2xl mx-auto">
            We design systems that run well on major cloud platforms — we build
            on them; they are not presented as branded partnerships.
          </p>
        </div>
      </section>

      {/* How we work */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              How we{" "}
              <span className="text-green-600">work</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A simple process with free consultation and response within{" "}
              {company.responseSla.toLowerCase()}
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {company.process.map((item) => (
              <div key={item.step} className="text-center">
                <div className="h-16 w-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-white">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Why teams choose{" "}
              <span className="text-green-600">Valliams</span>
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {company.whyUs.map((reason) => (
              <div
                key={reason}
                className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-gray-100"
              >
                <div className="mt-1 h-6 w-6 shrink-0 rounded-full bg-green-100 flex items-center justify-center">
                  <svg
                    className="h-4 w-4 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <p className="text-lg text-gray-800 font-medium">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Our core{" "}
              <span className="text-green-600">values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide how we build and partner with clients
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Innovation",
                body: "Practical use of modern tech — AI, cloud, and solid product engineering — without unnecessary complexity.",
                color: "from-green-500 to-green-600",
              },
              {
                title: "Excellence",
                body: "Quality delivery in every project, clear communication, and attention to detail from kickoff to launch.",
                color: "from-red-500 to-red-600",
              },
              {
                title: "Integrity",
                body: "Transparent timelines and pricing. We only claim what we can deliver.",
                color: "from-gray-600 to-gray-700",
              },
              {
                title: "Collaboration",
                body: "We work as an extension of your team — shared goals, regular updates, long-term partnership.",
                color: "from-blue-500 to-blue-600",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
              >
                <div
                  className={`h-14 w-14 bg-gradient-to-br ${value.color} rounded-2xl mb-6`}
                />
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <section className="py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3 text-center md:text-left">
            <div>
              <p className="text-sm font-semibold text-green-600 mb-1">
                Email
              </p>
              <a
                href={`mailto:${company.contact.email}`}
                className="text-lg font-medium text-gray-900 hover:text-green-600"
              >
                {company.contact.email}
              </a>
            </div>
            <div>
              <p className="text-sm font-semibold text-green-600 mb-1">
                Phone / WhatsApp
              </p>
              <a
                href={`tel:${company.contact.phone.replace(/\s/g, "")}`}
                className="text-lg font-medium text-gray-900 hover:text-green-600"
              >
                {company.contact.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="text-sm font-semibold text-green-600 mb-1">
                Location
              </p>
              <p className="text-lg font-medium text-gray-900">
                {company.location.full}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-500 to-green-700">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Ready to build something that ships?
          </h2>
          <p className="text-xl text-green-100 mb-10 max-w-2xl mx-auto">
            Free consultation. Response {company.responseSla.toLowerCase()}.
            Tell us about your project and we&apos;ll help you take the next
            step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-green-600 hover:bg-gray-100 px-10 py-4 rounded-xl text-lg font-semibold shadow-lg transition-all duration-300"
            >
              Free consultation
            </Link>
            <Link
              href="/mvp"
              className="border-2 border-white text-white hover:bg-white hover:text-green-600 px-10 py-4 rounded-xl text-lg font-semibold transition-all duration-300"
            >
              Start your MVP
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
