"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BackgroundBeams } from "../ui/BackgroundBeams";
import { CheckCircle, XCircle } from "lucide-react";

/* DOMINIOS PERMITIDOS */
const allowedDomains = [
  "gmail.com",
  "hotmail.com",
  "hotmail.com.ar",
  "outlook.com",
  "yahoo.com",
  "yahoo.com.ar",
  "icloud.com",
];

/* SHAKE ERROR */
const shake = {
  initial: { x: 0 },
  animate: { x: [0, -6, 6, -4, 4, 0] },
  transition: { duration: 0.4 },
};

export default function Contact() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  /* VALIDACIONES */
  const validate = (name, value) => {
    switch (name) {
      case "nombre": {
        if (value.length < 3) return "Mínimo 3 caracteres";
        const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
        if (!nameRegex.test(value))
          return "Solo letras (sin números ni símbolos)";
        return "";
      }

      case "email": {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return "Formato de email inválido";

        const domain = value.split("@")[1]?.toLowerCase();
        if (!allowedDomains.includes(domain))
          return "Usá Gmail, Outlook, Yahoo, etc.";
        return "";
      }

      case "asunto":
        return value.length < 3 ? "Asunto requerido" : "";

      case "mensaje":
        return value.length < 10 ? "Mínimo 10 caracteres" : "";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: validate(name, value) });
  };

  const isValid =
    Object.values(errors).every((e) => !e) &&
    Object.values(form).every((v) => v !== "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;

    setSubmitted(true);

    setTimeout(() => {
      setForm({
        nombre: "",
        email: "",
        asunto: "",
        mensaje: "",
      });
      setErrors({});
      setSubmitted(false);
    }, 2500);
  };

  return (
    <section
      id="contacto"
      className="relative w-full min-h-[120vh] bg-gradient-to-b from-black via-gray-900 to-black px-6 py-40 text-white overflow-hidden"
    >
      <BackgroundBeams />

      {/* TÍTULO */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative z-20 max-w-7xl mx-auto mb-24"
      >
        <h2 className="text-6xl md:text-7xl font-bold">
          Contacto <span className="text-cyan-500">Profesional</span>
        </h2>
        <p className="mt-6 text-gray-400 text-xl max-w-2xl">
          Escribime y te respondo a la brevedad.
        </p>
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* FORM */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 space-y-6 transition ${
            submitted ? "pointer-events-none opacity-30" : ""
          }`}
        >
          {[
            { label: "Nombre", name: "nombre", type: "text" },
            { label: "Email", name: "email", type: "email" },
            { label: "Asunto", name: "asunto", type: "text" },
          ].map(({ label, name, type }) => (
            <motion.div key={name} {...(errors[name] ? shake : {})}>
              <label className="block text-sm text-gray-400 mb-2">
                {label}
              </label>

              <div className="relative">
                <input
                  type={type}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 pr-12 rounded-xl bg-black/60 border transition focus:outline-none
                    ${
                      errors[name]
                        ? "border-red-500"
                        : form[name]
                        ? "border-cyan-500"
                        : "border-white/10"
                    }`}
                />

                <AnimatePresence>
                  {form[name] && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute right-4 top-1/2 -translate-y-1/2"
                    >
                      {errors[name] ? (
                        <XCircle size={20} className="text-red-500" />
                      ) : (
                        <CheckCircle size={20} className="text-cyan-400" />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <AnimatePresence>
                {errors[name] && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="text-red-400 text-sm mt-1"
                  >
                    {errors[name]}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ))}

          {/* MENSAJE */}
          <motion.div {...(errors.mensaje ? shake : {})}>
            <label className="block text-sm text-gray-400 mb-2">
              Mensaje
            </label>

            <div className="relative">
              <textarea
                name="mensaje"
                rows="5"
                value={form.mensaje}
                onChange={handleChange}
                className={`w-full px-4 py-3 pr-12 rounded-xl bg-black/60 border transition focus:outline-none resize-none
                  ${
                    errors.mensaje
                      ? "border-red-500"
                      : form.mensaje
                      ? "border-cyan-500"
                      : "border-white/10"
                  }`}
              />

              <AnimatePresence>
                {form.mensaje && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute right-4 top-4"
                  >
                    {errors.mensaje ? (
                      <XCircle size={20} className="text-red-500" />
                    ) : (
                      <CheckCircle size={20} className="text-cyan-400" />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* SUBMIT */}
          <motion.button
            whileHover={isValid ? { scale: 1.05 } : {}}
            whileTap={isValid ? { scale: 0.95 } : {}}
            disabled={!isValid}
            className={`w-full py-4 rounded-full font-semibold text-lg transition
              ${
                isValid
                  ? "bg-cyan-500 text-black hover:bg-cyan-400"
                  : "bg-gray-700 text-gray-400 cursor-not-allowed"
              }`}
          >
            Enviar mensaje
          </motion.button>
        </motion.form>

        {/* INFO */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex flex-col justify-center gap-8"
        >
          <p className="text-gray-300 text-lg">
            Diseño, animación y desarrollo profesional enfocado en resultados.
          </p>

          <div className="text-gray-400 space-y-2">
            <p>📍 Argentina</p>
            <p>⚡ Respuesta rápida</p>
            <p>💼 Freelance</p>
          </div>
        </motion.div>
      </div>

      {/* ÉXITO */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-xl flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center gap-6"
            >
              <CheckCircle size={140} className="text-cyan-400" />
              <h3 className="text-3xl font-bold">¡Mensaje enviado!</h3>
              <p className="text-gray-400 text-lg">
                Te responderé a la brevedad 🚀
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}


