"use client";
import { motion } from "framer-motion";
export default function Reveal({children,className=""}:{children:React.ReactNode;className?:string}){return <motion.div initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.65,ease:"easeOut"}} className={className}>{children}</motion.div>}
