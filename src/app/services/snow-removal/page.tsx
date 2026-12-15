import Link from "next/link";
import type { Metadata } from "next";
import Accordion from "@/components/Accordion";
import { renderWithLinks, stripLinks } from "@/lib/renderWithLinks";

const BASE_URL = "https://clipslawncare.com";
const TITLE = "Snow Removal in Bend, OR | Residential & Commercial | Clips Lawn Care";
const DESCRIPTION =
  "Residential and commercial snow removal for driveways, walkways, and properties in Bend, Redmond, Sunriver, and Central Oregon. Call 541-305-8500 for a quote.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services/snow-removal" },
  openGraph: {
    type: "website",
    url: `${BASE_URL}/services/snow-removal`,
    siteName: "Clips Lawn Care",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/logo.png" }],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const faqs = [
  {
    question: "Do you offer residential and commercial snow removal?",
    answer: "Yes. We provide both residential snow removal and commercial snow removal for properties throughout Bend and Central Oregon.",
  },
  {
    question: "What areas do you provide snow removal in?",
    answer: "We provide snow removal in Bend, Redmond, Sunriver, Prineville, Powell Butte, La Pine, and the surrounding Central Oregon area.",
  },
  {
    question: "What is included in residential snow removal?",
    answer: "[WILL TO CONFIRM: exactly what residential snow removal includes - for example, which areas of a property are cleared and whether de-icing is part of the service].",
  },
  {
    question: "What is included in commercial snow removal?",
    answer: "[WILL TO CONFIRM: exactly what commercial snow removal includes - for example, which areas of a property are cleared and whether de-icing is part of the service].",
  },
  {
    question: "How do I get a snow removal quote?",
    answer: "Fill out the quote form at [our contact page](/contact) or call 541-305-8500. You can choose an in-person or virtual estimate.",
  },
  {
    question: "Do you offer snow removal for HOAs and property managers?",
    answer: "Yes. Commercial snow removal is available for HOAs and properties managed by a property management company - see our [commercial services](/services/commercial) for more on how we work with these accounts.",
  },
  {
    question: "Are you available through the winter and holidays?",
    answer: "Yes. Clips is open year round, including through the winter months and holidays.",
  },
  {
    question: "How much does snow removal cost?",
    answer: "Pricing depends on the property and the scope of work, and is confirmed in your personalized quote.",
  },
];

const relatedLinks = [
  { label: "residential lawn care and maintenance", href: "/services/residential" },
  { label: "commercial, HOA, and property manager maintenance", href: "/services/commercial" },
  { label: "HOA and commercial property maintenance plans", href: "/commercial-property-maintenance" },
  { label: "spring and fall cleanups", href: "/services/seasonal-cleanups" },
  { label: "irrigation services and winter blowouts", href: "/services/irrigation" },
  { label: "areas we serve", href: "/service-area" },
  { label: "winter property checklist for Bend", href: "/blog/winter-property-checklist-bend-oregon" },
  { label: "request a free quote", href: "/contact" },
];

export default function SnowRemovalPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Snow Removal",
    name: "Snow Removal in Bend, Oregon",
    description: DESCRIPTION,
    url: `${BASE_URL}/services/snow-removal`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: "Clips Lawn Care LLC",
      url: BASE_URL,
      telephone: "+15413058500",
    },
    areaServed: ["Bend, OR", "Redmond, OR", "Sunriver, OR", "Prineville, OR", "Powell Butte, OR", "La Pine, OR"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Snow Removal Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Residential Snow Removal",
            url: `${BASE_URL}/services/snow-removal#residential`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Commercial Snow Removal",
            url: `${BASE_URL}/services/snow-removal#commercial`,
          },
        },
      ],
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
      { "@type": "ListItem", position: 3, name: "Snow Removal", item: `${BASE_URL}/services/snow-removal` },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: stripLinks(faq.answer) },
    })),
  };

  return (
    <div className="min-h-screen pt-20 bg-black">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-green-800 to-green-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-green-300 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <span>/</span>
            <span className="text-white">Snow Removal</span>
          </nav>
          <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">Winter Services</span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mt-2 mb-6 tracking-tight">
            Snow Removal in Bend, Oregon
          </h1>
          <p className="text-xl text-green-100 max-w-3xl">
            Clips Lawn Care provides residential and commercial snow removal across Bend, Redmond, Sunriver,
            Prineville, Powell Butte, La Pine, and the surrounding Central Oregon area.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white text-green-800 px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-50 transition-colors"
            >
              Get a Quote
            </Link>
            <a
              href="tel:541-305-8500"
              className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Call 541-305-8500
            </a>
          </div>
        </div>
      </section>

      {/* Residential & Commercial Sections */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div id="residential" className="scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Residential Snow Removal</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-3">
              Residential snow removal covers driveways, walkways, and paths for homes throughout Bend and Central
              Oregon, as part of our {renderWithLinks("[residential lawn care and maintenance](/services/residential)")} services.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              [WILL TO CONFIRM: exactly what residential snow removal includes].
            </p>
          </div>

          <div id="commercial" className="scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Commercial Snow Removal</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-3">
              Commercial snow removal is available for businesses, HOAs, rental properties, and properties managed
              by a property management company, including parking areas, entrances, and walkways used by customers,
              residents, and tenants. This is part of our broader{" "}
              {renderWithLinks("[commercial, HOA, and property manager maintenance](/services/commercial)")}, and
              fits within our{" "}
              {renderWithLinks("[HOA and commercial property maintenance plans](/commercial-property-maintenance)")}.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              [WILL TO CONFIRM: exactly what commercial snow removal includes].
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">How Snow Removal Works With Clips</h2>
            <div className="grid md:grid-cols-3 gap-6 mt-6">
              <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
                <div className="w-10 h-10 rounded-full bg-green-500 text-black font-bold flex items-center justify-center mb-4">1</div>
                <h3 className="text-lg font-bold text-white mb-2">Request a Quote</h3>
                <p className="text-gray-400 text-sm">Tell us about your property and choose an in-person visit or a virtual estimate.</p>
              </div>
              <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
                <div className="w-10 h-10 rounded-full bg-green-500 text-black font-bold flex items-center justify-center mb-4">2</div>
                <h3 className="text-lg font-bold text-white mb-2">We Review Your Property</h3>
                <p className="text-gray-400 text-sm">We walk the site in person, or review the photos and video you send us.</p>
              </div>
              <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
                <div className="w-10 h-10 rounded-full bg-green-500 text-black font-bold flex items-center justify-center mb-4">3</div>
                <h3 className="text-lg font-bold text-white mb-2">Get Your Plan</h3>
                <p className="text-gray-400 text-sm">You receive a clear quote and a snow removal plan built around your property.</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Areas We Serve</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              We provide snow removal across Bend, Redmond, Sunriver, Prineville, Powell Butte, and La Pine. See our{" "}
              {renderWithLinks("[areas we serve](/service-area)")} for more detail on each community.
            </p>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-gray-900 border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-white mb-6">Related Services</h2>
          <div className="flex flex-wrap gap-3">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center bg-gray-800 border border-gray-700 text-gray-200 px-5 py-2.5 rounded-full hover:border-green-500 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-black border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Frequently Asked Questions</h2>
          <Accordion items={faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-green-800 to-green-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-green-100 mb-8">
            Contact us today for a free snow removal quote for your property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white text-green-800 px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-50 transition-colors shadow-lg"
            >
              Get Your Free Quote
            </Link>
            <a
              href="tel:541-305-8500"
              className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Call 541-305-8500
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
