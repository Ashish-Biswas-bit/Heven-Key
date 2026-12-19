"use client";

import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, Heart, Square } from "lucide-react";
import { Property } from "@/data/properties";
import { useEffect, useState } from "react";

export default function PropertyCard({property,wide=false}:{property:Property;wide?:boolean}) {
  const [favorite,setFavorite]=useState(false);
  useEffect(()=>{try{setFavorite(JSON.parse(localStorage.getItem("favoriteProperties")||"[]").includes(property.id))}catch{}},[property.id]);
  const toggle=()=>{setFavorite(v=>{const next=!v;try{const ids=JSON.parse(localStorage.getItem("favoriteProperties")||"[]");localStorage.setItem("favoriteProperties",JSON.stringify(next?[...ids,property.id]:ids.filter((id:number)=>id!==property.id)))}catch{}return next})};
  return (
    <article className={`group overflow-hidden border border-[#e4e1d8] bg-white ${wide?"md:grid md:grid-cols-[280px_1fr]":""}`}>
      <div className="relative h-67.5 overflow-hidden md:h-72.5">
        <Image src={property.image} alt={property.title} fill sizes={wide?"280px":"(max-width:768px) 100vw, 33vw"} className="object-cover transition duration-700 group-hover:scale-[1.03]" />
        <span className="absolute left-4 top-4 bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-[.12em] text-[#142b26]">{property.status}</span>
        <button onClick={toggle} aria-label={favorite?"Remove from favorites":"Add to favorites"} className={`absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full shadow ${favorite?"bg-[#c5a36a] text-[#142b26]":"bg-white text-[#142b26]"}`}><Heart size={17} fill={favorite?"currentColor":"none"}/></button>
      </div>
      <div className="p-5">
        <p className="font-serif text-2xl font-bold text-[#142b26]">${property.price.toLocaleString()}</p>
        <h3 className="mt-2 font-serif text-xl">{property.title}</h3>
        <p className="mt-1 text-sm text-[#737a76]">{property.address}, {property.city}</p>
        <div className="mt-5 flex items-center gap-5 border-t border-[#ece9e1] pt-4 text-sm text-[#4d5551]">
          <span className="flex items-center gap-1.5"><BedDouble size={16}/>{property.beds||"—"} Beds</span><span className="flex items-center gap-1.5"><Bath size={16}/>{property.baths||"—"} Baths</span><span className="flex items-center gap-1.5"><Square size={15}/>{property.sqft.toLocaleString()} Sq Ft</span>
        </div>
        <Link href={`/properties/${property.slug}`} className="mt-5 inline-flex border-b border-[#142b26] pb-1 text-xs font-bold uppercase tracking-[.12em]">View Details</Link>
      </div>
    </article>
  );
}
