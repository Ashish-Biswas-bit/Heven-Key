"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema=z.object({name:z.string().min(2,"Please enter your name"),email:z.string().email("Enter a valid email"),phone:z.string().optional(),message:z.string().min(10,"Tell us a little more")});
type FormValues=z.infer<typeof schema>;

export default function InquiryForm({compact=false}:{compact?:boolean}) {
  const [sent,setSent]=useState(false);
  const {register,handleSubmit,reset,formState:{errors,isSubmitting}}=useForm<FormValues>({resolver:zodResolver(schema)});
  const submit=async(data:FormValues)=>{await new Promise(r=>setTimeout(r,500));setSent(true);reset();};
  if(sent) return <div className="border border-[#c5a36a] bg-[#f4efe3] p-6 text-center"><p className="font-serif text-2xl text-[#142b26]">Thank you.</p><p className="mt-2 text-sm text-[#66706b]">A Haven & Key advisor will be in touch shortly.</p><button type="button" onClick={()=>setSent(false)} className="mt-5 text-xs font-bold uppercase tracking-widest underline">Send another inquiry</button></div>;
  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-4" noValidate>
      <div className={compact?"grid gap-4":"grid gap-4 sm:grid-cols-2"}>
        <label className="text-xs font-bold uppercase tracking-wider">Name<input {...register("name")} className="mt-2 h-12 w-full border border-[#dedad0] bg-white px-4 text-sm outline-none focus:border-[#c5a36a]" placeholder="Your name"/></label>
        <label className="text-xs font-bold uppercase tracking-wider">Email<input {...register("email")} type="email" className="mt-2 h-12 w-full border border-[#dedad0] bg-white px-4 text-sm outline-none focus:border-[#c5a36a]" placeholder="you@email.com"/></label>
      </div>
      {errors.name&&<p className="text-xs text-red-700">{errors.name.message}</p>}
      {errors.email&&<p className="text-xs text-red-700">{errors.email.message}</p>}
      <label className="text-xs font-bold uppercase tracking-wider">Phone <span className="normal-case text-[#929892]">(optional)</span><input {...register("phone")} className="mt-2 h-12 w-full border border-[#dedad0] bg-white px-4 text-sm outline-none focus:border-[#c5a36a]" placeholder="(480) 555-0148"/></label>
      <label className="text-xs font-bold uppercase tracking-wider">How can we help?<textarea {...register("message")} rows={4} className="mt-2 w-full resize-none border border-[#dedad0] bg-white p-4 text-sm outline-none focus:border-[#c5a36a]" placeholder="Tell us about your goals"/></label>
      {errors.message&&<p className="text-xs text-red-700">{errors.message.message}</p>}
      <button disabled={isSubmitting} className="btn btn-primary disabled:opacity-60">{isSubmitting?"Sending...":"Submit Inquiry"}</button>
    </form>
  );
}
