"use client";
import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
export default function PropertyGallery({images,title}:{images:string[];title:string}){
 const [active,setActive]=useState(0);
 const move=(dir:number)=>setActive(v=>(v+dir+images.length)%images.length);
 return <div> <div className="relative h-105 overflow-hidden sm:h-140"><Image src={images[active]} alt={`${title} view ${active+1}`} fill priority sizes="100vw" className="object-cover"/><button onClick={()=>move(-1)} aria-label="Previous image" className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center bg-white/90 text-[#142b26]"><ChevronLeft/></button><button onClick={()=>move(1)} aria-label="Next image" className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center bg-white/90 text-[#142b26]"><ChevronRight/></button><span className="absolute bottom-4 right-4 bg-[#142b26] px-3 py-2 text-xs text-white">{active+1} / {images.length}</span></div><div className="mt-3 grid grid-cols-3 gap-3">{images.map((img,i)=><button key={img} onClick={()=>setActive(i)} className={`relative h-24 overflow-hidden border-2 ${active===i?"border-[#c5a36a]":"border-transparent"}`}><Image src={img} alt="" fill sizes="33vw" className="object-cover"/></button>)}</div></div>;
}
