"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Inicio", link: "inicio" },
  { name: "Proyectos", link: "proyectos" },
  { name: "Contacto", link: "contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");

  /* SCROLL HEADER BG */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* DETECTAR SECCIÓN ACTIVA */
  useEffect(() => {
    const sections = navItems.map((item) =>
      document.getElementById(item.link)
    );

    const onScroll = () => {
      const scrollPos = window.scrollY + 120;

      sections.forEach((section) => {
        if (!section) return;

        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (scrollPos >= top && scrollPos < top + height) {
          setActive(section.id);
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* SCROLL SUAVE */
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl"
          : "bg-black/40 backdrop-blur-md"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
        <motion.h1
          whileHover={{ scale: 1.05 }}
          onClick={() => scrollToSection("inicio")}
          className="text-white font-bold text-xl tracking-wide cursor-pointer"
        >
          Alan<span className="text-blue-500">Dev</span>
        </motion.h1>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-10">
          {navItems.map((item) => (
            <motion.li
              key={item.name}
              className="relative cursor-pointer"
              whileHover="hover"
              initial="rest"
              animate="rest"
            >
              <button
                onClick={() => scrollToSection(item.link)}
                className={`transition-colors ${
                  active === item.link
                    ? "text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {item.name}
              </button>

              {/* underline */}
              <motion.span
                animate={{
                  width: active === item.link ? "100%" : "0%",
                }}
                transition={{ duration: 0.3 }}
                className="absolute left-0 -bottom-1 h-[2px] bg-blue-500"
              />
            </motion.li>
          ))}
        </ul>

        {/* MOBILE BUTTON */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          className="md:hidden text-white z-50"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </motion.button>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center gap-10 text-white text-3xl md:hidden"
          >
            {navItems.map((item, i) => (
              <motion.button
                key={item.name}
                onClick={() => scrollToSection(item.link)}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className={`${
                  active === item.link ? "text-blue-500" : ""
                }`}
              >
                {item.name}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}





