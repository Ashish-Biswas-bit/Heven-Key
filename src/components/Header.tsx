"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links: ReadonlyArray<readonly [label: string, href: string]> = [
  ["Home", "/"],
  ["Buy", "/buy"],
  ["Sell", "/sell"],
  ["Properties", "/properties"],
  ["Neighborhoods", "/neighborhoods"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function Header() {
  const [open,setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#142b26] text-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-3 focus-ring" aria-label="Haven and Key home">
          <span className="grid h-10 w-10 place-items-center border border-[#c5a36a] font-serif text-xl text-[#c5a36a]">H</span>
          <span className="min-w-0 whitespace-nowrap"><b className="block font-serif text-[20px] leading-none tracking-wide">HAVEN &amp; KEY</b><small className="mt-1 block text-[8px] uppercase tracking-[.32em] text-[#d7ceb9]">Arizona Realty</small></span>
        </Link>
        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main navigation">
          {links.map(([label,href]) => <Link key={href} href={href} className="whitespace-nowrap text-[12px] font-semibold text-white/85 transition hover:text-[#c5a36a]">{label}</Link>)}
        </nav>
        <button className="shrink-0 p-2 text-white xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
      </div>
      {open && <nav className="border-t border-white/10 bg-[#142b26] px-6 py-6 xl:hidden" aria-label="Mobile navigation">
        <div className="mx-auto flex max-w-7xl flex-col">
          {links.map(([label,href]) => <Link key={href} href={href} onClick={()=>setOpen(false)} className="border-b border-white/10 py-2.5 text-base">{label}</Link>)}
        </div>
      </nav>}
    </header>
  );
}
