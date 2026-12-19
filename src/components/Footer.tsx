import Link from "next/link";
import { Camera, Share2, Users } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#10231f] text-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_.7fr_.7fr_1fr]">
        <div><p className="font-serif text-2xl">HAVEN & KEY</p><p className="mt-2 text-[10px] uppercase tracking-[.32em] text-[#c5a36a]">Arizona Realty</p><p className="mt-6 max-w-sm text-sm leading-7 text-white/65">Thoughtful representation, local expertise, and an elevated experience for every move.</p><div className="mt-6 flex gap-3">{[Camera,Share2,Users].map((Icon,i)=><a key={i} href="#" aria-label="Social media" className="grid h-9 w-9 place-items-center border border-white/20"><Icon size={15}/></a>)}</div></div>
        <div><h3 className="font-serif text-lg">Explore</h3><div className="mt-5 flex flex-col gap-3 text-sm text-white/65"><Link href="/properties">Properties</Link><Link href="/neighborhoods">Neighborhoods</Link><Link href="/buy">Buy</Link><Link href="/sell">Sell</Link></div></div>
        <div><h3 className="font-serif text-lg">Company</h3><div className="mt-5 flex flex-col gap-3 text-sm text-white/65"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="#">Privacy</Link><Link href="#">Accessibility</Link></div></div>
        <div><h3 className="font-serif text-lg">Let&apos;s Connect</h3><div className="mt-5 space-y-3 text-sm text-white/65"><p>480 555 0148</p><p>hello@havenandkey.com</p><p>Scottsdale, Arizona</p></div></div>
      </div>
      <div className="border-t border-white/10"><div className="container-site flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:justify-between"><p>© 2026 Haven & Key Realty. Demonstration website.</p><p>Equal Housing Opportunity</p></div></div>
    </footer>
  );
}
