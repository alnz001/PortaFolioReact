"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  Instagram,
  Linkedin,
  Github,
  MessageCircle,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-black overflow-hidden">
      {/* GLOW DE FONDO */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <div className="w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[140px] animate-pulse" />
      </div>

      {/* CONTENIDO */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 flex flex-col items-center gap-10 text-center">
        {/* LOGO */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-bold text-white"
        >
          Alan<span className="text-cyan-500">Dev</span>
        </motion.h2>

        {/* TEXTO */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 max-w-xl"
        >
          Diseño, desarrollo y animación web con foco en experiencias
          modernas, rápidas y profesionales.
        </motion.p>

        {/* REDES */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex gap-8"
        >
          {[
            {
              icon: <Instagram />,
              link: "https://www.instagram.com/alaaanbj_",
            },
            {
              icon: <MessageCircle />,
              link: "https://wa.me/5491154737617",
            },
            {
              icon: <Linkedin />,
              link: "https://www.linkedin.com/",
            },
            {
              icon: <Github />,
              link: "https://github.com/alnz001",
            },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              target="_blank"
              whileHover={{ scale: 1.2, color: "#22d3ee" }}
              transition={{ type: "spring", stiffness: 300 }}
              className="text-gray-400"
            >
              {item.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* DIVIDER */}
        <div className="w-full h-px bg-white/10 mt-10" />

        {/* COPYRIGHT */}
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} AlanDev — Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}

