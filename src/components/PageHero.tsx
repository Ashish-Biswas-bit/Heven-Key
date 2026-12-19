import Image from "next/image";
export default function PageHero({title,subtitle,image}:{title:string;subtitle:string;image:string}) {
  return <section className="relative flex min-h-[360px] items-center overflow-hidden text-white"><Image src={image} alt="" fill priority sizes="100vw" className="object-cover"/><div className="absolute inset-0 bg-[#142b26]/70"/><div className="container-site relative z-10"><p className="eyebrow !text-[#d4b980]">Haven & Key Realty</p><h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] sm:text-6xl">{title}</h1><p className="mt-5 max-w-xl text-sm leading-7 text-white/75">{subtitle}</p></div></section>;
}
