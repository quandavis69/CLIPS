import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getGooglePlaceReviews } from "@/lib/googleReviews";
import { curatedGoogleReviews } from "@/data/googleReviews";


export const metadata: Metadata = {
  title: "Lawn Care & Landscaping in Bend, OR | Clips Lawn Care",
  description: "Weekly mowing in Bend from $60, seasonal cleanups, landscape projects and HOA maintenance across Central Oregon. Request a free on-site or virtual estimate.",
  alternates: { canonical: "/" },
};

const services = [
  {
    title: "Residential lawn care",
    description: "Weekly mowing, edging as needed and blowing off hard surfaces. Add treatments and irrigation checks as you need them.",
    href: "/services/residential",
    image: "/gallery/mower-equipment.png",
  },
  {
    title: "Commercial & HOA",
    description: "Plan care for shared lawns, entries and walkways. Get a proposal built around your site and bid deadline.",
    href: "/services/commercial",
    image: "/gallery/commercial-maintenance.png",
  },
  {
    title: "Landscape projects",
    description: "Refresh tired beds, replace worn turf or restore a patio. Start with a walkthrough or photos of your space.",
    href: "/services/landscape",
    image: "/gallery/landscape-bed.png",
  },
];

const galleryTeaser = [
  { src: "/gallery/lawn-before-after.png", alt: "Before and after lawn transformation from bare dirt to lush grass" },
  { src: "/gallery/patio-before-after.jpg", alt: "Before and after flagstone patio restoration" },
  { src: "/gallery/sod-installation.png", alt: "Fresh sod installation in progress" },
  { src: "/gallery/crew-debris-haul-promo.jpg", alt: "Clips Lawn Care crew hauling debris away in a trailer" },
];

const faqs = [
  {
    question: "What areas does Clips Lawn Care serve?",
    answer: "We serve Bend, Redmond, Sunriver, Prineville, Powell Butte, La Pine, and the surrounding Central Oregon area.",
  },
  {
    question: "Do you offer recurring lawn maintenance?",
    answer: "Yes. Our Premium Build-Your-Own Maintenance Package starts at $60/week for mowing, edging, and blowing, and you can customize it with fertilization, weed control, Irrigation Control, aeration, dethatching, and more.",
  },
  {
    question: "Do you work with commercial properties, HOAs, and property managers?",
    answer: "Yes. Our Commercial division builds custom maintenance contracts for businesses, HOAs, and properties managed by a property management company throughout Central Oregon.",
  },
  {
    question: "Do you provide landscape projects?",
    answer: "Yes. Our landscape crew handles mulching, rock installation, garden beds, planting, pressure washing, cleanups, restorations, pine needle removal, and sod.",
  },
  {
    question: "How do I get a quote?",
    answer: "Fill out our contact form and choose an in-person visit or a virtual estimate. We'll follow up with a clear quote and plan for your property.",
  },
  {
    question: "Are you licensed and insured?",
    answer: "Yes. Clips Lawn Care LLC is bonded and insured. Our Oregon landscape contracting business license is #100947.",
  },
  {
    question: "What happens after I request a quote?",
    answer: "We'll reach out to schedule your estimate, walk you through pricing, and get you set up with the right maintenance plan or project timeline.",
  },
  {
    question: "Do you offer seasonal services?",
    answer: "Yes. In addition to our regular maintenance plans, we offer spring and fall aeration and dethatching, irrigation turn-on and blow-out, seasonal cleanups, and snow removal.",
  },
];

export default async function Home() {
  const googleData = await getGooglePlaceReviews();
  const written = googleData?.reviews.filter(review => review.text.trim()) ?? [];
  const homeTestimonials = written.length
    ? written.slice(0, 3).map((review) => ({
        name: review.authorName,
        location: review.relativeTime || "Google review",
        text: review.text,
        rating: review.rating,
      }))
    : curatedGoogleReviews.slice(0, 3).map((review) => ({
        name: review.name,
        location: review.relativeTime,
        text: review.text,
        rating: review.rating,
      }));
  const areas = ["Bend", "Redmond", "Sunriver", "Prineville", "Powell Butte", "La Pine"];
  const directory = [
    ["Lawn mowing", "lawn-mowing"], ["Spring & fall cleanups", "seasonal-cleanups"],
    ["Fertilization", "lawn-fertilization"], ["Irrigation", "irrigation"], ["Aeration", "aeration"], ["Sod installation", "sod-installation"],
    ["Mulch installation", "mulch-installation"], ["Landscape installation", "landscape-installation"], ["Rock installation", "rock-installation"], ["Weed control", "weed-control"], ["Snow removal", "snow-removal"],
  ];
  const catalog = {
    "@context": "https://schema.org", "@type": "OfferCatalog", name: "Clips Lawn Care services",
    itemListElement: services.map(({title, description, href}) => ({
      "@type": "Offer", url: "https://clipslawncare.com" + href,
      itemOffered: {"@type": "Service", name: title, description, areaServed: areas.map(city => city + ", OR"),
        provider: {"@id": "https://clipslawncare.com/#business"}}
    }))
  };
  return (
    <div className="clips-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(catalog)}} />
      <section className="field">
        <Image src="/gallery/lawn-lake.png" alt="Fresh mowing stripes beside the water in Bend, Oregon" fill loading="eager" fetchPriority="high" sizes="100vw" className="object-cover" />
        <div className="shade"><div className="wrap">
          <p className="eyebrow">Bend, Oregon &nbsp; / &nbsp; Locally owned</p>
          <h1>Lawn care &amp; <br/>landscaping <br/>in Bend, Oregon.</h1>
          <p className="lede">Weekly mowing from $60, seasonal cleanups and landscape projects. Get a free estimate on site or from your photos.</p>
          <div className="actions"><Link className="primary" href="/contact">Get a free quote <span aria-hidden>→</span></Link>
          <a className="under" href="tel:+15413058500">541-305-8500</a></div>
        </div></div>
      </section>
      <div className="proof"><div className="wrap">
        <Link href="/maintenance-signup">Build your weekly plan →</Link>
        <span>Oregon LCB #100947 · Bonded &amp; insured</span>
        <Link href="/testimonials">{googleData?.rating ? googleData.rating.toFixed(1) + " / 5 · " : ""}Customer reviews →</Link>
      </div></div>
      <section id="services" className="wrap block-space">
        <p className="eyebrow">Our services</p>
        <h2>What does your property need?</h2>
        <div className="trio">{services.map((service,i)=>
          <article key={service.href}>
            <Link href={service.href}>
              <div className="frame"><Image src={service.image} alt="" fill sizes="(min-width: 850px) 28vw, 88vw" className="object-cover" /></div>
              <h3>{service.title} <span aria-hidden>→</span></h3>
            </Link>
            <p>{service.description}</p>
            <Link className="under" href={["/maintenance-signup","/contact?service=Commercial%20Maintenance&propertyType=Commercial","/contact?service=Landscape%20Services"][i]}>{["Build my weekly plan","Request a maintenance bid","Get a project estimate"][i]}</Link>
          </article>)}</div>
        <div className="directory">{directory.map(([label,slug])=><Link key={slug} href={"/services/"+slug}>{label}</Link>)}
          <Link href="/total-property-clean">Total Property Clean from $2,500</Link><Link href="/commercial-property-maintenance">HOA maintenance bids</Link><Link href="/services">All services →</Link></div>
      </section>
      <section className="plan"><div className="wrap split block-space">
        <div><p className="eyebrow">Weekly lawn maintenance</p><h2>Your lawn, your plan.</h2>
          <p>Choose the extras you want priced. We’ll review your lawn size and access, then send a quote for your property.</p>
          <Link href="/maintenance-signup" className="primary">Build my plan <span aria-hidden>→</span></Link></div>
        <div><h3>Weekly service <span>From $60/week</span></h3>
        <p>Mowing, edging as needed and clearing clippings from serviced hard surfaces.</p>
        <h3>Lawn care add-ons <span>From $17 extra/week</span></h3>
        <p>Fertilization, weed control and irrigation monitoring together, in addition to your weekly service.</p></div>
      </div></section>
      <section className="wrap block-space">
        <p className="eyebrow">From our crew</p><h2>Before &amp; after</h2>
        <div className="pair">{galleryTeaser.slice(0,2).map((photo,i)=><figure key={photo.src}>
          <Image src={photo.src} width={960} height={600} sizes="(min-width: 850px) 43vw, 88vw" alt={photo.alt} className="w-full h-auto rounded-xl"/>
          <figcaption>{i ? "Flagstone patio restoration" : "Lawn restoration"}</figcaption></figure>)}</div>
        <Link href="/gallery" className="under">Explore the project gallery →</Link>
      </section>
      <section className="feedback"><div className="wrap block-space">
        <p className="eyebrow">Google reviews</p><h2>In our customers’ words</h2>
        <div className="trio">{homeTestimonials.map((review,i)=><blockquote key={i}>
          <p>“{review.text}”</p><footer>{review.name}</footer></blockquote>)}</div>
        <Link className="under" href="/testimonials">Read more reviews →</Link>
      </div></section>
      <section className="wrap block-space split">
        <div><p className="eyebrow">Central Oregon</p><h2>Based in Bend.</h2>
          <p>Ask about weekly routes in Bend and Redmond, or a project in Tumalo, Powell Butte or Brasada Ranch. We also quote one-time work in Sunriver, Prineville and La Pine.</p>
          <Link className="under" href="/service-area">Check service areas →</Link></div>
        <div><h3>Common questions</h3>{faqs.map(({question,answer})=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>
      <section className="plan"><div className="wrap block-space">
        <h2>Show us your property.</h2><p>Send photos for a virtual estimate or ask us to walk the site with you.</p>
        <div className="actions"><Link href="/contact" className="primary">Get a free quote →</Link><a className="under" href="tel:+15413058500">541-305-8500</a></div>
      </div></section>
    </div>
  );
}
