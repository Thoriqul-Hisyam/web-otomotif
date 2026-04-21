"use client";

import { motion, useScroll, useTransform, Variants } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const textVariants: Variants = {
    hidden: { y: "105%" },
    visible: (custom: number) => ({
      y: "0%",
      transition: {
        duration: 1.2,
        ease: "circOut",
        delay: 2.2 + custom * 0.1, // Delay accounts for preloader (wait for it to finish)
      },
    }),
  };

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#030303]"
    >
      {/* Background Image Parallax */}
      <motion.div 
        style={{ y, opacity, scale }}
        className="absolute inset-0 z-0 origin-bottom"
      >
        <Image
          src="/hero-car.png"
          alt="Aura Supercar"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          style={{
            filter: "brightness(0.3) contrast(1.2)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent z-10" />
      </motion.div>

      {/* Massive Typography */}
      <div className="relative z-20 w-full h-full flex flex-col justify-end pb-32 px-10 md:px-20 pointer-events-none">
        
        <div className="overflow-hidden">
          <motion.h1 
            custom={0}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-[12vw] leading-[0.8] font-secondary font-bold text-white tracking-tighter mix-blend-difference"
          >
            OBSESSIVE
          </motion.h1>
        </div>
        
        <div className="overflow-hidden flex justify-between items-end">
          <motion.h1 
            custom={1}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-[12vw] leading-[0.8] font-secondary font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600 tracking-tighter"
          >
            VELOCITY.
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 3 }}
            className="hidden md:flex flex-col gap-2 max-w-sm pb-4 pointer-events-auto"
          >
            <p className="text-gray-400 font-light text-right">
              A synthesis of brutalist engineering and hyper-luxury design. Explore the frontier.
            </p>
          </motion.div>
        </div>
        
      </div>
    </section>
  );
}
