import Image from "next/image";
import Hero from "./components/hero";
import Navbar from "./components/navbar";
import About from "./components/about";
import Work from "./components/work";
import Projects from "./components/projects";
import Contact from "./components/contact";
import { PrivacyControls } from "./components/Analytics";

export default function Home() {
  return (
    <>
      <Hero />
      <Navbar />
      <About />
      <Work />
      <Projects />
      <Contact />
      <footer className="bg-stone-50">
        <PrivacyControls />
      </footer>
    </>
  );
}
