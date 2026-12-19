import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, KeyRound, ShieldCheck, TrendingUp } from "lucide-react";
import HeroSearch from "@/components/HeroSearch";
import PropertyCard from "@/components/PropertyCard";
import Reveal from "@/components/Reveal";
import InquiryForm from "@/components/InquiryForm";
import CinematicHeroVideo from "@/components/CinematicHeroVideo";
import { properties } from "@/data/properties";
import { articles, testimonials } from "@/data/content";

export default function Home() {
  return (
    <>
      <section className="relative min-h-190 overflow-hidden text-white sm:min-h-180 lg:min-h-195">
        <CinematicHeroVideo />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,43,38,.86)_0%,rgba(20,43,38,.58)_48%,rgba(20,43,38,.18)_100%),linear-gradient(0deg,rgba(20,43,38,.5)_0%,transparent_42%)]"/>
        <div className="container-site relative z-10 flex items-start pb-10 pt-24 sm:min-h-180 sm:items-center sm:pb-44 sm:pt-28 lg:min-h-195 lg:pb-36">
          <Reveal className="max-w-170">
            <p className="eyebrow text-[#d4b980]!">Distinctive Arizona properties</p>
            <h1 className="display mt-5">Find a Place Where Life Feels Like Home.</h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/85">Discover exceptional properties and experience a better way to find your next home.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/properties" className="btn btn-gold">Explore Properties</Link>
            </div>
          </Reveal>
        </div>
        <div className="relative z-20 mx-auto mb-6 mt-8 w-[calc(100%-32px)] sm:absolute sm:bottom-7 sm:left-1/2 sm:m-0 sm:w-[min(1280px,calc(100%-40px))] sm:-translate-x-1/2"><HeroSearch/></div>
      </section>

      <section className="section-pad bg-[#f7f6f2]">
        <div className="container-site"><Reveal className="flex items-end justify-between"><div><p className="eyebrow">Exclusive selection</p><h2 className="section-title mt-3">Featured Properties</h2></div><Link href="/properties" className="hidden items-center gap-2 border-b border-[#142b26] pb-1 text-xs font-bold uppercase tracking-widest sm:flex">View All <ArrowRight size={14}/></Link></Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols:grid lg:grid-cols-4">{properties.slice(0,4).map(p=><PropertyCard key={p.id} property={p}/>)}</div>
        </div>
      </section>

      <section className="pb-23 bg-[#f7f6f2]"><div className="container-site grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[["Luxury Homes","18 curated residences","https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85"],["Residential","Homes for every chapter","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85"],["Commercial","Office & investment","https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85"],["Land & Lots","Build your vision","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85"]].map(([title,sub,image])=> <Link href="/properties" key={title} className="group relative h-75 overflow-hidden"><Image src={image} alt={title} fill sizes="25vw" className="object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-linear-to-t from-[#142b26]/90 to-transparent"/><div className="absolute bottom-6 left-6 text-white"><h3 className="font-serif text-2xl">{title}</h3><p className="mt-2 text-xs uppercase tracking-widest text-white/70">{sub}</p></div></Link>)}
      </div></section>

      <section className="section-pad bg-white"><div className="container-site grid items-center gap-12 lg:grid-cols-[.85fr_1fr]"><Reveal className="relative h-145"><Image src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=85" alt="Haven and Key principal advisor" fill sizes="50vw" className="object-cover"/><div className="absolute bottom-0 right-0 bg-[#142b26] px-8 py-6 text-white"><b className="font-serif text-3xl">18+</b><p className="mt-1 text-[10px] uppercase tracking-widest text-[#c5a36a]">Years of experience</p></div></Reveal><Reveal><p className="eyebrow">Meet your advisor</p><h2 className="section-title mt-4">Calm guidance. Remarkable results.</h2><p className="mt-6 max-w-xl leading-8 text-[#65706b]">Alec Morgan is a trusted Arizona real estate advisor known for strategic insight, thoughtful service, and exceptional presentation. His approach combines sophisticated market intelligence with a genuine commitment to each client&apos;s goals.</p><div className="mt-8 grid grid-cols-3 border-y border-[#dedad0] py-6"><div><b className="font-serif text-3xl text-[#142b26]">$420M+</b><p className="mt-1 text-xs text-[#7a817e]">Career sales</p></div><div><b className="font-serif text-3xl text-[#142b26]">320</b><p className="mt-1 text-xs text-[#7a817e]">Families served</p></div><div><b className="font-serif text-3xl text-[#142b26]">96%</b><p className="mt-1 text-xs text-[#7a817e]">Referral clients</p></div></div><Link href="/about" className="btn btn-primary mt-8">Learn More</Link></Reveal></div></section>

      <section className="section-pad"><div className="container-site"><Reveal className="text-center"><p className="eyebrow">The Haven & Key difference</p><h2 className="section-title mt-3">Representation, elevated.</h2></Reveal><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{[[ShieldCheck,"Discretion","Private, thoughtful service tailored to your priorities."],[TrendingUp,"Market Intelligence","Clear strategy grounded in local Arizona expertise."],[Award,"Exceptional Presentation","Elevated storytelling that helps a property stand apart."],[KeyRound,"Seamless Guidance","One experienced advisor from first conversation to close."]].map(([Icon,title,text])=>{const I=Icon as typeof ShieldCheck;return <Reveal key={title as string} className="border border-[#dedad0] bg-white p-8"><I size={28} strokeWidth={1.4} className="text-[#a8864f]"/><h3 className="mt-6 font-serif text-xl">{title as string}</h3><p className="mt-3 text-sm leading-7 text-[#69736f]">{text as string}</p></Reveal>})}</div></div></section>

      <section className="section-pad bg-[#142b26] text-white"><div className="container-site"><Reveal className="text-center"><p className="eyebrow text-[#c5a36a]!">A clear path forward</p><h2 className="section-title mt-3">How It Works</h2></Reveal><div className="mt-12 grid gap-8 md:grid-cols-3">{[["01","Discover","We listen closely to understand your vision, timeline, and priorities."],["02","Strategize","A tailored search or marketing plan turns your goals into action."],["03","Move Forward","Confident negotiation and careful guidance lead you home."]].map(([n,t,d])=><Reveal key={n} className="border-t border-[#c5a36a]/40 pt-6"><span className="text-xs font-bold tracking-[.2em] text-[#c5a36a]">{n}</span><h3 className="mt-5 font-serif text-2xl">{t}</h3><p className="mt-3 max-w-sm text-sm leading-7 text-white/65">{d}</p></Reveal>)}</div></div></section>

      <section className="section-pad"><div className="container-site"><div className="flex items-end justify-between"><div><p className="eyebrow">Recently achieved</p><h2 className="section-title mt-3">Recently Sold</h2></div><Link href="/properties" className="hidden border-b border-[#142b26] pb-1 text-xs font-bold uppercase tracking-widest sm:block">View Collection</Link></div><div className="mt-10 grid gap-5 md:grid-cols-2">{properties.filter(p=>p.status==="Sold").map(p=><PropertyCard key={p.id} property={p}/>)}</div></div></section>

      <section className="section-pad bg-white"><div className="container-site"><Reveal><p className="eyebrow">Explore Arizona</p><h2 className="section-title mt-3">Neighborhood Guides</h2></Reveal><div className="mt-10 grid gap-5 md:grid-cols-3">{[["Scottsdale","https://images.unsplash.com/photo-1533050487297-09b450131914?auto=format&fit=crop&w=900&q=85","Resort living, acclaimed golf, and distinctive architecture."],["Paradise Valley","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85","Private estates framed by Camelback Mountain."],["Phoenix","https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85","Urban energy, historic character, and cultural depth."]].map(([name,image,text])=><Link href="/neighborhoods" key={name} className="group"><div className="relative h-90 overflow-hidden"><Image src={image} alt={`${name} neighborhood`} fill sizes="33vw" className="object-cover transition duration-700 group-hover:scale-105"/></div><h3 className="mt-5 font-serif text-2xl">{name}</h3><p className="mt-2 text-sm leading-7 text-[#69736f]">{text}</p></Link>)}</div></div></section>

      <section className="section-pad bg-[#f7f6f2]"><div className="container-site grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><Reveal><p className="eyebrow">Client perspectives</p><h2 className="section-title mt-3">Stories of a move, well made.</h2></Reveal><div className="grid gap-5 md:grid-cols-3">{testimonials.map(t=><Reveal key={t.name} className="border-t border-[#c5a36a] pt-5"><p className="text-[#5e6964] leading-8">&ldquo;{t.quote}&rdquo;</p><p className="mt-6 font-serif font-bold">{t.name}</p><p className="mt-1 text-xs uppercase tracking-widest text-[#969b98]">{t.city}</p></Reveal>)}</div></div></section>

      <section className="section-pad bg-white"><div className="container-site grid items-center gap-10 bg-[#142b26] p-6 text-white md:p-10 lg:grid-cols-[1fr_.9fr]"><div className="py-6 md:pl-8"><p className="eyebrow text-[#c5a36a]!">Know your position</p><h2 className="mt-3 max-w-lg font-serif text-4xl leading-tight">A thoughtful valuation, tailored to your home.</h2><p className="mt-5 max-w-lg text-sm leading-7 text-white/65">Receive a personal market perspective and a clear next-step strategy.</p></div><div className="bg-white p-6 text-[#222725]"><InquiryForm compact/></div></div></section>

      <section className="section-pad"><div className="container-site"><div className="flex items-end justify-between"><div><p className="eyebrow">Market perspective</p><h2 className="section-title mt-3">Latest Insights</h2></div><Link href="#" className="hidden border-b border-[#142b26] pb-1 text-xs font-bold uppercase tracking-widest sm:block">Explore Journal</Link></div><div className="mt-10 grid gap-5 md:grid-cols-3">{articles.map(a=><article key={a.title} className="group"><div className="relative h-70 overflow-hidden"><Image src={a.image} alt={a.title} fill sizes="33vw" className="object-cover transition duration-700 group-hover:scale-105"/></div><p className="mt-5 text-[10px] font-bold uppercase tracking-widest text-[#9a7a43]">{a.category}</p><h3 className="mt-3 max-w-sm font-serif text-xl leading-snug">{a.title}</h3></article>)}</div></div></section>

      <section className="relative flex min-h-120 items-center overflow-hidden text-white"><Image src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2000&q=85" alt="Luxury residence at dusk" fill sizes="100vw" className="object-cover"/><div className="absolute inset-0 bg-[#142b26]/75"/><Reveal className="container-site relative z-10 text-center"><p className="eyebrow text-[#c5a36a]!">Begin the conversation</p><h2 className="mx-auto mt-4 max-w-3xl font-serif text-5xl leading-tight">Wherever you&apos;re moving, move well.</h2></Reveal></section>
    </>
  );
}
