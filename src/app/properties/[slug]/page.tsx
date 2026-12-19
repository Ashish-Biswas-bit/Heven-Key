import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Bath, BedDouble, MapPin, Square } from "lucide-react";
import { notFound } from "next/navigation";
import { properties } from "@/data/properties";
import PropertyGallery from "@/components/PropertyGallery";
import PropertyCard from "@/components/PropertyCard";
import InquiryForm from "@/components/InquiryForm";

export function generateStaticParams(){return properties.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=properties.find(x=>x.slug===slug);return {title:p?.title||"Property",description:p?.description}}

export default async function PropertyDetails({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params;const p=properties.find(x=>x.slug===slug);if(!p)notFound();
 const similar=properties.filter(x=>x.id!==p.id&&x.type===p.type).slice(0,3);
 return <><section className="bg-[#f7f6f2] py-10"><div className="container-site"><div className="grid gap-8 lg:grid-cols-[1fr_340px]"><div><PropertyGallery images={p.gallery} title={p.title}/></div><aside className="lg:pt-2"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#9a7a43]">{p.status}</p><h1 className="mt-3 font-serif text-4xl leading-tight">{p.title}</h1><p className="mt-3 flex items-center gap-2 text-sm text-[#737a76]"><MapPin size={15}/>{p.address}, {p.city}</p><p className="mt-6 font-serif text-3xl font-bold text-[#142b26]">${p.price.toLocaleString()}</p><div className="mt-6 grid grid-cols-3 border-y border-[#dedad0] py-5"><div><BedDouble size={20}/><b className="mt-2 block font-serif">{p.beds||"—"}</b><span className="text-xs text-[#777f7b]">Bedrooms</span></div><div><Bath size={20}/><b className="mt-2 block font-serif">{p.baths||"—"}</b><span className="text-xs text-[#777f7b]">Bathrooms</span></div><div><Square size={18}/><b className="mt-2 block font-serif">{p.sqft.toLocaleString()}</b><span className="text-xs text-[#777f7b]">Square Feet</span></div></div><Link href="/contact" className="btn btn-primary mt-6 w-full">Schedule a Showing</Link></aside></div></div></section>
 <section className="section-pad"><div className="container-site grid gap-12 lg:grid-cols-[1fr_380px]"><div><h2 className="font-serif text-3xl">About This Property</h2><p className="mt-5 max-w-3xl leading-8 text-[#65706b]">{p.description}</p><h3 className="mt-10 font-serif text-2xl">Features & Amenities</h3><div className="mt-5 grid gap-3 sm:grid-cols-2">{p.features.map(f=> <div key={f} className="border-b border-[#dedad0] py-3 text-sm"><span className="mr-3 text-[#c5a36a]">◆</span>{f}</div>)}</div></div><aside><div className="border border-[#dedad0] bg-white p-6"><h3 className="font-serif text-2xl">Inquire About This Property</h3><div className="mt-4 flex items-center gap-4 border-b border-[#dedad0] pb-5"><div className="relative h-16 w-16 overflow-hidden rounded-full"><Image src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=85" alt="Alec Morgan" fill sizes="64px" className="object-cover"/></div><div><b className="font-serif">Alec Morgan</b><p className="mt-1 text-xs text-[#777f7b]">Principal Advisor</p></div></div><div className="mt-6"><InquiryForm compact/></div></div></aside></div></section>
 {similar.length>0&&<section className="section-pad bg-white"><div className="container-site"><p className="eyebrow">Continue exploring</p><h2 className="section-title mt-3">Similar Properties</h2><div className="mt-9 grid gap-5 md:grid-cols-3">{similar.map(x=><PropertyCard key={x.id} property={x}/>)}</div></div></section>}
 </>;
}
