import React from "react";
import { NavBar } from "./components/NavBar";
import "./index.css";
import { Hero } from "./components/Hero";
import { ProductViewer } from "./components/ProductViewer";
import { ScrollTrigger, SplitText } from "gsap/all";
import gsap from "gsap";

// Precisa colocar isso para que o gsap funcione globalmente
gsap.registerPlugin(ScrollTrigger);

const App = () => {
  return (
    <main>
      <NavBar />
      <Hero />
      <ProductViewer />
    </main>
  );
};

export default App;
