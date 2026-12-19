"use client";

import { useEffect, useMemo, useState } from "react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Grid2X2, List, SlidersHorizontal } from "lucide-react";
import PageHero from "@/components/PageHero";
import PropertyCard from "@/components/PropertyCard";
import { properties, PropertyStatus } from "@/data/properties";

function PropertiesContent(){
  const params=useSearchParams();
  const [location,setLocation]=useState(params.get("location")||"");
  const [type,setType]=useState(params.get("type")||"");
  const [min,setMin]=useState("");
  const [max,setMax]=useState("");
  const [beds,setBeds]=useState("");
  const [baths,setBaths]=useState("");
  const [status,setStatus]=useState("");
  const [sort,setSort]=useState("featured");
  const [view,setView]=useState<"grid"|"list">("grid");
  const [mobileFilters,setMobileFilters]=useState(false);
  useEffect(()=>{setLocation(params.get("location")||"");setType(params.get("type")||"")},[params]);
  const filtered=useMemo(()=>{
    let list=properties.filter(p=>(!location||`${p.city} ${p.neighborhood}`.toLowerCase().includes(location.toLowerCase()))&&(!type||p.type===type)&&(!min||p.price>=Number(min))&&(!max||p.price<=Number(max))&&(!beds||p.beds>=Number(beds))&&(!baths||p.baths>=Number(baths))&&(!status||p.status===status));
    if(sort==="low")list=[...list].sort((a,b)=>a.price-b.price);if(sort==="high")list=[...list].sort((a,b)=>b.price-a.price);
    return list;
  },[location,type,min,max,beds,baths,status,sort]);
  const clear=()=>{setLocation("");setType("");setMin("");setMax("");setBeds("");setBaths("");setStatus("")};
  const fields=(<div className="grid gap-4"><label className="text-xs font-bold uppercase tracking-wider">Location / Neighborhood<input value={location} onChange={e=>setLocation(e.target.value)} placeholder="Scottsdale, Arcadia..." className="mt-2 h-12 w-full border border-[#dedad0] bg-white px-3 text-sm font-normal normal-case outline-none"/></label><label className="text-xs font-bold uppercase tracking-wider">Property Type<select value={type} onChange={e=>setType(e.target.value)} className="mt-2 h-12 w-full border border-[#dedad0] bg-white px-3 text-sm font-normal normal-case outline-none"><option value="">All types</option><option>Luxury</option><option>Residential</option><option>Commercial</option><option>Land</option></select></label><div className="grid grid-cols-2 gap-3"><label className="text-xs font-bold uppercase tracking-wider">Min $<input value={min} onChange={e=>setMin(e.target.value)} type="number" placeholder="500000" className="mt-2 h-12 w-full border border-[#dedad0] bg-white px-3 text-sm font-normal outline-none"/></label><label className="text-xs font-bold uppercase tracking-wider">Max $<input value={max} onChange={e=>setMax(e.target.value)} type="number" placeholder="3000000" className="mt-2 h-12 w-full border border-[#dedad0] bg-white px-3 text-sm font-normal outline-none"/></label></div><div className="grid grid-cols-2 gap-3"><label className="text-xs font-bold uppercase tracking-wider">Bedrooms<select value={beds} onChange={e=>setBeds(e.target.value)} className="mt-2 h-12 w-full border border-[#dedad0] bg-white px-3 text-sm font-normal normal-case outline-none"><option value="">Any</option><option value="2">2+</option><option value="3">3+</option><option value="4">4+</option><option value="5">5+</option></select></label><label className="text-xs font-bold uppercase tracking-wider">Bathrooms<select value={baths} onChange={e=>setBaths(e.target.value)} className="mt-2 h-12 w-full border border-[#dedad0] bg-white px-3 text-sm font-normal normal-case outline-none"><option value="">Any</option><option value="2">2+</option><option value="3">3+</option><option value="4">4+</option></select></label></div><label className="text-xs font-bold uppercase tracking-wider">Listing Status<select value={status} onChange={e=>setStatus(e.target.value)} className="mt-2 h-12 w-full border border-[#dedad0] bg-white px-3 text-sm font-normal normal-case outline-none"><option value="">All statuses</option><option>For Sale</option><option>Pending</option><option>Sold</option></select></label><button type="button" onClick={clear} className="mt-2 border-b border-[#142b26] pb-1 text-xs font-bold uppercase tracking-widest">Clear All Filters</button></div>);
  return <><PageHero title="Distinctive Properties" subtitle="Explore a considered collection of homes, land, and commercial opportunities across Arizona." image="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=85"/>
    <section className="section-pad"><div className="container-site">
      <button onClick={()=>setMobileFilters(!mobileFilters)} className="btn btn-outline-dark mb-5 flex w-full lg:hidden"><SlidersHorizontal size={16}/> {mobileFilters?"Hide Filters":"Show Filters"}</button>
      <div className="grid gap-8 lg:grid-cols-[250px_1fr]"><aside className={`${mobileFilters?"block":"hidden"} lg:block`}><h2 className="font-serif text-xl">Refine Results</h2><div className="mt-5">{fields}</div></aside><div><div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#dedad0] pb-5"><p className="text-sm"><b>{filtered.length}</b> matching properties</p><div className="flex items-center gap-3"><label className="text-xs font-bold uppercase tracking-wider">Sort<select value={sort} onChange={e=>setSort(e.target.value)} className="ml-2 h-10 border border-[#dedad0] bg-white px-3 text-xs normal-case outline-none"><option value="featured">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option></select></label><button onClick={()=>setView("grid")} aria-label="Grid view" className={`grid h-10 w-10 place-items-center border ${view==="grid"?"bg-[#142b26] text-white":"border-[#dedad0]"}`}><Grid2X2 size={16}/></button><button onClick={()=>setView("list")} aria-label="List view" className={`grid h-10 w-10 place-items-center border ${view==="list"?"bg-[#142b26] text-white":"border-[#dedad0]"}`}><List size={16}/></button></div></div>{filtered.length?<div className={view==="grid"?"mt-6 grid gap-5 md:grid-cols-2":"mt-6 grid gap-5"}>{filtered.map(p=> <PropertyCard key={p.id} property={p} wide={view==="list"}/>)}</div>:<div className="mt-6 border border-[#dedad0] bg-white p-12 text-center"><h3 className="font-serif text-2xl">No properties match these filters.</h3><button onClick={clear} className="btn btn-primary mt-6">Clear Filters</button></div>}</div></div>
    </div></section></>;
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="section-pad container-site">Loading properties...</div>}>
      <PropertiesContent />
    </Suspense>
  );
}
