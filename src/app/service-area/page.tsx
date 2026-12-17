import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lawn Care Service Area | Bend, Redmond, Sunriver & Central Oregon",
  description: "Clips Lawn Care serves Bend, Redmond, Sunriver, Prineville, Powell Butte, and La Pine, Oregon with residential and commercial lawn care and landscaping.",
  alternates: { canonical: "/service-area" },
};

const serviceAreas = [
  {
    city: "Bend",
    description: "Our home base. We provide comprehensive lawn care services throughout Bend, from the Old Mill District to the westside neighborhoods.",
    highlights: ["Downtown Bend", "Northwest Crossing", "Old Mill District", "Summit West", "Awbrey Butte"],
    fullService: true,
  },
  {
    city: "Redmond",
    description: "Request a weekly mowing plan or a one-time cleanup in Redmond. Include your neighborhood so we can check availability on the nearest route.",
    highlights: ["Downtown Redmond", "Eagle Crest", "Canyon Rim", "Dry Canyon"],
    fullService: true,
  },
  {
    city: "Sunriver",
    description: "Landscaping and one-time services, including pine needle removal, for the Sunriver resort community. Commercial and HOA properties can get full maintenance service.",
    highlights: ["Sunriver Resort", "Caldera Springs", "Crosswater"],
    fullService: false,
  },
  {
    city: "Prineville",
    description: "Landscaping and one-time services extending to Prineville and the surrounding areas. Commercial and HOA properties can get full maintenance service.",
    highlights: ["Downtown Prineville", "Meadow Lakes", "Crook County"],
    fullService: false,
  },
  {
    city: "Powell Butte",
    description: "For Powell Butte and Brasada Ranch, include your neighborhood and any gate or contractor access requirements when requesting an estimate.",
    highlights: ["Brasada Ranch", "Rural & Acreage Properties"],
    fullService: true,
  },
  {
    city: "La Pine",
    description: "Landscaping and one-time services for La Pine's unique high desert environment. Commercial and HOA properties can get full maintenance service.",
    highlights: ["La Pine State Park Area", "Newberry Estates", "Wickiup Junction"],
    fullService: false,
  },
];

export default function ServiceAreaPage() {
  return (
    <div className="min-h-screen pt-20 bg-black">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-800 to-green-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">Service Area</span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mt-2 mb-6 tracking-tight">
              Proudly Serving Central Oregon
            </h1>
            <p className="text-xl text-green-100">
              We’re based in Bend. For Tumalo and other nearby communities, send your property address and the service you need so we can confirm route availability.
            </p>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Service Area Map */}
            <div className="relative w-full aspect-square rounded-2xl border border-gray-700 overflow-hidden shadow-xl">
              <iframe
                src="https://maps.google.com/maps?q=Bend,+Oregon&z=9&output=embed"
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Clips Lawncare service area map centered on Bend, Oregon"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Our Coverage Area</h2>
              <p className="text-gray-300 text-lg mb-8">
                We proudly serve homeowners and businesses across Central Oregon. Our service area includes:
              </p>

              <div className="space-y-4">
                {serviceAreas.map((area) => (
                  <div key={area.city} className="flex items-center gap-4 p-4 bg-gray-900 rounded-xl border border-gray-800 hover:border-green-500/50 transition-colors">
                    <div className="w-12 h-12 bg-green-900/50 rounded-full flex items-center justify-center text-green-400 flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{area.city}, Oregon</h3>
                      <p className="text-sm text-gray-400">
                        {area.fullService
                          ? "Full lawn care service available"
                          : "Landscaping & one-time services (full maintenance for commercial & HOA properties)"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Areas */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Areas We Serve</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Learn more about our{" "}
              <Link href="/services" className="text-green-400 hover:text-green-300 underline">
                lawn care and landscaping services
              </Link>{" "}
              in each community, including{" "}
              <Link href="/services/snow-removal" className="text-green-400 hover:text-green-300 underline">
                snow removal across Central Oregon
              </Link>
              .
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceAreas.map((area) => (
              <div key={area.city} className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700 hover:border-gray-600 transition-colors">
                <div className="w-14 h-14 bg-green-900/50 rounded-xl flex items-center justify-center text-green-400 mb-6">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{area.city}, OR</h3>
                <p className="text-gray-400 mb-6">{area.description}</p>

                <div>
                  <p className="text-sm font-medium text-gray-300 mb-2">Areas include:</p>
                  <div className="flex flex-wrap gap-2">
                    {area.highlights.map((highlight) => (
                      <span key={highlight} className="bg-gray-700 text-gray-300 text-sm px-3 py-1 rounded-full">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Not in Area Section */}
      <section className="py-16 bg-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Don&apos;t See Your Area?</h2>
          <p className="text-gray-400 mb-6">
            We may still be able to help! Contact us to discuss your location and lawn care needs. We&apos;re always looking to expand our service area.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center text-green-400 font-semibold hover:text-green-300 transition-colors"
          >
            Contact Us to Ask
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-800 to-green-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            If you&apos;re in our service area, we&apos;d love to help with your lawn care needs. Get a free quote today!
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
