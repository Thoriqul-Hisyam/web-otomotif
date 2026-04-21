"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const items = [
  {
    id: 1,
    title: "Aerodynamic Perfection",
    desc: "Every curve is mathematically shaped to slice through the air.",
    img: "/hero-car.png", // Reuse hero for now as one angle
  },
  {
    id: 2,
    title: "Cockpit Centric",
    desc: "Digital dashboard focused purely on the driver's connection to the road.",
    img: "/interior.png",
  },
  {
    id: 3,
    title: "Carbon Forged",
    desc: "Featherlight rotational mass providing instantaneous responses.",
    img: "/wheel.png",
  },
];

export default function GalleryScroll() {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Transform scroll progress to horizontal translation
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.66%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-[#030303]">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        
        {/* Title layer */}
        <div className="absolute top-20 left-10 md:left-20 z-10">
          <h2 className="text-4xl md:text-7xl font-secondary font-bold text-white uppercase opacity-50">
            Obsessive Details
          </h2>
        </div>

        <motion.div style={{ x }} className="flex gap-10 px-10 md:px-32 w-[300vw]">
          {items.map((item) => (
            <div
              key={item.id}
              className="relative w-screen max-w-4xl h-[60vh] md:h-[70vh] flex-shrink-0 group"
            >
              <div className="w-full h-full relative overflow-hidden rounded-xl border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-700">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 max-w-sm glass p-6 rounded-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                <h3 className="text-2xl font-secondary font-bold mb-2">{item.title}</h3>
                <p className="text-gray-300 font-light text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
