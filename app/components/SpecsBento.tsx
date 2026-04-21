"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function SpecsBento() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const img1Y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const img2Y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  
  return (
    <section 
      ref={targetRef} 
      className="bg-[#030303] py-40 md:py-64 px-6 relative w-full overflow-hidden"
    >
      <div className="container mx-auto max-w-7xl relative">
        <div className="flex flex-col md:flex-row gap-20 items-center">
          
          <div className="flex-1 w-full space-y-32">
            <div>
              <div className="overflow-hidden mb-4">
                <motion.h2 
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, ease: "circOut" }}
                  className="text-6xl md:text-8xl font-secondary font-bold uppercase"
                >
                  ENGINEERED
                </motion.h2>
              </div>
              <p className="text-gray-400 font-light text-xl max-w-sm">
                Complete aerodynamic dominance. The dual-hybrid powertrain disrupts the known limits.
              </p>
            </div>

            <div className="relative h-[60vh] w-full md:w-[80%] rounded-2xl overflow-hidden border border-white/5">
              <motion.div style={{ y: img1Y, height: "140%" }} className="absolute inset-0">
                <Image 
                  src="/interior.png" 
                  alt="Interior" 
                  fill 
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                />
              </motion.div>
            </div>
            
            <div className="pl-0 md:pl-32">
              <h3 className="text-8xl md:text-9xl font-secondary font-bold text-accent mb-2">1,240</h3>
              <p className="text-gray-500 uppercase tracking-widest font-secondary">Horsepower Output</p>
            </div>

          </div>

          <div className="flex-1 w-full flex flex-col items-end space-y-32 mt-32 md:mt-0">
            
            <div className="text-right">
              <div className="overflow-hidden mb-4">
                <motion.h2 
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, delay: 0.2, ease: "circOut" }}
                  className="text-6xl md:text-8xl font-secondary font-bold uppercase text-gray-700"
                >
                  DEFIANCE
                </motion.h2>
              </div>
            </div>

            <div className="relative h-[70vh] w-full rounded-2xl overflow-hidden border border-white/5">
              <motion.div style={{ y: img2Y, height: "140%", top: "-20%" }} className="absolute w-full">
                <Image 
                  src="/wheel.png" 
                  alt="Wheel" 
                  fill 
                  className="object-cover" 
                />
              </motion.div>
            </div>

            <div className="w-full relative">
              <h3 className="text-8xl md:text-9xl font-secondary font-bold text-white mb-2">1.9<span className="text-4xl">s</span></h3>
              <p className="text-gray-500 uppercase tracking-widest font-secondary">0-100 KM/H</p>
              
              <div className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-800 text-[15rem] md:text-[20rem] font-secondary font-bold leading-none -z-10 pointer-events-none">
                V8
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
