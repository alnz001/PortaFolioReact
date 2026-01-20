import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center bg-black text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center px-6"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Desarrollo experiencias
        </h1>
        <p className="text-white/60 max-w-xl mx-auto text-lg">
          Frontend Developer especializado en React, animaciones y diseño moderno
        </p>
      </motion.div>
    </section>
  );
}
