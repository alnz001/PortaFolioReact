"use client";
import React from "react";
import { motion } from "framer-motion";
import { BackgroundBeams } from "../ui/BackgroundBeams";
import { useInView } from "../hooks/useInView";

const proyectos = [
  {
    titulo: "E-Commerce Fashion",
    descripcion: "Tienda online con carrito, filtros y checkout.",
    tech: ["React", "Tailwind", "Framer Motion"],
    imagen: "https://picsum.photos/800/600",
  },
  {
    titulo: "Portfolio Profesional",
    descripcion: "Portfolio animado estilo Apple.",
    tech: ["React", "UI Motion"],
    imagen: "https://picsum.photos/600/400",
  },
  {
    titulo: "Dashboard Admin",
    descripcion: "Panel con métricas y gestión.",
    tech: ["React", "Charts", "API"],
    imagen: "https://picsum.photos/seed/proyecto2/800/600",
  },
];

export default function Proyectos() {
  const [titleRef, titleVisible] = useInView({ threshold: 0.3 });

  return (
    <section
      id="proyectos"
      className="relative w-full min-h-[140vh] bg-gradient-to-b from-black via-gray-900 to-black text-white px-6 py-40 overflow-hidden"
    >
      <BackgroundBeams />

      {/* Fade superior */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black to-transparent z-10" />

      {/* TÍTULO */}
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 60 }}
        animate={titleVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-20 max-w-7xl mx-auto mb-24"
      >
        <h2 className="text-6xl md:text-7xl font-bold">
          Proyectos <span className="text-cyan-500">Destacados</span>
        </h2>
        <p className="mt-6 text-gray-400 text-xl max-w-2xl">
          Trabajos reales desarrollados con foco en diseño, animación y performance.
        </p>
      </motion.div>

      {/* GRID */}
      <div className="relative z-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-14">
        {proyectos.map((p, i) => {
          const [cardRef, cardVisible] = useInView({ threshold: 0.2 });

          return (
            <motion.div
              key={i}
              ref={cardRef}
              initial={{ opacity: 0, y: 80 }}
              animate={cardVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="group perspective-[1200px]"
            >
              {/* CARD */}
              <div className="relative rounded-3xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 transform-gpu transition-all duration-700 group-hover:rotateX-6 group-hover:-rotateY-6 group-hover:scale-[1.03]">
                
                {/* IMAGEN */}
                <div className="h-64 overflow-hidden">
                  <img
                    src={p.imagen}
                    alt={p.titulo}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* CONTENIDO */}
                <div className="relative p-8 flex flex-col gap-5">
                  <h3 className="text-3xl font-semibold">
                    {p.titulo}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {p.descripcion}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <button className="mt-6 self-start px-6 py-3 rounded-full bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition">
                    Ver proyecto
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}






