"use client";
import React from "react";
import { motion } from "framer-motion";

export const BackgroundBeams = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-1/2 h-1 bg-cyan-500 opacity-10`}
          style={{
            top: `${i * 16}vh`,
            left: `${i * 10}%`,
          }}
          animate={{ x: ["0%", "100%"] }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            repeatType: "mirror",
          }}
        />
      ))}
    </div>
  );
};
