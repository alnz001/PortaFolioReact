"use client";
import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { BackgroundBeams } from "../ui/BackgroundBeams"; // Ajusta la ruta según tu estructura

export default function Main() {
  return (
    <main className="w-full h-screen relative flex items-center justify-center text-white overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black px-6">
      
      {/* Fondo animado */}
      <BackgroundBeams />

      {/* Contenido principal */}
      <div className="relative z-10 max-w-7xl w-full flex flex-col md:flex-row items-center md:items-start justify-between gap-12">
        
        {/* Izquierda: texto principal */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="md:w-1/2 text-center md:text-left"
        >
          <h1 className="text-5xl md:text-4xl font-bold">
            Hola,
            <br />
            Soy{" "}
            <span className="text-cyan-500">
              <Typewriter
                words={["Alan", "Desarrollador Web"]}
                loop={0} // infinito
                cursor
                cursorStyle="_"
                typeSpeed={100}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </span>
          </h1>
          <p className="mt-4 text-gray-400 text-lg md:text-xl">
            Me especializo en crear interfaces modernas y animadas usando React y Tailwind.
          </p>
        </motion.div>

        {/* Derecha: logos y datos */}
<motion.div
  initial={{ opacity: 0, x: 50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1 }}
  className="md:w-1/2 flex flex-col items-center md:items-end gap-6"
>
  <div className="flex flex-wrap justify-center md:justify-end gap-4">
    {/* Cloudflare */}
    <svg
      className="h-12 w-12 text-orange-500 hover:scale-110 transition-transform duration-300"
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Cloudflare</title>
      <path d="M12 2a10 10 0 0 0-10 10c0 5.522 4.478 10 10 10s10-4.478 10-10c0-5.522-4.478-10-10-10zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z" fill="currentColor"/>
    </svg>

    {/* React */}
    <svg
      className="h-12 w-12 text-cyan-400 hover:scale-110 transition-transform duration-300"
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>React</title>
      <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" fill="currentColor"/>
    </svg>

    {/* Tailwind */}
    <svg
      className="h-12 w-12 text-teal-400 hover:scale-110 transition-transform duration-300"
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Tailwind CSS</title>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12c0-6.627-5.373-12-12-12zm0 22c-5.523 0-10-4.477-10-10S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" fill="currentColor"/>
    </svg>

    {/* VS Code */}
    <svg
      className="h-12 w-12 text-blue-500 hover:scale-110 transition-transform duration-300"
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>VS Code</title>
      <path d="M2 2v20l20-10L2 2z" fill="currentColor"/>
    </svg>

    {/* Git */}
    <svg
      className="h-12 w-12 text-red-600 hover:scale-110 transition-transform duration-300"
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Git</title>
      <path d="M12 0C5.371 0 0 5.371 0 12c0 6.629 5.371 12 12 12s12-5.371 12-12c0-6.629-5.371-12-12-12zm1 17h-2v-2h2v2zm0-4h-2V7h2v6z" fill="currentColor"/>
    </svg>
  </div>

  <div className="text-right text-gray-300">
    <p>3 años de experiencia</p>
    <p>+15 proyectos completados</p>
    <p>Especializado en Front-End y Backend</p>
  </div>
</motion.div>
    

      </div>
    </main>
  );
}







