"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const links = [
  ["Services","/services"],["Weekly plans","/maintenance-signup"],["Gallery","/gallery"],
  ["Reviews","/testimonials"],["Service area","/service-area"],["About","/about"]
];
const more = [["Residential","/services/residential"],["Commercial & HOA","/services/commercial"],
  ["Landscaping","/services/landscape"],["Snow removal","/services/snow-removal"],
  ["Total property clean","/total-property-clean"],["Blog","/blog"],["Careers","/careers"]];

export default function Header() {
  const [open,setOpen] = useState(false);
  return (
    <header className="clips-head fixed inset-x-0 top-0 z-50 bg-black text-white" onKeyDown={e=>{if(e.key==="Escape")setOpen(false)}}>
      <nav aria-label="Main" className="mx-auto max-w-[1400px] px-4 sm:px-8 flex h-[76px] items-center gap-3 justify-between">
        <Link href="/" onClick={()=>setOpen(false)}><Image src="/logo.png" alt="Clips Lawn Care home" width={120} height={63} className="w-[96px] sm:w-[120px]" priority /></Link>
        <div className="hidden lg:flex gap-5 xl:gap-8 text-[15px] font-medium">{links.map(([label,url])=><Link key={url} className="hover:text-green-300" href={url}>{label}</Link>)}</div>
        <div className="flex items-center gap-3 xl:gap-6">
          <a className="hidden xl:block font-semibold" href="tel:+15413058500">541-305-8500</a>
          <Link className="primary" href="/contact" onClick={()=>setOpen(false)}>Free quote</Link>
          <button aria-expanded={open} aria-controls="mobile-links" aria-label={open?"Close menu":"Open menu"} className="lg:hidden size-11 text-2xl" onClick={()=>setOpen(!open)}>{open?"×":"☰"}</button>
        </div>
      </nav>
      <div id="mobile-links" hidden={!open} className="lg:hidden overflow-auto max-h-[calc(100dvh-76px)] px-6 pb-6">
        <a className="block py-3 text-green-300" href="tel:+15413058500">Call 541-305-8500</a>
        {[...links,...more].map(([label,url])=><Link className="block py-3 border-t border-white/15" href={url} key={url} onClick={()=>setOpen(false)}>{label}</Link>)}
      </div>
    </header>
  );
}
