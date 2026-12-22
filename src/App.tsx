import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About, Skills } from "./components/About";
import { Projects } from "./components/Projects";
import { Contact, Experience, Footer } from "./components/Contact";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
