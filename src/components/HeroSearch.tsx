"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useState } from "react";

export default function HeroSearch() {
  const router=useRouter();
  const [location,setLocation]=useState("");
  const [type,setType]=useState("");
  const submit=(e:React.FormEvent)=>{e.preventDefault();const p=new URLSearchParams();if(location)p.set("location",location);if(type)p.set("type",type);router.push(`/properties${p.size?`?${p}`:""}`)};
  return (
    <form onSubmit={submit} className="grid items-end bg-white p-3 shadow-[0_18px_50px_rgba(0,0,0,.18)] sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_.7fr_auto]" aria-label="Property search">
      <label className="border-b border-[#e5e2da] px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-[#737a76] sm:border-r lg:border-b-0">Location<input value={location} onChange={e=>setLocation(e.target.value)} placeholder="City or neighborhood" className="mt-1 block w-full border-0 bg-transparent text-sm font-normal normal-case text-[#222725] outline-none"/></label>
      <label className="border-b border-[#e5e2da] px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-[#737a76] sm:border-r lg:border-b-0">Property Type<select value={type} onChange={e=>setType(e.target.value)} className="mt-1 w-full border-0 bg-transparent text-sm font-normal normal-case text-[#222725] outline-none"><option value="">All types</option><option>Luxury</option><option>Residential</option><option>Commercial</option><option>Land</option></select></label>
      <div className="col-span-2 grid grid-cols-2 gap-3 py-2.5 sm:col-span-2 lg:contents">
        <label className="border-b border-[#e5e2da] px-2 text-[10px] font-bold uppercase tracking-widest text-[#737a76] lg:border-b-0 lg:border-r lg:px-4">Min Price<select className="mt-1 w-full border-0 bg-transparent text-sm font-normal normal-case outline-none"><option>No min</option><option>$500,000</option><option>$1,000,000</option></select></label>
        <label className="border-b border-[#e5e2da] px-2 text-[10px] font-bold uppercase tracking-widest text-[#737a76] lg:border-b-0 lg:border-r lg:px-4">Max Price<select className="mt-1 w-full border-0 bg-transparent text-sm font-normal normal-case outline-none"><option>No max</option><option>$1,000,000</option><option>$2,000,000</option></select></label>
      </div>
      <label className="border-b border-[#e5e2da] px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-[#737a76] sm:col-span-2 lg:col-span-1 lg:border-b-0 lg:border-r">Bedrooms<select className="mt-1 w-full border-0 bg-transparent text-sm font-normal normal-case outline-none"><option>Any</option><option>2+</option><option>3+</option><option>4+</option></select></label>
      <button aria-label="Search Properties" className="mt-3 flex h-12 w-full items-center justify-center gap-2 bg-[#c5a36a] text-sm font-bold text-[#142b26] sm:col-span-2 sm:mt-3 lg:col-span-1 lg:m-0 lg:h-16 lg:w-full lg:px-4"><Search size={20}/><span>Search Properties</span></button>
    </form>
  );
}
