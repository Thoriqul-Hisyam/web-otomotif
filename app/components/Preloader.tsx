"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Disable scrolling when loading
    document.body.style.overflow = "hidden";

    let currentProgress = 0;
    const interval = setInterval(() => {
      // Simulate non-linear loading speed typical in Awwwards sites
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsLoading(false);
          document.body.style.overflow = "";
        }, 800);
      }
      setProgress(Math.floor(currentProgress));
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ y: "0%" }}
          exit={{ y: "-100%", transition: { duration: 1.2, ease: "circOut" } }}
          className="fixed inset-0 z-[100] bg-black flex flex-col justify-between p-10 md:p-20"
        >
          <div className="flex justify-between items-start text-gray-500 font-secondary uppercase tracking-widest text-xs md:text-sm">
            <span>Aura System</span>
            <span>Initializing...</span>
          </div>

          <div className="flex justify-between items-end">
            <span className="text-white text-7xl md:text-9xl font-secondary font-bold tabular-nums tracking-tighter">
              {progress}%
            </span>
            <span className="text-gray-500 font-secondary uppercase tracking-widest text-xs md:text-sm max-w-[150px] text-right">
              Do not turn off engine
            </span>
          </div>

          {/* Loading bar */}
          <div className="absolute bottom-0 left-0 h-1 bg-white transition-all duration-300 ease-out" style={{ width: `${progress}%` }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
