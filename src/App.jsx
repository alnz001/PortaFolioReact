import React from "react";
import Header from "./components/Header";
import Main from "./sections/Main";
import Proyectos from "./sections/Proyectos";
import Contact from "./sections/Contact"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div className="bg-black">
      <Header />
      <Main />
      <Proyectos />
      <Contact />
      <Footer />
    </div>
  );
}





